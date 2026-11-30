import api from "../../api/api";
import type { PaginatedResponse, Result } from "../../domain/paginatedResponse";

export interface GetParams {
    size?: number;
    page: number;
    search?: string;
}

export interface CatalogService<T, TCreate = T, TUpdate = T> {
    getAll(): Promise<T[]>;
    get(params: GetParams): Promise<PaginatedResponse<T>>;
    find(id: number): Promise<T>;
    post(payload: TCreate): Promise<T>;
    post_(payload: TCreate): Promise<Result<T>>;
    put(id: number, payload: TUpdate): Promise<T>;
}

export function createCatalogService<T, TCreate = T, TUpdate = T>(
    endpoint: string
): CatalogService<T, TCreate, TUpdate> {
    return {
        getAll: async () => {
            const { data } = await api.get(
                `${endpoint}all`
            );

            return data;
        },

        get: async ({ page, search, size }) => {
            const params = new URLSearchParams({
                pageNumber: String(page),
                pageSize: String(size??15),
                search: String(search)
            });

            const { data } = await api.get(
                `${endpoint}?${params}`
            );

            return data;
        },

        find: async (id) => {
            const { data } = await api.get(`${endpoint}${id}`);
            return data;
        },

        post: async (payload) => {
            const { data } = await api.post(endpoint, payload);
            return data;
        },

        post_: async (payload) => {
            const { data } = await api.post(endpoint, payload);
            return data;
        },
        
        put: async (id, payload) => {
            const { data } = await api.put(`${endpoint}${id}`, payload);
            return data;
        },
    };
}