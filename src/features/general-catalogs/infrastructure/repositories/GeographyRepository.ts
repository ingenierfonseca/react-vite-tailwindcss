import type { DepartmentRepository, CityRepository } from "@/features/general-catalogs/application/interfaces/ICatalogRepository";
import { CityService, DeparmentService } from "@/features/general-catalogs/infrastructure/services/geography.service";
import type { GetParams } from "@/shared/base-service/baseCatalogService";
import type { City, Department } from "../../domain/entities/geography.type";

export class DepartmentRepositoryImpl implements DepartmentRepository{

    async all() {
        return DeparmentService.getAll();
    }

    async list(params: GetParams) {
        return DeparmentService.get(params);
    }

    async getById(id: number) {
        return DeparmentService.find(id);
    }

    async create(data: Department) {
        return DeparmentService.post(data);
    }

    async update(id: number, data: Department) {
        return DeparmentService.put(id, data);
    }
}


export class CityRepositoryImpl implements CityRepository{

    async all() {
        return CityService.getAll();
    }

    async list(params: GetParams) {
        return CityService.get(params);
    }

    async getById(id: number) {
        return CityService.find(id);
    }

    async getByDeparmentId(id: number) {
        return CityService.getCities(id);
    }

    async create(data: City) {
        return CityService.post(data);
    }

    async update(id: number, data: City) {
        return CityService.put(id, data);
    }
}