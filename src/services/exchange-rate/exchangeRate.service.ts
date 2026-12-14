import api from "../../api/api";
import { ENDPOINTS } from "../../api/endpoints";
import { createCatalogService } from "../../shared/base-service/baseCatalogService";
import type { ExchangeRate, ExchangeRateBatchItem } from "../../domain/exchangeRate.type";

const method = ENDPOINTS.EXCHANGERATE
const baseService = createCatalogService<ExchangeRate>(method);

export const ExchangeRateService =  {
    ...baseService,

    getLatest: async (from: number, to: number): Promise<{ rate: number }> => {
        const response = await api.get<{ rate: number }>(
            `${method}latest/${from}/${to}`
        );
        return response.data;
    },

    getLatestBatch: async (from: number[], to: number): Promise<ExchangeRateBatchItem[]> => {
        const params = new URLSearchParams();
        from.forEach((id) => params.append("from", String(id)));
        params.append("to", String(to));

        const response = await api.get<ExchangeRateBatchItem[]>(
            `${method}latest/batch?${params}`
        );
        return response.data;
    }
}