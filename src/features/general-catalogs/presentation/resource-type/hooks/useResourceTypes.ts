import { ResourceTypeService } from "@/features/general-catalogs/infrastructure/services/resourceType.service";
import { useCatalog } from "../../../../../shared/hooks/useCatalog";
import type { ResourceType } from "../../../domain/entities/resourceType.type";

export const useResourceTypes = () => {
    const { setItem, ...rest } = useCatalog<ResourceType>({
        fetchFn: ResourceTypeService.get
    });

    const resetItem = () => {
        setItem({
            id: 0, name: ""
        });
    };

    return { resetItem, setItem, ...rest };
};
