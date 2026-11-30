import { useCatalog } from "../../../../shared/hooks/useCatalog";
import { UserService } from "../../../../services/user/user.service";
import type { AdminUser } from "../../../../domain/adminUser.type";

export const useUsers = () => {
    const { setItem, ...rest } = useCatalog<AdminUser>({
        fetchFn: UserService.get
    });

    const resetItem = () => {
        setItem(undefined);
    };

    return { resetItem, setItem, ...rest };
};
