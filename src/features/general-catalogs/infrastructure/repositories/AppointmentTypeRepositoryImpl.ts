import type { AppointmentTypeRepository } from "@/features/general-catalogs/application/interfaces/ICatalogRepository";
import { AppointmentTypeService } from "@/features/general-catalogs/infrastructure/services/appointmentType.service";
import type { GetParams } from "@/shared/base-service/baseCatalogService";
import type { AppointmentType } from "@/features/general-catalogs/domain/entities/appointmentType.type";

export class AppointmentTypeRepositoryImpl implements AppointmentTypeRepository{

    async all() {
        return AppointmentTypeService.getAll();
    }

    async list(params: GetParams) {
        return AppointmentTypeService.get(params);
    }

    async getById(id: number) {
        return AppointmentTypeService.find(id);
    }

    async create(data: AppointmentType) {
        return AppointmentTypeService.post(data);
    }

    async update(id: number, data: AppointmentType) {
        return AppointmentTypeService.put(id, data);
    }
}