import { useEffect, type ReactNode } from "react";
import type { Client } from "../domain/client";
import { useCreateClient } from "./hooks/useCreateClient";
import PageComponent from "@/shared/components/commons/PageComponent";
import DashboardCard from "@/shared/components/dashboard/DashboardCard";
import { Edit, User } from "lucide-react";
import { useClients } from "./hooks/useClients";
import ClientCreate from "./components/create-client/ClientCreate";
import { calculateAgeFromString } from "@/shared/utils/date.util";
import ClientProfile from "./components/ClientProfile";
import type { ClientQueries } from "./types";
import type { ClientModule } from "../application/create-client-module";
import SearchApp from "@/shared/components/commons/SearchApp";
import { AvatarInfoMd } from "@/shared/components/commons/AvatarInfo";
import { EditIconButtonApp } from "@/shared/components/commons/ButtonSaveApp";

export interface ClientsPageProps {
  module: ClientModule<Client>;
  queries: ClientQueries;
  renderMetrics?: ReactNode;
  renderAdittionalInfo?: (
    client: Client,
    getProfile: ClientQueries["getProfile"],
    closeProfile: () => Promise<void>,
  ) => ReactNode;
  onCloseAdditionalRender?: () => void
}
export function ClientsPage({
  module,
  queries,
  renderMetrics,
  renderAdittionalInfo,
  onCloseAdditionalRender
}: ClientsPageProps) {
  const clients = useClients(module, queries, !renderMetrics);
  const { state, actions, permissions, labels, avatarUrl, pagination } = clients;
  const { closeTimer, animationFrame } = state;
  const { saving, detailsChanged, saveDraft } = useCreateClient(
    module,
    labels,
    state.draft,
    state.originalDraft,
    actions.setDraft,
    actions.setOriginalDraft,
    actions.setFormError,
    actions.errorMessage,
    actions.reload,
    actions.onError,
    actions.onSaved,
    actions.closePanel,
  );

  useEffect(() => () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    if (animationFrame.current !== null) window.cancelAnimationFrame(animationFrame.current);
  }, [animationFrame, closeTimer]);

  return (
    <PageComponent
      title={labels.title}
      description={labels.description}
      textButton={labels.add}
      showButton={permissions.canCreate}
      onclick={permissions.canCreate ? actions.openCreate : ()=>{}}
      search={state.search}
      onChangedSearch={(value) => {
        actions.setLoading(true);
        actions.setPage(1);
        actions.setSearch(value);
      }}
      size={state.size}
      onSizeChanged={(value) => actions.setSize(value)}
      renderMetrics={renderMetrics ? renderMetrics : 
        state.dashboardData && state.dashboardData.map((dashboard, index) => (
              <div className="flex mt-4 gap-2 md:gap-8">
                <DashboardCard
                  key={`${dashboard.title}-${index}`}
                  iconClassName={state.dashboardData.length > 1 ? "hidden md:block" : ""}
                  stat={{
                    title: dashboard.title,
                    value: dashboard.value,
                    change: dashboard.change,
                    trend: dashboard.trend,
                    bgColor: "bg-primary/20",
                    iconColor: "text-primary",
                    textColor: "text-blue-500",
                    color: "from-blue-400 to-blue-600",
                    icon: User
                  }} />
              </div>
            )
          )
      }
      >

      <section aria-busy={state.loading} className="overflow-hidden mt-4 rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        {state.loading && <div className="px-4 py-3 text-sm text-slate-500">{labels.loading}</div>}
        {state.loadError && <div role="alert" className="p-4 text-sm text-red-600">{state.loadError}</div>}
        {!state.loading && !state.loadError && !state.result?.data.length && (
          <p className="p-5 text-sm text-slate-500">{labels.empty}</p>
        )}
        {!!state.result?.data.length && (
          <>
            <div className="hidden grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto] gap-4 border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:bg-slate-950 md:grid">
              <span>{labels.profile}</span><span>{labels.emailColumn}</span><span>{labels.phoneColumn}</span><span />
            </div>
            <ul className="divide-y divide-slate-200 dark:divide-slate-800">
              {state.result.data.map((client) => (
                <li key={client.id} className="grid gap-3 px-4 py-3 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto] md:items-center md:gap-4 hover:bg-slate-100">
                  <AvatarInfoMd
                    title={`${labels.id_short}: ${client.dni} · ${calculateAgeFromString(client.birthDate)} ${Number(calculateAgeFromString(client.birthDate)) === 1 ? labels.age_one : labels.age_other}`}
                    firstName={client.firstName}
                    lastName={client.lastName}
                    avatar={avatarUrl(client)}
                    onClick={() => {
                      onCloseAdditionalRender?.()
                      actions.showPanel({ type: "profile", client })
                    }}
                  />
                  <span className="truncate text-sm text-slate-500">{client.email || "—"}</span>
                  <span className="text-sm text-slate-500">{client.phone || "—"}</span>
                  <span className="flex justify-end">
                    {permissions.canEdit && (
                      <EditIconButtonApp onClick={() => actions.openEdit(client)} />
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
        {pagination.totalPages > 1 && (
          <footer className="flex items-center justify-between border-t border-slate-200 px-4 py-3 dark:border-slate-800">
            <button type="button" disabled={state.page <= 1 || state.loading} onClick={() => { actions.setLoading(true); actions.setPage((value) => value - 1); }} className="rounded-md border px-3 py-1.5 text-sm disabled:opacity-40">
              {labels.previous}
            </button>
            <span className="text-sm text-slate-500">{state.page} / {pagination.totalPages}</span>
            <button type="button" disabled={state.page >= pagination.totalPages || state.loading} onClick={() => { actions.setLoading(true); actions.setPage((value) => value + 1); }} className="rounded-md border px-3 py-1.5 text-sm disabled:opacity-40">
              {labels.next}
            </button>
          </footer>
        )}
      </section>

      {state.panel && (
        <div className="pointer-events-none fixed inset-0 z-50" role="presentation">
          <div
            className={`pointer-events-auto fixed right-0 top-0 z-10 h-full w-full overflow-y-auto bg-white shadow-2xl transition-transform duration-500 ease-in-out dark:bg-slate-900 
              ${state.panelWidthClassName ?? "md:max-w-2xl"} 
              ${state.panelClassName ?? ""} 
              ${state.panelVisible ? "translate-x-0" : "translate-x-full"}`}
              role="dialog"
              aria-modal="true"
              aria-label={state.panel.type === "form" ? labels.edit : labels.profile}
              inert={!state.panelVisible}
          >
            {state.panel.type === "form" && state.draft && (
              <ClientCreate
                client={state.draft}
                labels={labels}
                saving={saving}
                canSave={state.draft.id <= 0 || detailsChanged}
                error={state.formError}
                onChange={actions.patchDraft}
                onSubmit={saveDraft}
                onCancel={actions.closePanel}
              />
            )} 
            {state.panel.type === "profile" && (
              <ClientProfile
                client={state.panel.client}
                onCancel={actions.closePanel}
                labels={labels}
                renderAdittionalInfo={renderAdittionalInfo?.(state.panel.client, queries.getProfile, actions.closePanel)}
                onEdit={(isEditing) => { if (isEditing) actions.openEdit(state.panel!.client); }}
              />
            )}
            {state.panel.type === "others" && (
              <ClientProfile
                client={state.panel.client}
                onCancel={actions.closePanel}
                labels={labels}
                renderAdittionalInfo={renderAdittionalInfo?.(state.panel.client, queries.getProfile, actions.closePanel)}
                onEdit={(isEditing) => { if (isEditing) actions.openEdit(state.panel!.client); }}
              />
            )}
          </div>
        </div>
      )}

    </PageComponent>
  )
}
