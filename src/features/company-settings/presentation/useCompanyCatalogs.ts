import { useQuery } from "@tanstack/react-query";
import { companyCatalogsRepository } from "@/app/composition/company-settings";
import type { CompanyCatalogs } from "../domain/company-catalogs";

export function useCompanyCatalogs() {
  const query = useQuery<CompanyCatalogs>({
    queryKey: ["company-settings", "catalogs"],
    queryFn: () => companyCatalogsRepository.get(),
    staleTime: Infinity,
    gcTime: Infinity,
  });

  return {
    catalogs: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
  };
}
