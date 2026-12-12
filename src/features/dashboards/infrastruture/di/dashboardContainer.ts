import type { DentistDashboardRepository } from "../../domain/DentistDashboardRepository";
import { DentistDashboardRepositoryImpl } from "../DentistDashboardRepositoryImpl";

const dentistDashboardRepository: DentistDashboardRepository = new DentistDashboardRepositoryImpl();

export const dashboardContainer = {
  dentistDashboardRepository
};