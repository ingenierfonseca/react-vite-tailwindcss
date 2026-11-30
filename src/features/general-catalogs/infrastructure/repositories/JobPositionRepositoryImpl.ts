import type { JobPositionRepository } from "@/features/general-catalogs/application/interfaces/ICatalogRepository";
import type { GetParams } from "@/shared/base-service/baseCatalogService";
import { JobPositionService } from "../services/jobPosition.service";
import type { JobPosition } from "../../domain/entities/jobPosition.type";

export class JobPositionRepositoryImpl implements JobPositionRepository{

    async all() {
        return JobPositionService.getAll();
    }

    async list(params: GetParams) {
        return JobPositionService.get(params);
    }

    async getById(id: number) {
        return JobPositionService.find(id);
    }

    async create(data: JobPosition) {
        return JobPositionService.post(data);
    }

    async update(id: number, data: JobPosition) {
        return JobPositionService.put(id, data);
    }
}