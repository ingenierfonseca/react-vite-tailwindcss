import type { PaginatedResponse } from "@/domain/paginatedResponse"
import type { GetParams } from "@/shared/base-service/baseCatalogService"
import type { AppointmentType } from "../../domain/entities/appointmentType.type";
import type { JobPosition } from "../../domain/entities/jobPosition.type";
import type { City, Department } from "../../domain/entities/geography.type";
import type { DNIType } from "../../domain/entities/dniType.type";

export interface CatalogRepository<T, TCreate = T, TUpdate = T> {
  all(): Promise<T[]>
  list({ page, search, size }: GetParams): Promise<PaginatedResponse<T>>
  getById(id: number): Promise<T | null>
  create(data: TCreate): Promise<T>;
  update(id: number, data: TUpdate): Promise<T>;
}

export interface AppointmentTypeRepository extends CatalogRepository<AppointmentType, AppointmentType, AppointmentType> {}
export interface JobPositionRepository extends CatalogRepository<JobPosition, JobPosition, JobPosition> {}
export interface DepartmentRepository extends CatalogRepository<Department, Department, Department> {}
export interface DNITypeRepository extends CatalogRepository<DNIType, DNIType, DNIType> {}
export interface CityRepository extends CatalogRepository<City, City, City> {
  getByDeparmentId(id: number): Promise<City[]>
}