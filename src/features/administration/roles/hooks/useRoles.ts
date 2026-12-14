import { useCatalog } from "../../../../shared/hooks/useCatalog";
import { RoleService } from "../../../../services/role/role.service";
import type { AppRole } from "../../../../domain/appRole.type";

export const useRoles = () => {
    const { setItem, ...rest } = useCatalog<AppRole>({
        fetchFn: RoleService.get
    });

    const resetItem = () => {
        setItem({ id: 0, name: "", description: "" });
    };

    return { resetItem, setItem, ...rest };
};
