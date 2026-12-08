import type { BrandTheme } from "./company-settings";

export type BrandColorKey = Exclude<keyof BrandTheme, "logoUrl" | "faviconUrl">;
export type BrandMode = "light" | "dark";
export type BrandGroupId = "brand" | "surfaces" | "text" | "sidebar" | "submenu" | "header";

export interface BrandGroup {
  id: BrandGroupId;
  label: string;
  description: string;
}

export interface BrandColorField {
  key: BrandColorKey;
  darkKey?: BrandColorKey;
  label: string;
  group: BrandGroupId;
  themeVar: string;
}

export const BRAND_GROUPS: BrandGroup[] = [
  { id: "brand", label: "Marca", description: "Colores principales de botones, acentos y estados, con el color del texto que va sobre cada uno." },
  { id: "surfaces", label: "Superficies", description: "Fondo del contenido al lado del menú, tarjetas, zonas secundarias y bordes." },
  { id: "text", label: "Texto", description: "Textos principales y secundarios sobre las superficies." },
  { id: "sidebar", label: "Menú lateral", description: "Fondo, textos y elemento activo del menú principal." },
  { id: "submenu", label: "Submenú", description: "Colores del submenú cuando una sección está expandida." },
  { id: "header", label: "Encabezado y logo", description: "Nombre de la empresa y fondo del logo." },
];

export const BRAND_COLOR_FIELDS: BrandColorField[] = [
  { key: "primaryColor", label: "Principal", group: "brand", themeVar: "--color-primary" },
  { key: "primaryForegroundColor", label: "Texto sobre principal", group: "brand", themeVar: "--color-primary-foreground" },
  { key: "primaryDarkColor", label: "Principal oscuro", group: "brand", themeVar: "--color-primary-dark" },
  { key: "secondaryColor", label: "Secundario", group: "brand", themeVar: "--color-secondary" },
  { key: "secondaryForegroundColor", label: "Texto sobre secundario", group: "brand", themeVar: "--color-secondary-foreground" },
  { key: "accentColor", label: "Acento", group: "brand", themeVar: "--color-accent" },
  { key: "accentForegroundColor", label: "Texto sobre acento", group: "brand", themeVar: "--color-accent-foreground" },

  { key: "backgroundColor", darkKey: "backgroundColorDark", label: "Fondo del contenido", group: "surfaces", themeVar: "--color-canvas" },
  { key: "surfaceColor", darkKey: "surfaceColorDark", label: "Tarjetas y paneles", group: "surfaces", themeVar: "--color-surface" },
  { key: "surfaceMutedColor", darkKey: "surfaceMutedColorDark", label: "Superficies secundarias", group: "surfaces", themeVar: "--color-surface-muted" },
  { key: "borderColor", darkKey: "borderColorDark", label: "Bordes", group: "surfaces", themeVar: "--color-border" },
  { key: "borderHover", label: "Bordes al pasar el cursor", group: "surfaces", themeVar: "--color-border-hover" },

  { key: "textColor", darkKey: "textColorDark", label: "Texto principal", group: "text", themeVar: "--color-ink" },
  { key: "textMutedColor", darkKey: "textMutedColorDark", label: "Texto secundario", group: "text", themeVar: "--color-ink-muted" },

  { key: "sidebarBackground", darkKey: "sidebarBackgroundDark", label: "Fondo del menú", group: "sidebar", themeVar: "--color-sidebar" },
  { key: "sidebarText", darkKey: "sidebarTextDark", label: "Texto del menú", group: "sidebar", themeVar: "--color-sidebar-text" },
  { key: "sidebarActiveText", darkKey: "sidebarActiveTextDark", label: "Texto activo del menú", group: "sidebar", themeVar: "--color-sidebar-text-active" },
  { key: "sidebarItemBackground", darkKey: "sidebarItemBackgroundDark", label: "Elemento activo del menú", group: "sidebar", themeVar: "--color-sidebar-item" },
  { key: "sidebarItemHoverColor", darkKey: "sidebarItemHoverColorDark", label: "Elemento al pasar el cursor", group: "sidebar", themeVar: "--color-sidebar-item-hover" },

  { key: "submenuBackground", darkKey: "submenuBackgroundDark", label: "Fondo del submenú", group: "submenu", themeVar: "--color-submenu" },
  { key: "submenuText", darkKey: "submenuTextDark", label: "Texto del submenú", group: "submenu", themeVar: "--color-submenu-text" },
  { key: "submenuTextActive", darkKey: "submenuTextActiveDark", label: "Texto activo del submenú", group: "submenu", themeVar: "--color-submenu-text-active" },
  { key: "submenuLineColor", darkKey: "submenuLineColorDark", label: "Línea conectora", group: "submenu", themeVar: "--color-submenu-line" },
  { key: "submenuNodeColor", label: "Nodo inactivo", group: "submenu", themeVar: "--color-submenu-node" },
  { key: "submenuNodeActiveColor", label: "Nodo activo", group: "submenu", themeVar: "--color-submenu-node-active" },
  { key: "submenuHoverColor", darkKey: "submenuHoverColorDark", label: "Fondo al pasar el cursor", group: "submenu", themeVar: "--color-submenu-hover" },

  { key: "companyNameColor", darkKey: "companyNameColorDark", label: "Nombre de la empresa", group: "header", themeVar: "--color-company-name" },
  { key: "logoBackgroundColor", label: "Fondo del logo", group: "header", themeVar: "--color-company-logo-background" },
];

export const CONTRAST_PAIRS: Array<{ foreground: BrandColorKey; background: BrandColorKey; label: string }> = [
  { foreground: "primaryForegroundColor", background: "primaryColor", label: "Texto sobre principal" },
  { foreground: "secondaryForegroundColor", background: "secondaryColor", label: "Texto sobre secundario" },
  { foreground: "accentForegroundColor", background: "accentColor", label: "Texto sobre acento" },
  { foreground: "textColor", background: "backgroundColor", label: "Texto sobre el fondo" },
  { foreground: "textColor", background: "surfaceColor", label: "Texto sobre tarjetas" },
  { foreground: "textMutedColor", background: "surfaceColor", label: "Texto secundario sobre tarjetas" },
  { foreground: "sidebarText", background: "sidebarBackground", label: "Texto del menú" },
  { foreground: "sidebarActiveText", background: "sidebarItemBackground", label: "Texto activo del menú" },
  { foreground: "submenuText", background: "submenuBackground", label: "Texto del submenú" },
  { foreground: "submenuTextActive", background: "submenuBackground", label: "Texto activo del submenú" },
  { foreground: "companyNameColor", background: "sidebarBackground", label: "Nombre de la empresa sobre el menú" },
];

export const MIN_CONTRAST_RATIO = 4.5;

export function resolveBrandColor(branding: BrandTheme, field: BrandColorField, mode: BrandMode): string {
  return mode === "dark" && field.darkKey ? branding[field.darkKey] : branding[field.key];
}

export function resolveThemeVariables(branding: BrandTheme, mode: BrandMode): Record<string, string> {
  return Object.fromEntries(
    BRAND_COLOR_FIELDS.map((field) => [field.themeVar, resolveBrandColor(branding, field, mode)]),
  );
}

function darkKeyOf(key: BrandColorKey): BrandColorKey {
  return BRAND_COLOR_FIELDS.find((field) => field.key === key)?.darkKey ?? key;
}

function parseHex(hex: string): [number, number, number] | null {
  const match = /^#(?:([\da-f]{3})|([\da-f]{6}))$/i.exec(hex.trim());
  if (!match) return null;
  const digits = match[1]
    ? match[1].split("").map((char) => char + char).join("")
    : match[2];
  const value = parseInt(digits, 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function relativeLuminance(hex: string): number | null {
  const rgb = parseHex(hex);
  if (!rgb) return null;
  const [r, g, b] = rgb.map((channel) => {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(first: string, second: string): number | null {
  const a = relativeLuminance(first);
  const b = relativeLuminance(second);
  if (a === null || b === null) return null;
  const [lighter, darker] = a > b ? [a, b] : [b, a];
  return (lighter + 0.05) / (darker + 0.05);
}

export interface ContrastWarning {
  mode: BrandMode;
  label: string;
  ratio: number;
}

export function getContrastWarnings(branding: BrandTheme): ContrastWarning[] {
  const warnings: ContrastWarning[] = [];
  (["light", "dark"] as const).forEach((mode) => {
    CONTRAST_PAIRS.forEach((pair) => {
      const foreground = mode === "dark" ? branding[darkKeyOf(pair.foreground)] : branding[pair.foreground];
      const background = mode === "dark" ? branding[darkKeyOf(pair.background)] : branding[pair.background];
      const ratio = contrastRatio(foreground, background);
      if (ratio !== null && ratio < MIN_CONTRAST_RATIO) {
        warnings.push({ mode, label: pair.label, ratio });
      }
    });
  });
  return warnings;
}
