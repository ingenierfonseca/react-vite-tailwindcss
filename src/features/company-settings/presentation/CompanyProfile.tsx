import type { ChangeEvent } from "react";
import TextFieldApp from "@/shared/components/commons/TextFieldApp";
import DropDownApp from "@/shared/components/commons/DropDownApp";
import type { DropDownAppModel } from "@/domain/dropdownapp.type";
import { useGeography } from "@/shared/hooks/useGeography";
import LocationPickerMap, { type LocationPickerLabels } from "@/features/clients/presentation/components/create-client/components/LocationPickerMap";
import { Link, Trash2, Upload } from "lucide-react";
import type { BrandTheme, CompanyLocation, CompanyProfile as CompanyProfileModel, CompanySettings } from "../domain/company-settings";
import type { PreparedLogo } from "./prepare-logo-file";

export interface LogoSelection extends PreparedLogo {
    previewUrl: string;
}

const companyLocationLabels: LocationPickerLabels = {
    location_title: "Ubicación de la empresa",
    optional: "(opcional)",
    location_instructions: "Haz clic en el mapa o arrastra el marcador para ubicar la empresa.",
    locating: "Ubicando...",
    use_current_location: "Usar mi ubicación",
    remove_point: "Quitar punto",
    no_point_selected: "Sin ubicación seleccionada",
    select_location_aria: "Selecciona la ubicación de la empresa en el mapa",
    tiles_unavailable: "No se pudo cargar el mapa base. Las coordenadas siguen disponibles.",
    geolocation_unsupported: "Este navegador no permite obtener la ubicación.",
    geolocation_permission_denied: "Se denegó el permiso de ubicación.",
    geolocation_failed: "No se pudo obtener la ubicación actual.",
    approximate_accuracy: (meters: number) => `Precisión aproximada: ${meters} m`,
    manual_accuracy: "Selección manual en el mapa.",
    accuracy_not_recorded: "Precisión no registrada.",
};

interface CompanyProfileProps {
    draft: CompanySettings
    canEdit: boolean
    hidden: boolean
    logoMode: "url" | "file"
    logoSelection: LogoSelection | null
    onLogoModeChange: (mode: "url" | "file") => void
    onLogoFileChange: (event: ChangeEvent<HTMLInputElement>) => void
    onClearLogo: () => void
    onLogoUrlChange: (url: string) => void
    updateBrand: (patch: Partial<BrandTheme>) => void
    updateCompany: (patch: Partial<CompanyProfileModel>) => void
    updateLocation: (patch: Partial<CompanyLocation>) => void
}

const toNumberOrNull = (value: string) => {
    if (value.trim() === "") return null;
    const parsed = Number(value);
    return Number.isNaN(parsed) ? null : parsed;
};

export default function CompanyProfile({
    draft, canEdit, hidden, logoMode, logoSelection,
    onLogoModeChange, onLogoFileChange, onClearLogo, onLogoUrlChange,
    updateBrand, updateCompany, updateLocation,
}: CompanyProfileProps) {
    const { company, location, branding } = draft;
    const { departments, cities, departmentsLoading, citiesLoading } = useGeography(location.departmentId);
    const departmentOptions: DropDownAppModel[] = departments.map((item) => ({ id: item.id, value: item.name }));
    const cityOptions: DropDownAppModel[] = cities.map((item) => ({ id: item.id, value: item.name }));
    const previewLogo = logoSelection?.previewUrl || branding.logoUrl;

    return (
        <div hidden={!hidden} className="flex-1 flex flex-col p-3 gap-4 bg-surface rounded-lg border border-border">
            <div className="flex flex-col gap-1 pb-4 border-b border-slate-200">
                <div className="px-2 border-l-4 border-accent text-sm text-ink font-bold">
                    Perfil de la empresa
                </div>
                <p className="text-xs text-ink-muted">
                    Datos legales que figuran en los contratos, las facturas y las órdenes de compra.
                </p>
            </div>

            <section>
                <div className="flex gap-3 p-3 bg-surface-muted rounded-lg">
                    {previewLogo && (
                        <img key={previewLogo} src={previewLogo} alt={`Logo de ${company.name}`} className="h-20 object-contain" onError={(event) => { event.currentTarget.style.visibility = "hidden"; }} />
                    )}
                    {!previewLogo && (
                        <div className="h-22 w-22 flex items-center justify-center text-primary-foreground text-3xl font-bold bg-primary rounded-lg">
                            {company.name.charAt(0).toUpperCase()}
                        </div>
                    )}
                    <div className="flex flex-col gap-1">
                        <p className="font-medium text-ink text-sm">Logo de la empresa</p>
                        <p className="text-xs text-ink-muted">PNG, JPG o WebP, hasta 2 MB. La vista previa se muestra en tu navegador hasta guardar.</p>
                        <div className="flex flex-wrap gap-2" role="group" aria-label="Origen del logo">
                            <button type="button" disabled={!canEdit} onClick={() => onLogoModeChange("url")} className={`flex items-center gap-2 rounded-lg border px-3 h-7 text-xs text-ink font-bold bg-white ${logoMode === "url" ? "border-primary bg-primary/10 text-primary" : "border-border"}`}>
                                <Link className="size-3" /> Usar URL
                            </button>
                            <button type="button" disabled={!canEdit} onClick={() => onLogoModeChange("file")} className={`flex items-center gap-2 rounded-lg border px-3 h-7 text-xs text-ink font-bold ${logoMode === "file" ? "border-primary bg-primary/10 text-primary" : "border-border"}`}>
                                <Upload className="size-3" /> Subir archivo
                            </button>
                            <button type="button" disabled={!canEdit || (!logoSelection && !branding.logoUrl)} onClick={onClearLogo} className="flex items-center gap-2 rounded-lg border px-3 h-7 text-xs text-ink font-bold bg-white disabled:opacity-50">
                                <Trash2 className="size-3" /> Quitar logo
                            </button>
                        </div>
                    </div>
                </div>
                <div className="mt-2">
                    {logoMode === "url" ? (
                        <TextFieldApp label="URL del logo" value={branding.logoUrl} maxLength={500} disabled={!canEdit} onChange={onLogoUrlChange} />
                    ) : (
                        <div className="space-y-2">
                            <label htmlFor="company-logo-file" className="block text-sm font-medium text-ink-muted">Archivo del logo</label>
                            <input
                                id="company-logo-file"
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                disabled={!canEdit}
                                onChange={onLogoFileChange}
                                className="block w-full rounded-lg border border-border bg-surface-muted p-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-primary/10 dark:file:bg-primary file:px-3 file:py-2 file:font-medium file:text-primary dark:file:text-primary-foreground"
                            />
                            <p className="text-xs text-ink-muted">PNG, JPEG o WebP. Se optimiza a un máximo de 2 MB al guardar.</p>
                            {logoSelection && <p className="text-xs text-ink-muted">{logoSelection.file.name} · {logoSelection.width} × {logoSelection.height} px · {(logoSelection.file.size / (1024 * 1024)).toFixed(2)} MB</p>}
                        </div>
                    )}
                </div>
                <div className="mt-3 border-tborder-borderpt-3 ">
                    <TextFieldApp label="URL del favicon" value={branding.faviconUrl} maxLength={500} disabled={!canEdit} onChange={(faviconUrl) => updateBrand({ faviconUrl })} />
                </div>
            </section>

            <section>
                <p className="text-ink text-sm font-bold mb-3">Identidad</p>
                <div className="grid gap-4 sm:grid-cols-2">
                    <TextFieldApp label="Nombre comercial" value={company.name} maxLength={100} disabled={!canEdit} onChange={(name) => updateCompany({ name })} />
                    <TextFieldApp label="Razón social" value={company.legalName} maxLength={150} disabled={!canEdit} onChange={(legalName) => updateCompany({ legalName })} />
                    <TextFieldApp label="Identificación fiscal" value={company.taxId} maxLength={40} disabled={!canEdit} onChange={(taxId) => updateCompany({ taxId })} />
                    <TextFieldApp label="Teléfono" value={company.phone} maxLength={40} disabled={!canEdit} onChange={(phone) => updateCompany({ phone })} />
                    <TextFieldApp label="Correo electrónico" value={company.email} maxLength={120} disabled={!canEdit} onChange={(email) => updateCompany({ email })} />
                    <TextFieldApp label="Sitio web" value={company.website} maxLength={200} disabled={!canEdit} onChange={(website) => updateCompany({ website })} />
                </div>
            </section>

            <section>
                <p className="text-ink text-sm font-bold mb-3">Dirección</p>
                <div className="grid gap-4 sm:grid-cols-2">
                    <TextFieldApp label="Dirección" value={company.address} maxLength={240} disabled={!canEdit} onChange={(address) => updateCompany({ address })} />
                    <TextFieldApp label="Código postal" value={company.postalCode} maxLength={20} disabled={!canEdit} onChange={(postalCode) => updateCompany({ postalCode })} />
                    <DropDownApp
                        title="Departamento"
                        data={departmentOptions}
                        value={location.departmentId ?? ""}
                        disabled={!canEdit || departmentsLoading}
                        className="w-full"
                        onChange={(value) => updateLocation({ departmentId: Number(value), cityId: null })} />
                    <DropDownApp
                        title="Ciudad"
                        data={cityOptions}
                        value={location.cityId ?? ""}
                        disabled={!canEdit || location.departmentId == null || citiesLoading}
                        className="w-full"
                        onChange={(value) => updateLocation({ cityId: Number(value) })} />
                </div>
            </section>

            <section>
                <p className="text-ink text-sm font-bold mb-3">Ubicación en el mapa</p>
                {canEdit ? (
                    <LocationPickerMap
                        mode="edit"
                        latitude={location.latitude}
                        longitude={location.longitude}
                        labels={companyLocationLabels}
                        onChange={(selection) => updateLocation({ latitude: selection.latitude, longitude: selection.longitude })} />
                ) : (
                    <LocationPickerMap
                        mode="readOnly"
                        latitude={location.latitude}
                        longitude={location.longitude}
                        labels={companyLocationLabels} />
                )}
                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    <TextFieldApp
                        label="Latitud"
                        type="number"
                        value={location.latitude?.toString() ?? ""}
                        disabled={!canEdit}
                        onChange={(value) => updateLocation({ latitude: toNumberOrNull(value) })} />
                    <TextFieldApp
                        label="Longitud"
                        type="number"
                        value={location.longitude?.toString() ?? ""}
                        disabled={!canEdit}
                        onChange={(value) => updateLocation({ longitude: toNumberOrNull(value) })} />
                </div>
            </section>

            <section>
                <p className="text-ink text-sm font-bold mb-3">Contacto</p>
                <div className="grid gap-4 sm:grid-cols-2">
                    <TextFieldApp label="Contacto principal" value={company.contactName} maxLength={100} disabled={!canEdit} onChange={(contactName) => updateCompany({ contactName })} />
                    <TextFieldApp label="Cargo" value={company.contactPosition} maxLength={100} disabled={!canEdit} onChange={(contactPosition) => updateCompany({ contactPosition })} />
                    <TextFieldApp label="Correo del contacto" value={company.contactEmail} maxLength={120} disabled={!canEdit} onChange={(contactEmail) => updateCompany({ contactEmail })} />
                    <TextFieldApp label="Teléfono del contacto" value={company.contactPhone} maxLength={40} disabled={!canEdit} onChange={(contactPhone) => updateCompany({ contactPhone })} />
                </div>
            </section>
        </div>
    )
}
