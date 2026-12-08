import { useContext } from "react";
import { ThemeModeContext } from "./theme-context";

export function useThemeMode() {
  const context = useContext(ThemeModeContext);
  if (!context) throw new Error("useThemeMode debe usarse dentro de ThemeModeProvider");
  return context;
}
