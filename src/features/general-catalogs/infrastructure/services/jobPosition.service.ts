import { ENDPOINTS } from "@/api/endpoints";
import { createCatalogService } from "@/shared/base-service/baseCatalogService";
import type { JobPosition } from "../../domain/entities/jobPosition.type";

export const JobPositionService = createCatalogService<JobPosition>(ENDPOINTS.JOBPOSITION);