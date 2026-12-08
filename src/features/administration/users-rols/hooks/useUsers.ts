import { useCatalog } from "../../../../shared/hooks/useCatalog";
import { UserService } from "../../../../services/user/user.service";
import type { AdminUser } from "../../../../domain/adminUser.type";
import { useRef } from "react";

export const useUsers = () => {
    const { setItem, ...rest } = useCatalog<AdminUser>({
        fetchFn: UserService.get
    });

    const resetItem = () => {
        setItem(undefined);
    };

    const searchTimer = useRef<number | null>(null)
    const handleAssignmentSearch = (value: string) => {
            rest.setSearch(value)
            if (searchTimer.current !== null) window.clearTimeout(searchTimer.current);
            searchTimer.current = window.setTimeout(() => {
                rest.setCurrentPage(1);
                UserService.get
            }, 300);
        }

    return { resetItem, setItem, handleAssignmentSearch, ...rest };
};
