import { createCatalogService } from "../shared/base-service/baseCatalogService";
import type { TreatmentCategory } from "../domain/treatmentCategory.type";
import { ENDPOINTS } from "@/api/endpoints";

const method = ENDPOINTS.TREATMENTCATEGORY
const baseService = createCatalogService<TreatmentCategory>(method);

export const TreatmentCategoryService =  {
    ...baseService
}