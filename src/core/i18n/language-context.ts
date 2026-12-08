import { createContext } from "react";
import type { LanguageDto } from "./language.types";

export type AppLanguage = string;

export const LANGUAGE_STORAGE_KEY = "app-language";

export const DEFAULT_LANGUAGE: AppLanguage = "es-NI";

export interface LanguageContextValue {
  language: AppLanguage;
  setLanguage: (language: AppLanguage) => void;
  languages: LanguageDto[];
  isLoading: boolean;
  isError: boolean;
  retry: () => void;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);
