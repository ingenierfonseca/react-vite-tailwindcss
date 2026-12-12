import { useEffect, useState, type ChangeEvent, type ComponentType } from "react";
import { Building2Icon, Globe, PaletteIcon, ShieldCheck } from "lucide-react";
import { Navigate } from "react-router";
import { toast } from "react-toastify";
import { PageComponentBasic } from "@/shared/components/commons/PageComponent";
import ButtonSaveApp, { CancelButtonApp } from "@/shared/components/commons/ButtonSaveApp";
import { usePermissions } from "@/shared/hooks/usePermissions";
import { useSettings } from "@/shared/hooks/useSettings";
import { PermissionAction, PermissionResource } from "@/domain/permission.enum";
import {
  validateCompanySettings,
  type BrandTheme,
  type CompanyLocation,
  type CompanyProfile as CompanyProfileModel,
  type CompanyRegion,
  type CompanySettings,
} from "../domain/company-settings";
import { prepareLogoFile, type PreparedLogo } from "./prepare-logo-file";
import CompanyProfile from "./CompanyProfile";
import RegionCurrency from "./RegionCurrency";
import Branding from "./Branding";
import { useCompanyCatalogs } from "./useCompanyCatalogs";

interface StepItem {
  id: number;
  label: string;
  Icon: ComponentType<{ size?: number; className?: string }>;
}

const STEPS: StepItem[] = [
  {
    id: 1,
    label: "Perfil de empresa",
    Icon: Building2Icon,
  },
  {
    id: 2,
    label: "Región y moneda",
    Icon: Globe,
  },
  {
    id: 3,
    label: "Identidad de marca",
    Icon: PaletteIcon,
  },
  {
    id: 4,
    label: "Seguridad",
    Icon: ShieldCheck,
  },
];

interface LogoSelection extends PreparedLogo {
  previewUrl: string;
}

export default function CompanySettingsPage() {
  const { can, isSuperAdmin } = usePermissions();
  const {
    settings,
    persistedSettings,
    saving,
    previewSettings,
    cancelPreview,
    saveSettings,
  } = useSettings();
  const { catalogs } = useCompanyCatalogs();
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<CompanySettings>(settings);
  const [logoMode, setLogoMode] = useState<"url" | "file">("url");
  const [logoSelection, setLogoSelection] = useState<LogoSelection | null>(null);
  const [logoError, setLogoError] = useState<string | null>(null);
  const canView = isSuperAdmin || can(PermissionAction.View, PermissionResource.CompanySettings);
  const canEdit = isSuperAdmin || can(PermissionAction.Update, PermissionResource.CompanySettings);
  const validationError = validateCompanySettings(draft);
  const BASE_BUTTON_CLASS =
    "flex w-full items-center gap-2 rounded-lg p-2 text-left text-sm font-bold transition-colors";
  const ACTIVE_BUTTON_CLASS = "bg-primary/10 border-l-3 border-accent text-primary dark:bg-primary dark:text-primary-foreground";

  useEffect(() => () => cancelPreview(), [cancelPreview]);
  useEffect(() => {
    if (!logoSelection) return;
    return () => URL.revokeObjectURL(logoSelection.previewUrl);
  }, [logoSelection]);

  const previewDraft = (next: CompanySettings, logoOverride = logoSelection?.previewUrl) => {
    if (validateCompanySettings(next)) return;
    previewSettings(logoOverride
      ? { ...next, branding: { ...next.branding, logoUrl: logoOverride } }
      : next);
  };

  const previewLogoOnly = (logoUrl: string) => {
    previewSettings({ ...settings, branding: { ...settings.branding, logoUrl } });
  };

  const updateCompany = (patch: Partial<CompanyProfileModel>) => {
    const next = { ...draft, company: { ...draft.company, ...patch } };
    setDraft(next);
    if (!validateCompanySettings(next)) previewDraft(next);
  };

  const updateLocation = (patch: Partial<CompanyLocation>) => {
    const next = { ...draft, location: { ...draft.location, ...patch } };
    setDraft(next);
    if (!validateCompanySettings(next)) previewDraft(next);
  };

  const updateRegion = (patch: Partial<CompanyRegion>) => {
    const next = { ...draft, region: { ...draft.region, ...patch } };
    setDraft(next);
    if (!validateCompanySettings(next)) previewDraft(next);
  };

  const updateBrand = (patch: Partial<BrandTheme>) => {
    const next = { ...draft, branding: { ...draft.branding, ...patch } };
    setDraft(next);
    if (!validateCompanySettings(next)) previewDraft(next);
  };

  const handleLogoModeChange = (mode: "url" | "file") => {
    setLogoError(null);
    if (mode === "url") {
      setLogoSelection(null);
      previewLogoOnly(draft.branding.logoUrl);
    }
    setLogoMode(mode);
  };

  const handleLogoFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setLogoError(null);
    try {
      const prepared = await prepareLogoFile(file);
      const previewUrl = URL.createObjectURL(prepared.file);
      const next = { ...draft, branding: { ...draft.branding, logoUrl: "" } };
      setDraft(next);
      setLogoMode("file");
      setLogoSelection({ ...prepared, previewUrl });
      previewLogoOnly(previewUrl);
    } catch (fileError) {
      setLogoSelection(null);
      previewLogoOnly(draft.branding.logoUrl);
      const message = fileError instanceof Error ? fileError.message : "No se pudo procesar el logo.";
      setLogoError(message);
      toast.error(message);
    }
  };

  const clearLogo = () => {
    setLogoSelection(null);
    setLogoError(null);
    const next = { ...draft, branding: { ...draft.branding, logoUrl: "" } };
    setDraft(next);
    previewLogoOnly("");
  };

  const changeLogoUrl = (logoUrl: string) => {
    setLogoSelection(null);
    setLogoMode("url");
    setLogoError(null);
    const next = { ...draft, branding: { ...draft.branding, logoUrl } };
    setDraft(next);
    if (!validateCompanySettings(next)) previewDraft(next, logoUrl);
    else previewLogoOnly("");
  };

  const discardChanges = () => {
    setDraft(persistedSettings);
    setLogoSelection(null);
    setLogoMode("url");
    setLogoError(null);
    cancelPreview();
  };

  const handleSave = async () => {
    if (validationError) {
      toast.error(validationError);
      return;
    }
    try {
      const saved = await saveSettings(draft, logoSelection?.file);
      setDraft(saved);
      setLogoSelection(null);
      setLogoMode("url");
      setLogoError(null);
      toast.success("Configuración de empresa guardada.");
    } catch (saveError) {
      toast.error(saveError instanceof Error ? saveError.message : "No se pudo guardar la configuración.");
    }
  };

  if (!canView) return <Navigate to="/not-found" replace />;

  return (
    <PageComponentBasic
      title="Personalizar empresa"
      description="Administra los datos de la empresa y la identidad visual de la aplicación."
      background="bg-background">
      <div className="flex flex-col gap-4">
        <div className="flex gap-3 p-4 bg-surface border-t-3 border-accent rounded-t-lg items-center">
          {draft.branding.logoUrl && (
            <img key={draft.branding.logoUrl} src={draft.branding.logoUrl} alt={`Logo de ${draft.company.name}`} className="h-20 object-contain" />
          )}
          {!draft.branding.logoUrl && (
            <div className="h-22 w-22 flex items-center justify-center text-white text-3xl font-bold bg-primary rounded-lg">
              {draft.company.name.charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <p className="text-ink text-lg font-bold ">{draft.company.name}</p>
            <p className="text-ink-muted">{draft.company.taxId}{draft.location.deparmentName},{draft.location.cityName}</p>
          </div>
          <div className="flex ml-auto">
            <div className="bg-surface-muted rounded-l-lg p-3">
              <p className="text-xs text-ink-muted">Moneda</p>
              <p className="font-bold text-sm text-ink">{draft.region.currencySymbol}</p>
            </div>
            <div className="bg-surface-muted p-3 border-l border-r border-border">
              <p className="text-xs text-ink-muted">Zona Horaria</p>
              <p className="font-bold text-sm text-ink">{draft.region.timeZoneName}</p>
            </div>
            <div className="bg-surface-muted rounded-r-lg p-3">
              <p className="text-xs text-ink-muted">Ultima actualizacion</p>
              <p className="font-bold text-sm text-ink">{draft.company.updatedAtUtc}</p>
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="w-60 min-w-60 h-fit p-2 flex flex-col gap-2 bg-surface rounded-lg border border-border">
            {STEPS.map(({ id, label, Icon }) => {
              const isActive = step === id;

              return (
                <button
                  key={id}
                  type="button"
                  aria-current={isActive ? "step" : undefined}
                  onClick={() => setStep(id)}
                  className={`${BASE_BUTTON_CLASS} ${isActive
                      ? `${ACTIVE_BUTTON_CLASS}`
                      : 'text-ink-muted'
                    }`}
                >
                  <Icon size={17} className="shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <div className="w-full">
            <CompanyProfile
              draft={draft}
              canEdit={canEdit}
              hidden={step == 1}
              logoMode={logoMode}
              logoSelection={logoSelection}
              onLogoModeChange={handleLogoModeChange}
              onLogoFileChange={handleLogoFile}
              onClearLogo={clearLogo}
              onLogoUrlChange={changeLogoUrl}
              updateBrand={updateBrand}
              updateCompany={updateCompany}
              updateLocation={updateLocation}
            />

            <RegionCurrency
              draft={draft}
              canEdit={canEdit}
              visible={step === 2}
              catalogs={catalogs}
              updateRegion={updateRegion}
            />

            <Branding
              draft={draft}
              canEdit={canEdit}
              hidden={step == 3}
              logoSelection={logoSelection}
              updateBrand={updateBrand}
            />

            {canEdit && (
              <div className="mt-4 sticky bottom-0 flex items-center gap-3 px-4 py-2 bg-surface rounded-lg border border-border shadow-xl">
                {/*<div className={`h-3 w-3 rounded-full ${pendingCnahges ? 'bg-orange-400' : 'bg-green-400'}`} />
                <p className={`font-bold text-xs`}>{pendingCnahges ? 'Cambios no guardados' : 'Todos los cambios estan guardados'}</p>
                */}<div className="flex gap-2 ml-auto">
                  <CancelButtonApp
                    loading={false}
                    label="Descartar cambios"
                    disabled={saving}
                    onClick={discardChanges} />
                  <ButtonSaveApp
                    label="cambios"
                    loading={saving} disabled={saving || Boolean(validationError)}
                    onClick={() => handleSave()} />
                </div>
              </div>
            )}
            {logoError && <p role="alert" className="text-right text-sm text-red-600">{logoError}</p>}
            {validationError && <p role="alert" className="text-right text-sm text-red-600">{validationError}</p>}
          </div>
        </div>

      </div>
    </PageComponentBasic>
  );
}
