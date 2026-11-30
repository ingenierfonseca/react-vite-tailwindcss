import { useCatalog } from "../../../../../shared/hooks/useCatalog";
import { ConsultationTypeService } from "../../../../../services/consultation-type/consultationType.service";
import type { ConsultationType } from "../../../../../domain/consultationType.type";

export const useConsultationTypes = () => {
    const { setItem, ...rest } = useCatalog<ConsultationType>({
        fetchFn: ConsultationTypeService.get
    });

    const resetItem = () => {
        setItem({
            id: 0, name: "", description: "", isActive: true
        });
    };

    return { resetItem, setItem, ...rest };
};
