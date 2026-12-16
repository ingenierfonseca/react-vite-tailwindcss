//import { createCatalogService } from "../../shared/base-service/baseCatalogService";
//import type { Staff } from "@/domain/staff.type";
import { ENDPOINTS } from "@/api/endpoints";
import api from "@/api/api";

const method = ENDPOINTS.DASHBOARD.DENTISTADMINDASHBOARD
//const baseService = createCatalogService<Staff>(method);

export const DentistDashboardService = {
    //...baseService,
    stats: async () => {
        const { data } = await api.get(`${method}stats`);
        return data;
    },
    ortodonticsAnalytics: async () => {
        const { data } = await api.get(`${method}ortodontics-analytics`);
        return data;
    },
    revenueAnalytics: async (currencyId: number) => {
        const { data } = await api.get(`${method}monthly-revenue/${currencyId}`);
        return data;
    }
}