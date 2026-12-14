import { useCatalog } from "../../../../shared/hooks/useCatalog";
import { PermissionService } from "../../../../services/permission/permission.service";
import type { Permission } from "../../../../domain/permission.type";

export const usePermissionList = () => {
    const { setItem, ...rest } = useCatalog<Permission>({
        fetchFn: PermissionService.get
    });

    const resetItem = () => {
        setItem({ id: 0, name: "", description: "", module: "" });
    };

    return { resetItem, setItem, ...rest };
};
