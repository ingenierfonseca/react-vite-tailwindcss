import type { Staff } from "@/domain/staff.type";
import type { StaffRepository } from "../domain/StaffRepository";
import { StaffService } from "@/services/staff/staff.service";
import type { PaginatedResponse } from "@/domain/paginatedResponse";
import type { GetParams } from "@/shared/base-service/baseCatalogService";

export class StaffRepositoryImpl implements StaffRepository {
    async list({ page, search, size }: GetParams): Promise<PaginatedResponse<Staff>> {
        try {
            return await StaffService.get({ page, search, size })
        } catch {
            throw new Error('No se pudieron leer los formularios guardados.')
        }
    }
    async getById(id: number): Promise<Staff | null> {
        try {
            return await StaffService.find(id);
        } catch {
            throw new Error('No se pudo obtener el registro.');
        }
    }

    async save(form: Staff): Promise<Staff> {
        try {
            if (form.id) 
                return await StaffService.put(form.id, form);
            return await StaffService.post(form);
        } catch {
            throw new Error('No se pudo guardar el registro.');
        }
    }

    async uploadAvatar(id: number, file: File): Promise<void> {
        try {
            await StaffService.uploadAvatar(id, file);
        } catch {
            throw new Error('No se pudo actualizar el avatar.');
        }
    }
}