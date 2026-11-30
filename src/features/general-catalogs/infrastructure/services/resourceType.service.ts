import { ENDPOINTS } from "@/api/endpoints";
import { createCatalogService } from "@/shared/base-service/baseCatalogService";
import type { ResourceType } from "@/features/general-catalogs/domain/entities/resourceType.type";

export const ResourceTypeService = createCatalogService<ResourceType>(ENDPOINTS.RESOURCETYPE);
