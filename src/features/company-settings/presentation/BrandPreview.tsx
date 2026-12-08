import { useState, type CSSProperties } from "react";
import { BriefcaseBusiness, ChevronDown, Moon, Sun } from "lucide-react";
import type { CompanySettings } from "../domain/company-settings";
import { resolveThemeVariables, type BrandMode } from "../domain/brand-palette";

const MODE_OPTIONS: { value: BrandMode; label: string; icon: typeof Sun }[] = [
  { value: "light", label: "Claro", icon: Sun },
  { value: "dark", label: "Oscuro", icon: Moon },
];

export function BrandPreview({ settings }: { settings: CompanySettings }) {
  const [mode, setMode] = useState<BrandMode>("light");
  const { company, branding } = settings;
  const themeStyle = resolveThemeVariables(branding, mode) as CSSProperties;

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-700">
        <div>
          <h2 className="font-semibold text-slate-900 dark:text-white">Vista previa</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Así se verá la identidad visual en la aplicación.</p>
        </div>
        <div role="group" aria-label="Modo de la vista previa" className="flex rounded-lg border border-slate-200 p-1 dark:border-slate-700">
          {MODE_OPTIONS.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              aria-pressed={mode === value}
              onClick={() => setMode(value)}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold ${mode === value ? "bg-primary text-primary-foreground" : "text-slate-600 dark:text-slate-300"}`}
            >
              <Icon className="size-3.5" />
              {label}
            </button>
          ))}
        </div>
      </header>

      <div style={themeStyle} className="grid min-h-80 sm:grid-cols-[200px_1fr]">
        <aside className="flex flex-col bg-sidebar p-4 text-sm text-sidebar-text">
          <div className="mb-5 flex items-center gap-2">
            <span className="flex h-10 w-16 shrink-0 items-center justify-center overflow-hidden rounded-md bg-company-logo-background p-1 text-white">
              {settings.branding.logoUrl ? (
                <img key={settings.branding.logoUrl} src={settings.branding.logoUrl} alt="" className="max-h-full max-w-full object-contain" />
              ) : (
                <BriefcaseBusiness className="size-4" />
              )}
            </span>
            <span className="truncate font-semibold text-company-name">{company.name || "Nombre de empresa"}</span>
          </div>

          <div className="rounded-lg px-3 py-2 hover:bg-sidebar-item-hover">Inicio</div>

          <div className="mt-2 flex items-center justify-between rounded-lg bg-sidebar-item px-3 py-2 font-medium text-sidebar-text-active shadow-lg">
            Personalizar
            <ChevronDown className="size-4" />
          </div>

          <div className="flex flex-col bg-submenu py-1 pl-3">
            <div className="flex items-center gap-3 rounded-md px-2 py-1.5 text-sm font-medium text-submenu-text-active hover:bg-submenu-hover">
              <span className="flex flex-col items-center">
                <span className="h-2 w-0.5 bg-submenu-line" />
                <span className="size-3 rounded-full bg-submenu-node-active" />
                <span className="h-2 w-0.5 bg-submenu-line" />
              </span>
              Perfil de empresa
            </div>
            <div className="flex items-center gap-3 rounded-md px-2 py-1.5 text-sm text-submenu-text hover:bg-submenu-hover">
              <span className="flex flex-col items-center">
                <span className="h-2 w-0.5 bg-submenu-line" />
                <span className="size-3 rounded-full border-2 border-submenu-node" />
                <span className="h-2 w-0.5 bg-submenu-line" />
              </span>
              Región y moneda
            </div>
          </div>
        </aside>

        <div className="space-y-4 bg-canvas p-5 text-ink">
          <div>
            <p className="text-xs text-ink-muted">Panel de administración</p>
            <p className="text-lg font-semibold">{company.name || "Nombre de empresa"}</p>
          </div>

          <div className="space-y-3 rounded-xl border border-border bg-surface p-4 shadow-sm">
            <p className="font-medium">Tarjeta de ejemplo</p>
            <p className="text-sm text-ink-muted">Texto secundario sobre la superficie de la tarjeta.</p>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
                Acción principal
              </button>
              <button type="button" className="rounded-lg border border-primary px-4 py-2 text-sm font-medium text-primary">
                Acción secundaria
              </button>
              <span className="rounded-lg bg-secondary px-3 py-2 text-sm font-medium text-secondary-foreground">Secundario</span>
              <span className="rounded-lg bg-accent px-3 py-2 text-sm font-medium text-accent-foreground">Acento</span>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface-muted p-3 text-sm text-ink-muted">
            Superficie secundaria para bloques de apoyo.
          </div>
        </div>
      </div>
    </section>
  );
}
