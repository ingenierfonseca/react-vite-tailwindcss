import { AppointmentTypeRepositoryImpl } from "@/features/general-catalogs/infrastructure/repositories/AppointmentTypeRepositoryImpl";
import type { AppointmentTypeRepository, CityRepository, DepartmentRepository, DNITypeRepository, JobPositionRepository } from "@/features/general-catalogs/application/interfaces/ICatalogRepository";
import { JobPositionRepositoryImpl } from "../repositories/JobPositionRepositoryImpl";
import { CityRepositoryImpl, DepartmentRepositoryImpl } from "../repositories/GeographyRepository";
import { DNITypeRepositoryImpl } from "../repositories/DNITypeImpl";

const appointmentTypeRepository: AppointmentTypeRepository = new AppointmentTypeRepositoryImpl();
const cityRepository: CityRepository = new CityRepositoryImpl();
const deparmentRepository: DepartmentRepository = new DepartmentRepositoryImpl();
const dniTypeRepository: DNITypeRepository = new DNITypeRepositoryImpl();
const jobPositionRepository: JobPositionRepository = new JobPositionRepositoryImpl();

export const containerGeneralCatalog = {
  appointmentTypeRepository,
  cityRepository,
  deparmentRepository,
  dniTypeRepository,
  jobPositionRepository,
};