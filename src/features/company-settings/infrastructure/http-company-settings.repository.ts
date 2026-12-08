import type { AxiosInstance } from "axios";
import type { CompanySettingsRepository } from "../domain/company-settings.repository";
import type { CompanySettings } from "../domain/company-settings";
import { fromCompanySettings, toCompanySettings, type CompanySettingsDto } from "./company-settings.dto";

export interface HttpCompanySettingsEndpoints {
  get: string;
  save: string;
  uploadLogo: string;
}

interface LogoUploadResponse {
  url: string;
}

export function createHttpCompanySettingsRepository(
  http: AxiosInstance,
  endpoints: HttpCompanySettingsEndpoints,
): CompanySettingsRepository {
  return {
    async get() {
      const { data } = await http.get<CompanySettingsDto>(endpoints.get, { timeout: 10_000 });
      return toCompanySettings(data);
    },

    async save(settings: CompanySettings) {
      const { data } = await http.put<CompanySettingsDto>(endpoints.save, fromCompanySettings(settings));
      return toCompanySettings(data);
    },

    async uploadLogo(file) {
      const formData = new FormData();
      formData.append("file", file);
      const { data } = await http.post<LogoUploadResponse>(endpoints.uploadLogo, formData, {
        headers: { "Content-Type": undefined },
      });
      if (!data?.url) throw new Error("El servidor no devolvió la URL del logo.");
      return data.url;
    },
  };
}
