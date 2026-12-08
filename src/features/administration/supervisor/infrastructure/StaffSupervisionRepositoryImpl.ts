import type { PaginatedResponse } from "@/domain/paginatedResponse";
import { createCatalogService, type GetParams } from "@/shared/base-service/baseCatalogService";
import type { StaffSupervisionRepository } from "../domain/StaffSupervisionRepository";
import type { StaffSupervision, StaffSupervisionInfo } from "../domain/StaffSupervision";
import { ENDPOINTS } from "@/api/endpoints";
import api from "@/api/api";
import type { AssignmentSort, StaffSupervisionAssignment, StaffSupervisionAssignmentInfo } from "../domain/StaffSupervisionAssignment";
import type { AvailableStaff } from "../domain/AvailableStaff";

const method = ENDPOINTS.SUPERVISION
const baseService = createCatalogService<StaffSupervisionInfo, StaffSupervision, StaffSupervision>(method);

const StaffSupervisionService = {
    ...baseService,
    listAvailableSupervisors: async ({ page, search, size }: GetParams) => {
        const params = new URLSearchParams({
                pageNumber: String(page),
                pageSize: String(size ?? 10),
                search: search ?? ""
            });

        const { data } = await api.get(
            `${method}available-supervisors?${params}`
        );
        return data;
    },
    listAvailableStaff: async (id: number, { page, search, size }: GetParams) => {
        const params = new URLSearchParams({
                pageNumber: String(page),
                pageSize: String(size ?? 10),
                search: search ?? ""
            });

        const { data } = await api.get(
            `${method}${id}/available-staff?${params}`
        );
        return data;
    },
    listAssignment: async (id: number, { page, search, size }: GetParams, sort?: AssignmentSort) => {
        const params = new URLSearchParams({
                pageNumber: String(page),
                pageSize: String(size??15),
                search: String(search)
            });

        if (sort?.sortBy && sort.sortDirection) {
            params.set("sortBy", sort.sortBy);
            params.set("sortDirection", sort.sortDirection);
        }

        const { data } = await api.get(
            `${method}${id}/assignment/?${params}`
        );
        return data;
    },
    assignment: async (form: StaffSupervisionAssignment) => {
        const { data } = await api.post(`${method}assignment`, form);
        return data;
    },
    deleteAssignment: async (id: number) => {
        const { data } = await api.delete(`${method}assignment/${id}`);
        return data;
    }
}

export class StaffSupervisionRepositoryImpl implements StaffSupervisionRepository {
    async list({ page, search, size }: GetParams): Promise<PaginatedResponse<StaffSupervisionInfo>> {
        try {
            return await StaffSupervisionService.get({ page, search, size })
        } catch {
            throw new Error('No se pudieron leer los formularios guardados.')
        }
    }
    async find(id: number): Promise<StaffSupervisionInfo | null> {
        try {
            return await StaffSupervisionService.find(id);
        } catch {
            throw new Error('No se pudo obtener el registro.');
        }
    }

    async save(form: StaffSupervision): Promise<StaffSupervisionInfo> {
        try {
            if (form.id) 
                return await StaffSupervisionService.put(form.id, form);
            return await StaffSupervisionService.post(form);
        } catch {
            throw new Error('No se pudo guardar el registro.');
        }
    }

    async listAvailableSupervisors(params: GetParams): Promise<PaginatedResponse<AvailableStaff>> {
        try {
            return await StaffSupervisionService.listAvailableSupervisors(params);
        } catch {
            throw new Error('No se pudo leer el staff disponible.');
        }
    }

    async listAvailableStaff(id: number, params: GetParams): Promise<PaginatedResponse<AvailableStaff>> {
        try {
            return await StaffSupervisionService.listAvailableStaff(id, params);
        } catch {
            throw new Error('No se pudo leer el staff disponible.');
        }
    }

    async listAssignment(id: number, { page, search, size }: GetParams, sort?: AssignmentSort): Promise<PaginatedResponse<StaffSupervisionAssignmentInfo>> {
        try {
            return await StaffSupervisionService.listAssignment(id, {page, search, size}, sort)
        } catch {
            throw new Error('No se pudieron leer los formularios guardados.')
        }
    }

    async assignment(form: StaffSupervisionAssignment): Promise<StaffSupervisionAssignmentInfo> {
        try {
            return await StaffSupervisionService.assignment(form);
        } catch {
            throw new Error('No se pudo guardar el registro.');
        }
    }

    async deleteAssignment(id: number): Promise<boolean> {
        try {
            return await StaffSupervisionService.deleteAssignment(id);
        } catch {
            throw new Error('No se pudo obtener el registro.');
        }
    }
}
