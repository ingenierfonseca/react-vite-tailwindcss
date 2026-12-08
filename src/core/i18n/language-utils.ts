export function getBaseLanguage(code: string): string {
  return code.split("-")[0].toLowerCase();
}

export function getLanguageIconSrc(icon: string): string {
  return `src/assets/icons/${icon}`;
}
