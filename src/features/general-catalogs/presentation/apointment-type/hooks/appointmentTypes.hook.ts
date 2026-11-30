import type { AppointmentType } from "@/features/general-catalogs/domain/entities/appointmentType.type";
import { useGeneralCatalog } from "@/features/general-catalogs/hooks/useGeneralCatalog";
import { containerGeneralCatalog } from "@/features/general-catalogs/infrastructure/di/containerCatalog";

export const useAppointmentTypes = () => {
    const { setItem, ...rest } =  useGeneralCatalog<AppointmentType>({
        repository: containerGeneralCatalog.appointmentTypeRepository,
        size: 15
    })

    const resetItem = () => {
        setItem({
            id: 0,
            name: '',
            description: '',
            durationMinutes: 30
        })
    }

    return {
        resetItem,
        setItem,
        ...rest
    }
};