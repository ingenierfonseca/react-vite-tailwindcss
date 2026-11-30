import { SpecialtyService } from "@/features/general-catalogs/infrastructure/services/specialty.service";
import { useCatalog } from "../../../../../shared/hooks/useCatalog";
import type { Specialty } from "../../../domain/entities/specialty.type";

export const useSpecialties = () => {
    const { setItem, ...rest } = useCatalog<Specialty>({
        fetchFn: SpecialtyService.get
    });

    const resetItem = () => {
        setItem({
            id: 0, name: "", description: "", isActive: true
        });
    };

    return { resetItem, setItem, ...rest };
};
