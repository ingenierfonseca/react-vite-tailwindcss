import { ENDPOINTS } from "@/api/endpoints";
import { createCatalogService } from "@/shared/base-service/baseCatalogService";
import type { AppointmentType } from "../../domain/entities/appointmentType.type";

export const AppointmentTypeService = createCatalogService<AppointmentType>(ENDPOINTS.APPOINTMENTTYPE);