import { ENDPOINTS } from "../../api/endpoints";
import { createCatalogService } from "../../shared/base-service/baseCatalogService";
import type { Service } from "@/domain/service.type";

export const ServiceService = createCatalogService<Service>(ENDPOINTS.SERVICE);
