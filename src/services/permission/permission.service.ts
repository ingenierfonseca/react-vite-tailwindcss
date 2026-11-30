import { ENDPOINTS } from "../../api/endpoints";
import { createCatalogService } from "../../shared/base-service/baseCatalogService";
import type { Permission } from "../../domain/permission.type";

export const PermissionService = createCatalogService<Permission>(ENDPOINTS.PERMISSION);
