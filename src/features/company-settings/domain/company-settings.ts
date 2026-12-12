import { BRAND_COLOR_FIELDS } from "./brand-palette";

export interface CompanyProfile {
  name: string;
  legalName: string;
  taxId: string;
  email: string;
  phone: string;
  address: string;
  postalCode: string;
  website: string;
  contactName: string;
  contactPosition: string;
  contactEmail: string;
  contactPhone: string;
  updatedAtUtc: string;
}

export interface CompanyLocation {
  departmentId: number | null;
  cityId: number | null;
  latitude: number | null;
  longitude: number | null;
  deparmentName: string | null;
  cityName: string | null;
}

export interface CompanyRegion {
  dateFormatId: number | null;
  timeZoneId: number | null;
  currencyId: number | null;
  timeZoneName: string | null;
  currencySymbol: string | null;
  financialYearStartMonthId: number | null;
  financialYearStartDay: number;
  workingDayIds: number[];
  workingHoursPerDay: number;
  workdayStartTime: string;
  workdayEndTime: string;
}

export interface BrandTheme {
  logoUrl: string;
  faviconUrl: string;
  primaryColor: string;
  primaryForegroundColor: string;
  primaryDarkColor: string;
  secondaryColor: string;
  secondaryForegroundColor: string;
  accentColor: string;
  accentForegroundColor: string;
  backgroundColor: string;
  backgroundColorDark: string;
  surfaceColor: string;
  surfaceColorDark: string;
  surfaceMutedColor: string;
  surfaceMutedColorDark: string;
  borderColor: string;
  borderColorDark: string;
  borderHover: string;
  textColor: string;
  textColorDark: string;
  textMutedColor: string;
  textMutedColorDark: string;
  sidebarBackground: string;
  sidebarBackgroundDark: string;
  sidebarText: string;
  sidebarTextDark: string;
  sidebarActiveText: string;
  sidebarActiveTextDark: string;
  sidebarItemBackground: string;
  sidebarItemBackgroundDark: string;
  sidebarItemHoverColor: string;
  sidebarItemHoverColorDark: string;
  submenuBackground: string;
  submenuBackgroundDark: string;
  submenuText: string;
  submenuTextDark: string;
  submenuTextActive: string;
  submenuTextActiveDark: string;
  submenuLineColor: string;
  submenuLineColorDark: string;
  submenuNodeColor: string;
  submenuNodeActiveColor: string;
  submenuHoverColor: string;
  submenuHoverColorDark: string;
  companyNameColor: string;
  companyNameColorDark: string;
  logoBackgroundColor: string;
}

export interface CompanySettings {
  id: number;
  version: string;
  company: CompanyProfile;
  location: CompanyLocation;
  region: CompanyRegion;
  branding: BrandTheme;
}

export function createDefaultCompanySettings(): CompanySettings {
  return {
    id: 1,
    version: "1.0.0",
    company: {
      name: "Clínica Fonseca",
      legalName: "",
      taxId: "",
      email: "",
      phone: "",
      address: "",
      postalCode: "",
      website: "",
      contactName: "",
      contactPosition: "",
      contactEmail: "",
      contactPhone: "",
      updatedAtUtc: ""
    },
    location: {
      departmentId: null,
      cityId: null,
      latitude: null,
      longitude: null,
      deparmentName: null,
      cityName: null
    },
    region: {
      dateFormatId: null,
      timeZoneId: null,
      currencyId: null,
      financialYearStartMonthId: null,
      financialYearStartDay: 1,
      workingDayIds: [1, 2, 3, 4, 5],
      workingHoursPerDay: 10,
      workdayStartTime: "08:00",
      workdayEndTime: "18:00",
      timeZoneName: null,
      currencySymbol: null
    },
    branding: {
      logoUrl: "",
      faviconUrl: "",
      primaryColor: "#371949",
      primaryForegroundColor: "#ffffff",
      primaryDarkColor: "#556ade",
      secondaryColor: "#371949",
      secondaryForegroundColor: "#ffffff",
      accentColor: "#e8890c",
      accentForegroundColor: "#1f2937",
      backgroundColor: "#f1f1f2",
      backgroundColorDark: "#0f172a",
      surfaceColor: "#ffffff",
      surfaceColorDark: "#1e293b",
      surfaceMutedColor: "#f1f1f2",
      surfaceMutedColorDark: "#273449",
      borderColor: "#dfeaf2",
      borderColorDark: "#334155",
      borderHover: "#fbbf24",
      textColor: "#1e293b",
      textColorDark: "#e2e8f0",
      textMutedColor: "#64748b",
      textMutedColorDark: "#94a3b8",
      sidebarBackground: "#371949",
      sidebarBackgroundDark: "#0f172a",
      sidebarText: "#a789b9",
      sidebarTextDark: "#cbd5e1",
      sidebarActiveText: "#FFFFFF",
      sidebarActiveTextDark: "#ffffff",
      sidebarItemBackground: "#371949",
      sidebarItemBackgroundDark: "#334155",
      sidebarItemHoverColor: "#4c2a5e",
      sidebarItemHoverColorDark: "#1e293b",
      submenuBackground: "#371949",
      submenuBackgroundDark: "#0f172a",
      submenuText: "#a789b9",
      submenuTextDark: "#94a3b8",
      submenuTextActive: "#ffffff",
      submenuTextActiveDark: "#ffffff",
      submenuLineColor: "#a789b9",
      submenuLineColorDark: "#475569",
      submenuNodeColor: "#a789b9",
      submenuNodeActiveColor: "#ff7043",
      submenuHoverColor: "#4c2a5e",
      submenuHoverColorDark: "#1e293b",
      companyNameColor: "#ffffff",
      companyNameColorDark: "#ffffff",
      logoBackgroundColor: "#23315e",
    },
  };
}

const HEX_COLOR = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HTTP_URL = /^(https?:\/\/)[^\s]+$/i;
const LOCAL_OR_HTTP_URL = /^(https?:\/\/|\/(?!\/))[^\s]+$/i;
const MAX_DAYS_BY_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

const toMinutes = (time: string): number | null => {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time);
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
};

export function validateCompanySettings(settings: CompanySettings): string | null {
  const { company, location, region, branding } = settings;

  if (!company.name.trim()) return "El nombre de la empresa es obligatorio.";
  if (company.email && !EMAIL.test(company.email)) return "El correo de la empresa no es válido.";
  if (company.contactEmail && !EMAIL.test(company.contactEmail)) return "El correo del contacto no es válido.";
  if (company.website && !HTTP_URL.test(company.website)) return "El sitio web debe ser una URL http(s) válida.";

  if (location.cityId != null && location.departmentId == null) return "Selecciona un departamento antes de la ciudad.";
  if ((location.latitude == null) !== (location.longitude == null)) return "La latitud y la longitud deben indicarse juntas.";
  if (location.latitude != null && (location.latitude < -90 || location.latitude > 90)) return "La latitud debe estar entre -90 y 90.";
  if (location.longitude != null && (location.longitude < -180 || location.longitude > 180)) return "La longitud debe estar entre -180 y 180.";

  if (region.dateFormatId == null) return "Selecciona un formato de fecha.";
  if (region.timeZoneId == null) return "Selecciona una zona horaria.";
  if (region.currencyId == null) return "Selecciona una moneda.";
  if (region.financialYearStartMonthId == null) return "Selecciona el mes de inicio del año financiero.";
  const maxDay = MAX_DAYS_BY_MONTH[region.financialYearStartMonthId - 1];
  if (region.financialYearStartDay < 1 || region.financialYearStartDay > maxDay) {
    return `El día de inicio del año financiero debe estar entre 1 y ${maxDay}.`;
  }
  if (region.workingDayIds.length === 0) return "Selecciona al menos un día laborable.";
  if (region.workingHoursPerDay <= 0 || region.workingHoursPerDay > 24) return "Las horas por día deben estar entre 0 y 24.";
  const workdayStart = toMinutes(region.workdayStartTime);
  const workdayEnd = toMinutes(region.workdayEndTime);
  if (workdayStart === null || workdayEnd === null) return "La hora de inicio y fin de la jornada deben tener formato HH:mm.";
  if (workdayEnd <= workdayStart) return "La hora de fin de la jornada debe ser posterior a la hora de inicio.";
  /*if (Math.abs((workdayEnd - workdayStart) / 60 - region.workingHoursPerDay) > 0.01) {
    return "Las horas por día deben coincidir con la jornada (hora de fin menos hora de inicio).";
  }*/

  for (const field of BRAND_COLOR_FIELDS) {
    const keys = [field.key, field.darkKey].filter((key): key is NonNullable<typeof key> => Boolean(key));
    for (const key of keys) {
      if (!HEX_COLOR.test(branding[key])) return `${field.label} debe ser un color hexadecimal válido.`;
    }
  }

  for (const [label, value] of [["Logo", branding.logoUrl], ["Favicon", branding.faviconUrl]] as const) {
    if (value && !LOCAL_OR_HTTP_URL.test(value)) return `${label}: ingresa una URL http(s) válida o una ruta local.`;
  }

  return null;
}
