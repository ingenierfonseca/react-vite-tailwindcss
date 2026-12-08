import type { BrandTheme, CompanySettings } from "../domain/company-settings";
import { createDefaultCompanySettings } from "../domain/company-settings";

export interface CompanySettingsDto {
  id: number;
  version: string;
  company: {
    name: string;
    legalName?: string | null;
    taxId?: string | null;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    postalCode?: string | null;
    website?: string | null;
    contactName?: string | null;
    contactPosition?: string | null;
    contactEmail?: string | null;
    contactPhone?: string | null;
    updatedAtUtc?: string | null;
  };
  location: {
    departmentId?: number | null;
    cityId?: number | null;
    latitude?: number | null;
    longitude?: number | null;
    deparmentName?: string | null;
    cityName?: string | null
  };
  region: {
    dateFormatId: number;
    timeZoneId: number;
    currencyId: number;
    financialYearStartMonthId: number;
    financialYearStartDay: number;
    workingHoursPerDay: number;
    workdayStartTime: string;
    workdayEndTime: string;
    workingDayIds: number[];
    currencySymbol?: string | null;
    timeZoneName?: string | null;
  };
  branding: Partial<Record<keyof BrandTheme, string | null>>;
}

const text = (value: string | null | undefined, fallback: string) => value ?? fallback;

export function toCompanySettings(dto: CompanySettingsDto): CompanySettings {
  const defaults = createDefaultCompanySettings();
  const branding = { ...defaults.branding };
  (Object.keys(branding) as Array<keyof BrandTheme>).forEach((key) => {
    branding[key] = dto.branding?.[key] ?? defaults.branding[key];
  });

  return {
    id: dto.id ?? defaults.id,
    version: dto.version ?? defaults.version,
    company: {
      name: text(dto.company?.name, defaults.company.name),
      legalName: text(dto.company?.legalName, ""),
      taxId: text(dto.company?.taxId, ""),
      email: text(dto.company?.email, ""),
      phone: text(dto.company?.phone, ""),
      address: text(dto.company?.address, ""),
      postalCode: text(dto.company?.postalCode, ""),
      website: text(dto.company?.website, ""),
      contactName: text(dto.company?.contactName, ""),
      contactPosition: text(dto.company?.contactPosition, ""),
      contactEmail: text(dto.company?.contactEmail, ""),
      contactPhone: text(dto.company?.contactPhone, ""),
      updatedAtUtc: text(dto.company?.updatedAtUtc, "")
    },
    location: {
      departmentId: dto.location?.departmentId ?? null,
      cityId: dto.location?.cityId ?? null,
      latitude: dto.location?.latitude ?? null,
      longitude: dto.location?.longitude ?? null,
      deparmentName: text(dto.location?.deparmentName, ""),
      cityName: text(dto.location?.cityName, "")
    },
    region: {
      dateFormatId: dto.region?.dateFormatId ?? null,
      timeZoneId: dto.region?.timeZoneId ?? null,
      currencyId: dto.region?.currencyId ?? null,
      financialYearStartMonthId: dto.region?.financialYearStartMonthId ?? null,
      financialYearStartDay: dto.region?.financialYearStartDay ?? defaults.region.financialYearStartDay,
      workingHoursPerDay: dto.region?.workingHoursPerDay ?? defaults.region.workingHoursPerDay,
      workdayStartTime: dto.region?.workdayStartTime ?? defaults.region.workdayStartTime,
      workdayEndTime: dto.region?.workdayEndTime ?? defaults.region.workdayEndTime,
      workingDayIds: dto.region?.workingDayIds ?? defaults.region.workingDayIds,
      timeZoneName: text(dto.region?.timeZoneName, ""),
      currencySymbol: text(dto.region?.currencySymbol, "")
    },
    branding,
  };
}

const optional = (value: string) => (value.trim() ? value.trim() : null);

export function fromCompanySettings(settings: CompanySettings): CompanySettingsDto {
  const { company, location, region, branding } = settings;

  return {
    id: settings.id,
    version: settings.version,
    company: {
      name: company.name.trim(),
      legalName: optional(company.legalName),
      taxId: optional(company.taxId),
      email: optional(company.email),
      phone: optional(company.phone),
      address: optional(company.address),
      postalCode: optional(company.postalCode),
      website: optional(company.website),
      contactName: optional(company.contactName),
      contactPosition: optional(company.contactPosition),
      contactEmail: optional(company.contactEmail),
      contactPhone: optional(company.contactPhone),
    },
    location: {
      departmentId: location.departmentId,
      cityId: location.cityId,
      latitude: location.latitude,
      longitude: location.longitude,
    },
    region: {
      dateFormatId: region.dateFormatId ?? 0,
      timeZoneId: region.timeZoneId ?? 0,
      currencyId: region.currencyId ?? 0,
      financialYearStartMonthId: region.financialYearStartMonthId ?? 0,
      financialYearStartDay: region.financialYearStartDay,
      workingHoursPerDay: region.workingHoursPerDay,
      workdayStartTime: region.workdayStartTime,
      workdayEndTime: region.workdayEndTime,
      workingDayIds: region.workingDayIds,
    },
    branding: { ...branding },
  };
}
