import { ENDPOINTS } from "@/api/endpoints";
import { createCatalogService } from "@/shared/base-service/baseCatalogService";
import type { AppointmentStatus } from "@/features/general-catalogs/domain/entities/appointmentStatus.type";

export const AppointmentStatusService = createCatalogService<AppointmentStatus>(ENDPOINTS.APPOINTMENTSTATUS);
