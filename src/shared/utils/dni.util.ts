export function formatIdentityCard(value: string): string {
    const compact = value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 14);
    const digits = compact.slice(0, 13).replace(/\D/g, "");
    const verifier = compact.slice(13, 14).replace(/[^A-Z]/g, "");
    const municipality = digits.slice(0, 3);
    const birthDate = digits.slice(3, 9);
    const serial = digits.slice(9, 13);

    let formatted = municipality;
    if (birthDate) formatted += `-${birthDate}`;
    if (serial || verifier) formatted += `-${serial}${verifier}`;
    return formatted;
}

export function normalizePassport(value: string): string {
    return value.replace(/[^a-zA-Z0-9]/g, "").slice(0, 9);
}