import type { DNIType } from "@/features/general-catalogs/domain/entities/dniType.type";
import { containerGeneralCatalog } from "@/features/general-catalogs/infrastructure/di/containerCatalog";
import { useEffect, useState } from "react";

export function useDNITipe() {
    const [dniTypes, setDniTypes] = useState<DNIType[]>([])
    const [dniTypesLoading, setDniTypesLoading] = useState(false)

    const loadDNITypes = async () => {
        try {
            setDniTypesLoading(true)
            const data = await containerGeneralCatalog.dniTypeRepository.all();
            setDniTypes(data ?? []);
            setDniTypesLoading(false)
        } catch (error) {
            setDniTypesLoading(false)
            setDniTypes([]);
        }
    };

    useEffect(() => {
        loadDNITypes()
    }, [])

    return {
        dniTypes,
        dniTypesLoading
    }
}