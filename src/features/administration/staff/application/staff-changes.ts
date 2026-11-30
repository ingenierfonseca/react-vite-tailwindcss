import type { Staff } from "@/domain/staff.type";

export function hasStaffDetailsChanged(current: Staff, original: Staff): boolean {
  const keys = Object.keys(current) as Array<keyof Staff>;
  return keys.some((key) => !Object.is(current[key], original[key]));
}