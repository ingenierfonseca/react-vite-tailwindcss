import { ENDPOINTS } from "../../api/endpoints";
import { createCatalogService } from "../../shared/base-service/baseCatalogService";
import type { ConsultationType } from "../../domain/consultationType.type";

export const ConsultationTypeService = createCatalogService<ConsultationType>(ENDPOINTS.CONSULTATIONTYPE);
