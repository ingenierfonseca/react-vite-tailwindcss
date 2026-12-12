export function getBaseLanguage(code: string): string {
  return code.split("-")[0].toLowerCase();
}

export function getLanguageIconSrc(icon: string): string {
  return `${import.meta.env.BASE_URL}icons/${icon}`;
}
