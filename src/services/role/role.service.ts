import { ENDPOINTS } from "../../api/endpoints";
import { createCatalogService } from "../../shared/base-service/baseCatalogService";
import type { AppRole, AppRoleInfo } from "../../domain/appRole.type";

const baseService = createCatalogService<AppRoleInfo, AppRole, AppRole>(ENDPOINTS.ROLE);

export const RoleService =  {
    ...baseService,

    /*getActive: async ({
        page,
        search
    }: { 
        page: number; search: string
     }): Promise<PaginatedResponse<Treatment>> => {
        const { data } = await api.get(`${method}active?pageNumber=${page}${search ? `&search=${search}` : ''}`);
        return data;
    }*/
};