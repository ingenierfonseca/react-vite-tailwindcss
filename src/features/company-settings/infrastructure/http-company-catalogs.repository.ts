import type { AxiosInstance } from "axios";
import type { CompanyCatalogs } from "../domain/company-catalogs";

export function createHttpCompanyCatalogsRepository(http: AxiosInstance, endpoint: string) {
  return {
    async get(): Promise<CompanyCatalogs> {
      const { data } = await http.get<CompanyCatalogs>(endpoint, { timeout: 10_000 });
      return data;
    },
  };
}
