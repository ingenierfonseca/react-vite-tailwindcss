import { useQuery } from "@tanstack/react-query";
import { DoctorService } from "@/services/doctor/doctor.service";
import { ResourceService } from "@/features/general-catalogs/infrastructure/services/resource.service";
import { AppointmentTypeService } from "@/features/general-catalogs/infrastructure/services/appointmentType.service";
import { AppointmentStatusService } from "@/features/general-catalogs/infrastructure/services/appointmentStatus.service";

export interface AgendaCatalogItem {
    id: number;
    name: string;
}

const MAX_DOCTOR_PAGES = 50;

async function fetchAllDoctors(): Promise<AgendaCatalogItem[]> {
    const doctors: AgendaCatalogItem[] = [];
    for (let page = 1; page <= MAX_DOCTOR_PAGES; page++) {
        const response = await DoctorService.get({ page });
        doctors.push(...response.data.map((doctor) => ({
            id: doctor.id,
            name: `${doctor.firstName} ${doctor.lastName}`.trim(),
        })));
        if (page >= (response.totalPages ?? 1)) break;
    }
    return doctors;
}

const CATALOG_STALE_TIME = 1000 * 60 * 10;

export function useAgendaCatalogs() {
    const doctors = useQuery({ queryKey: ["agenda", "doctors"], queryFn: fetchAllDoctors, staleTime: CATALOG_STALE_TIME });
    const resources = useQuery({
        queryKey: ["agenda", "resources"],
        queryFn: async () => (await ResourceService.getAll()).map((resource) => ({ id: resource.id, name: resource.name })),
        staleTime: CATALOG_STALE_TIME,
    });
    const types = useQuery({
        queryKey: ["agenda", "types"],
        queryFn: async () => (await AppointmentTypeService.getAll()).map((type) => ({ id: type.id, name: type.name })),
        staleTime: CATALOG_STALE_TIME,
    });
    const statuses = useQuery({
        queryKey: ["agenda", "statuses"],
        queryFn: async () => (await AppointmentStatusService.getAll()).map((status) => ({ id: status.id, name: status.name })),
        staleTime: CATALOG_STALE_TIME,
    });

    return {
        doctors: doctors.data ?? [],
        resources: resources.data ?? [],
        types: types.data ?? [],
        statuses: statuses.data ?? [],
    };
}
