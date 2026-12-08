import api from "@/api/api";
import { ENDPOINTS } from "@/api/endpoints";
import type { LanguageDto } from "./language.types";

export const LanguageService = {
  async getLanguages(): Promise<LanguageDto[]> {
    const { data } = await api.get<LanguageDto[]>(ENDPOINTS.LANGUAGE.LIST);

    return data;
  },
};
