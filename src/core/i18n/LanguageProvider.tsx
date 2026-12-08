import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import "dayjs/locale/es";
import "dayjs/locale/en";
import { TerminologyProvider } from "@/app/provider/TerminologyProvider";
import i18n from "./index";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  LanguageContext,
  type AppLanguage,
} from "./language-context";
import type { LanguageDto } from "./language.types";
import { getBaseLanguage } from "./language-utils";
import { useAppLanguage } from "./useAppLanguage";
import { useLanguages } from "./useLanguages";

const EMPTY_LANGUAGES: LanguageDto[] = [];

function getStoredLanguage(): AppLanguage | null {
  try {
    return localStorage.getItem(LANGUAGE_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [storedLanguage, setStoredLanguage] = useState<AppLanguage | null>(getStoredLanguage);
  const { data, isLoading, isError, refetch } = useLanguages();
  const languages = data ?? EMPTY_LANGUAGES;

  const language = useMemo<AppLanguage>(() => {
    if (languages.length === 0) return storedLanguage ?? DEFAULT_LANGUAGE;

    if (storedLanguage && languages.some((item) => item.code === storedLanguage)) {
      return storedLanguage;
    }

    return (languages.find((item) => item.isDefault) ?? languages[0]).code;
  }, [languages, storedLanguage]);

  const setLanguage = useCallback((nextLanguage: AppLanguage) => {
    setStoredLanguage(nextLanguage);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
    } catch {
      // The selected language still applies for this session when storage is unavailable.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    void i18n.changeLanguage(getBaseLanguage(language));
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      languages,
      isLoading,
      isError,
      retry: () => void refetch(),
    }),
    [language, setLanguage, languages, isLoading, isError, refetch]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/** Bridges the selected UI language into MUI and the terminology API provider. */
export function LanguageRuntimeProvider({ children }: { children: ReactNode }) {
  const { language } = useAppLanguage();

  return (
    <LocalizationProvider
      dateAdapter={AdapterDayjs}
      adapterLocale={getBaseLanguage(language)}
    >
      <TerminologyProvider languageCode={language}>
        {children}
      </TerminologyProvider>
    </LocalizationProvider>
  );
}
