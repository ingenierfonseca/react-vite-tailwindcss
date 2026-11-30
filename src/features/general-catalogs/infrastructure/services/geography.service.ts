import { api } from "@/core/api";
import { ENDPOINTS } from "@/api/endpoints";
import type { City, Department } from "../../domain/entities/geography.type";
import { createCatalogService } from "@/shared/base-service/baseCatalogService";



export const DeparmentService = createCatalogService<Department>(ENDPOINTS.GEOGRAPHY.DEPARTMENTS);

export const baseService = createCatalogService<City>(ENDPOINTS.GEOGRAPHY.CITIES);

export const CityService =  {
    ...baseService,

    async getCities(departmentId: number): Promise<City[]> {
        const { data } = await api.get<City[]>(ENDPOINTS.GEOGRAPHY.CITIES_FOR_DEPARTMENT(departmentId));
      return data;
    }
}