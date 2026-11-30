import type { StaffSupervisionRepository } from "../../domain/StaffSupervisionRepository";
import { StaffSupervisionRepositoryImpl } from "../StaffSupervisionRepositoryImpl";

const staffSupervisionRepository: StaffSupervisionRepository = new StaffSupervisionRepositoryImpl();

export const container = {
  staffSupervisionRepository
};