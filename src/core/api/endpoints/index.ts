import { AUTH_ENDPOINTS } from "./auth";
import { CATALOG_ENDPOINTS } from "../../../features/general-catalogs/infrastructure/config/catalogEndpoints";
import { CLINICAL_ENDPOINTS } from "./clinical";
import { OPERATIONS_ENDPOINTS } from "./operations";
import { SETTINGS_ENDPOINTS } from "./settings";
import { CREDIT_ENDPOINTS } from "./credit";
import { STAFF_LOCATION_ENDPOINTS } from "./staff-location";
import { TERMINOLOGY_ENDPOINTS } from "./terminology";
import { LANGUAGE_ENDPOINTS } from "./language";
import { DASHBOARD_ENDPOINTS } from "@/features/dashboards/infrastruture/config/dashboardEndpoint";

export { AUTH_ENDPOINTS } from "./auth";
export { LANGUAGE_ENDPOINTS } from "./language";
export { CATALOG_ENDPOINTS } from "../../../features/general-catalogs/infrastructure/config/catalogEndpoints";
export { CLINICAL_ENDPOINTS } from "./clinical";
export { OPERATIONS_ENDPOINTS } from "./operations";
export { SETTINGS_ENDPOINTS } from "./settings";
export { CREDIT_ENDPOINTS } from "./credit";
export { STAFF_LOCATION_ENDPOINTS } from "./staff-location";
export { DASHBOARD_ENDPOINTS } from "@/features/dashboards/infrastruture/config/dashboardEndpoint";

/** Central endpoint catalog. Flat keys remain for compatibility with services. */
export const ENDPOINTS = {
  ...AUTH_ENDPOINTS,
  AUTH: AUTH_ENDPOINTS,
  ...CATALOG_ENDPOINTS,
  ...CLINICAL_ENDPOINTS,
  ...OPERATIONS_ENDPOINTS,
  ...SETTINGS_ENDPOINTS,
  ...CREDIT_ENDPOINTS,
  ...STAFF_LOCATION_ENDPOINTS,
  CREDIT: CREDIT_ENDPOINTS,
  DASHBOARD: DASHBOARD_ENDPOINTS,
  STAFF_LOCATION: STAFF_LOCATION_ENDPOINTS,
  TERMINOLOGY: TERMINOLOGY_ENDPOINTS,
  LANGUAGE: LANGUAGE_ENDPOINTS
} as const;
