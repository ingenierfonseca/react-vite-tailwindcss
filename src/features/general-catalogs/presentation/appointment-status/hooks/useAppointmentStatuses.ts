import { AppointmentStatusService } from "@/features/general-catalogs/infrastructure/services/appointmentStatus.service";
import { useCatalog } from "../../../../../shared/hooks/useCatalog";
import type { AppointmentStatus } from "../../../domain/entities/appointmentStatus.type";

export const useAppointmentStatuses = () => {
    const { setItem, ...rest } = useCatalog<AppointmentStatus>({
        fetchFn: AppointmentStatusService.get
    });

    const resetItem = () => {
        setItem({
            id: 0, name: ""
        });
    };

    return { resetItem, setItem, ...rest };
};
