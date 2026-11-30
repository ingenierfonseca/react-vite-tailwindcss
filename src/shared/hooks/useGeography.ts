import type { City, Department } from "@/features/general-catalogs/domain/entities/geography.type";
import { containerGeneralCatalog } from "@/features/general-catalogs/infrastructure/di/containerCatalog";
import { useQuery } from "@tanstack/react-query";

export function useGeography(
  departmentId: number | null | undefined
) {
  const geography = {
    getDepartments: containerGeneralCatalog.deparmentRepository.all,
    getCities: containerGeneralCatalog.cityRepository.getByDeparmentId
  }

  const departmentsQuery = useQuery<Department[]>({
    queryKey: ["geography", "departments"],
    queryFn: geography.getDepartments,
    staleTime: Infinity,
    gcTime: Infinity,
  });

  const citiesQuery = useQuery<City[]>({
    queryKey: ["geography", "cities", departmentId],
    queryFn: () => geography.getCities(departmentId!),
    enabled: departmentId != null,
    staleTime: Infinity,
    gcTime: Infinity,
  });

  return {
    departments: departmentsQuery.data ?? [],
    departmentsLoading: departmentsQuery.isLoading,
    cities: departmentId == null ? [] : citiesQuery.data ?? [],
    citiesLoading: departmentId != null && citiesQuery.isLoading,
  };
}
