import { ENDPOINTS } from "@/api/endpoints";
import { createCatalogService } from "@/shared/base-service/baseCatalogService";
import type { Resource } from "@/features/general-catalogs/domain/entities/resource.type";

export const ResourceService = createCatalogService<Resource>(ENDPOINTS.RESOURCE);
