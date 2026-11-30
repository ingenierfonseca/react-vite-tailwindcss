import type { DNITypeRepository } from "@/features/general-catalogs/application/interfaces/ICatalogRepository";
import type { GetParams } from "@/shared/base-service/baseCatalogService";
import { DNITypeService } from "../services/dniType.service";
import type { DNIType } from "../../domain/entities/dniType.type";

export class DNITypeRepositoryImpl implements DNITypeRepository{

    async all() {
        return DNITypeService.getAll();
    }

    async list(params: GetParams) {
        return DNITypeService.get(params);
    }

    async getById(id: number) {
        return DNITypeService.find(id);
    }

    async create(data: DNIType) {
        return DNITypeService.post(data);
    }

    async update(id: number, data: DNIType) {
        return DNITypeService.put(id, data);
    }
}