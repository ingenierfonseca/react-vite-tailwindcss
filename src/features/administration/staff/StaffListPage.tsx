import { Navigate } from "react-router";
import { usePermissions } from "@/shared/hooks/usePermissions";
import { PermissionAction, PermissionResource } from "@/domain/permission.enum";
import PageComponent from "@/shared/components/commons/PageComponent";
import PaginatedDataTable from "@/shared/components/pagination-data/PaginatedDataTable";
import { useStaffList } from "./hooks/useStaffList";
import StaffForm from "./components/StaffForm";
import type { Header } from "@/domain/header.type";
import { calculateAgeFromString } from "@/shared/utils/date.util";
import { useStaffLabels } from "@/shared/hooks/useStaffLabels";
import { AvatarInfoSmall } from "@/shared/components/commons/AvatarInfo";
import { EditIconButtonApp } from "@/shared/components/commons/ButtonSaveApp";

const RESOURCE = PermissionResource.Staff;

const headers: Header[] = [
    { header: "Nombre completo", className: "flex-2" },
    { header: "Edad", className: "flex-[0.5]" },
    { header: "Género", className: "flex-[0.5]" },
    { header: "Teléfono", className: "flex-[0.5]" },
    { header: "Email", className: "flex-1" }
];

export default function StaffListPage() {
    const { can } = usePermissions();
    const labels = useStaffLabels();
    const {
        openCreate,
        openEdit,
        general,
        avatarUrl,
        showPanel,
        closePanel,
        panel,
        panelClassName,
        panelWidthClassName,
        panelVisible
    } = useStaffList();

    if (!can(PermissionAction.View, RESOURCE)) return <Navigate to="/not-found" replace />;

    return (
        <PageComponent
            title="Empleados"
            description="Gestión del personal de la clínica"
            textButton="Agregar Empleado"
            showButton={can(PermissionAction.Create, RESOURCE)}
            onclick={() => { openCreate(); }}
            search={general.search}
            onChangedSearch={(value) => {
                //general.setLoading(true);
                general.setCurrentPage(1);
                general.setSearch(value);
            }}
            size={general.size}
            onSizeChanged={(value) => general.setSize(value)}
        >
            <PaginatedDataTable
                columns={headers}
                pagination={general.data}
                pages={general.pages}
                onPageChange={general.setCurrentPage}
            >
                <div className="divide-y divide-slate-200 dark:divide-slate-600">
                    {!!general.data && general.data.data.length && general.data.data.map((staff) => (
                        <div key={staff!.id} className="flex px-4 py-2 items-center hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                            <AvatarInfoSmall
                                title={`${labels.id_short}: ${staff!.dni}`}
                                firstName={`${staff!.firstName} ${staff!.lastName}`}
                                avatar={avatarUrl(staff!)}
                                onClick={() => {
                                    closePanel?.()
                                    showPanel({ type: "profile" })
                                }}
                            />
                            <span className="flex-[0.5] text-sm text-slate-600 dark:text-slate-400">
                                {calculateAgeFromString(staff!.birthDate)}
                            </span>
                            <span className="flex-[0.5] text-sm text-slate-600 dark:text-slate-400">
                                {staff!.gender}
                            </span>
                            <span className="flex-[0.5] text-sm text-slate-600 dark:text-slate-400">
                                {staff!.phone}
                            </span>
                            <span className="flex-1 text-sm text-slate-600 dark:text-slate-400">
                                {staff!.email}
                            </span>
                            <div className="flex-1 flex justify-end">
                                {can(PermissionAction.Update, RESOURCE) && (
                                    <EditIconButtonApp onClick={() => { openEdit(staff!); }} />
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </PaginatedDataTable>

            {panel && (
                <div className="pointer-events-none fixed inset-0 z-50" role="presentation">
                    <div
                        className={`pointer-events-auto fixed right-0 top-0 z-10 h-full w-full overflow-y-auto bg-white shadow-2xl transition-transform duration-500 ease-in-out dark:bg-slate-900 
                          ${panelWidthClassName ?? "md:max-w-2xl"} 
                          ${panelClassName ?? ""} 
                          ${panelVisible ? "translate-x-0" : "translate-x-full"}`}
                        role="dialog"
                        aria-modal="true"
                        aria-label={panel.type === "form" ? labels.edit : labels.profile}
                        inert={!panelVisible}
                    >
                        {panel.type === "form" && (
                            <StaffForm
                                staff={general.item!}
                                labels={labels}
                                reload={general.load}
                                onClose={closePanel}
                            />
                        )}
                    </div>
                </div>
            )}
        </PageComponent>
    );
}
