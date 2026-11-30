import { ENDPOINTS } from "@/api/endpoints";
import { createCatalogService } from "@/shared/base-service/baseCatalogService";
import type { DNIType } from "../../domain/entities/dniType.type";

export const DNITypeService = createCatalogService<DNIType>(ENDPOINTS.DNITYPE);