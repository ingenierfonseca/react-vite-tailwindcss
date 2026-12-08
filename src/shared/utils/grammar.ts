export type Gender = "masculine" | "feminine";

export function genderWord(
    word: string,
    gender: Gender
): string {
    return gender === "feminine" ? `${word}as` : `${word}os`;
}

export function capitalize(text: string): string {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
}