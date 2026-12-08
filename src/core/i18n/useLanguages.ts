import { useQuery } from "@tanstack/react-query";
import { LanguageService } from "./language.service";
import type { LanguageDto } from "./language.types";

const selectActiveLanguages = (languages: LanguageDto[]) =>
  languages.filter((language) => language.isActive);

export function useLanguages() {
  return useQuery({
    queryKey: ["configuration", "languages"],
    queryFn: LanguageService.getLanguages,
    select: selectActiveLanguages,
    staleTime: 1000 * 60 * 60,
    refetchOnWindowFocus: false,
  });
}
