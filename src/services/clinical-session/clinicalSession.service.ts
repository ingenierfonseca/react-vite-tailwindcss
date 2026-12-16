import api from "@/api/api";
import { ENDPOINTS } from "../../api/endpoints";
import { createCatalogService, type GetParams } from "../../shared/base-service/baseCatalogService";
import type { ClinicalSession, ClinicalSessionImportDto, ClinicalSessionShortInfo, SaveClinicalSessionRequest, SaveClinicalSessionResponse } from "./clinicalSession.type";
import type { PaginatedResponse } from "@/domain/paginatedResponse";
import type { ResponseImportResult } from "@/services/customer/customer.type";

const method = ENDPOINTS.CLINICALSESSION
const baseService = createCatalogService<ClinicalSession>(method);

export const ClinicalSessionService =  {
    ...baseService,
    post: async (request: SaveClinicalSessionRequest): Promise<SaveClinicalSessionResponse> => {
        const { data } = await api.post(`${method}`, request);
        return data;
    },

    getSessionHistory: async (customerId: number): Promise<ClinicalSession[]> => {
        const { data } = await api.get(`${method}history-customer/${customerId}`);
        return data;
    },
    customerSessionsShortInfo: async (customerId: number, { page, search, size }: GetParams): Promise<PaginatedResponse<ClinicalSessionShortInfo>> => {
        console.log("fetching sessions with params: ", { page, search, size });
        const { data } = await api.get(`${method}customer/${customerId}/short-info`);
        return {
            data: data,
            currentPage: 1,
            totalPages: 1,
            pageSize: data.length,
            totalItems: data.length
        };
    },
    bulkImport: async (customerId: number, sessions: ClinicalSessionImportDto[]): Promise<ResponseImportResult> => {
        const { data } = await api.post(`${ENDPOINTS.CLINICALSESSIONIMPORT}${customerId}`, sessions);
        return data;
    },
};