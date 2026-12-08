import { Palette, RotateCcw, TriangleAlert } from "lucide-react";
import { createDefaultCompanySettings, type BrandTheme, type CompanySettings } from "../domain/company-settings";
import {
  BRAND_COLOR_FIELDS,
  BRAND_GROUPS,
  MIN_CONTRAST_RATIO,
  getContrastWarnings,
  type BrandColorKey,
  type BrandGroupId,
} from "../domain/brand-palette";
import { BrandPreview } from "./BrandPreview";
import ColorField from "./ColorField";
import type { LogoSelection } from "./CompanyProfile";

interface BrandingProps {
  draft: CompanySettings,
  canEdit: boolean
  hidden: boolean
  logoSelection: LogoSelection | null
  updateBrand: (patch: Partial<BrandTheme>) => void
}

export default function Branding({ draft, canEdit, hidden, logoSelection, updateBrand }: BrandingProps) {
  const defaults = createDefaultCompanySettings().branding;
  const warnings = getContrastWarnings(draft.branding);

  const setColor = (key: BrandColorKey, value: string) => {
    updateBrand({ [key]: value } as Partial<BrandTheme>);
  };

  const restoreGroup = (groupId: BrandGroupId) => {
    const patch: Partial<BrandTheme> = {};
    BRAND_COLOR_FIELDS.filter((field) => field.group === groupId).forEach((field) => {
      patch[field.key] = defaults[field.key];
      if (field.darkKey) patch[field.darkKey] = defaults[field.darkKey];
    });
    updateBrand(patch);
  };

  return (
    <div hidden={!hidden} className="flex flex-col gap-4">
      {warnings.length > 0 && (
        <section role="status" className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200">
          <p className="flex items-center gap-2 font-semibold">
            <TriangleAlert className="size-4" /> Algunos textos tienen poco contraste
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
            {warnings.map((warning) => (
              <li key={`${warning.mode}-${warning.label}`}>
                {warning.label} ({warning.mode === "light" ? "modo claro" : "modo oscuro"}): {warning.ratio.toFixed(2)}:1. Se recomienda al menos {MIN_CONTRAST_RATIO}:1.
              </li>
            ))}
          </ul>
        </section>
      )}

      {BRAND_GROUPS.map((group) => {
        const fields = BRAND_COLOR_FIELDS.filter((field) => field.group === group.id);

        return (
          <section key={group.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="rounded-xl bg-primary/10 p-2 text-primary"><Palette className="size-5" /></span>
                <div>
                  <h2 className="font-semibold text-slate-900 dark:text-white">{group.label}</h2>
                  <p className="text-sm text-slate-500">{group.description}</p>
                </div>
              </div>
              <button
                type="button"
                disabled={!canEdit}
                onClick={() => restoreGroup(group.id)}
                className="flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="size-3.5" /> Restaurar
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {fields.map((field) => (
                <div key={field.key} className={field.darkKey ? "grid grid-cols-2 gap-3" : undefined}>
                  <ColorField
                    label={field.darkKey ? `${field.label} · claro` : field.label}
                    value={draft.branding[field.key]}
                    disabled={!canEdit}
                    onChange={(value) => setColor(field.key, value)} />
                  {field.darkKey && (
                    <ColorField
                      label={`${field.label} · oscuro`}
                      value={draft.branding[field.darkKey]}
                      disabled={!canEdit}
                      onChange={(value) => setColor(field.darkKey!, value)} />
                  )}
                </div>
              ))}
            </div>
          </section>
        );
      })}

      <BrandPreview settings={logoSelection ? { ...draft, branding: { ...draft.branding, logoUrl: logoSelection.previewUrl } } : draft} />
    </div>
  )
}
