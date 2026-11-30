import { ENDPOINTS } from "../../api/endpoints";
import { createCatalogService } from "../../shared/base-service/baseCatalogService";
import type { AdminUser, UserRoleDashboard } from "../../domain/adminUser.type";
import api from "@/api/api";

const baseService = createCatalogService<AdminUser>(ENDPOINTS.USER);

export const UserService =  {
    ...baseService,

    getDashboard: async (): Promise<UserRoleDashboard[]> => {
        const { data } = await api.get(`${ENDPOINTS.USER}dashboard`);
        return data;
    }
}