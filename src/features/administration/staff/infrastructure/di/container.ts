import type { StaffRepository } from "../../domain/StaffRepository";
import { StaffRepositoryImpl } from "../StaffRepositoryImpl";

const staffRepository: StaffRepository = new StaffRepositoryImpl();

export const container = {
  staffRepository
};