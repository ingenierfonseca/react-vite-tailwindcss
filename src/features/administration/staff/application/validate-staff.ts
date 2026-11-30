import type { Staff } from "@/domain/staff.type";
import { validateBirthDate } from "@/shared/utils/date.util";
import { validateEmail } from "@/shared/utils/email.util";
import { validatePhoneNumber } from "@/shared/utils/number.util";

export interface StaffValidationMessages {
  idRequired: string;
  invalidIdentityCard: string;
  invalidPassport: string;
  firstNameRequired: string;
  lastNameRequired: string;
  genderRequired: string;
  departmentRequired: string;
  cityRequired: string;
  addressRequired: string;
  birthDateRequired: string;
  invalidBirthDate: string;
  invalidPhone: string;
  invalidEmail: string;
  avatarUploadUnavailable: string;
}

export function validateStaff(
  staff: Staff,
  messages: StaffValidationMessages,
): string | null {
  if (!staff.dni.trim()) return messages.idRequired;
  if (staff.dniTypeId === 1 && !/^\d{3}-\d{6}-\d{4}[A-Z]$/.test(staff.dni.trim().toUpperCase())) {
    return messages.invalidIdentityCard;
  }
  if (staff.dniTypeId === 2 && !/^[A-Z0-9]{1,9}$/i.test(staff.dni.trim())) {
    return messages.invalidPassport;
  }
  if (!staff.firstName.trim()) return messages.firstNameRequired;
  if (!staff.lastName.trim()) return messages.lastNameRequired;
  if (!staff.gender.trim()) return messages.genderRequired;
  if (!staff.birthDate.trim()) return messages.birthDateRequired;

  const birthDateValidation = validateBirthDate(new Date(staff.birthDate));
  if (!birthDateValidation.isValid) return messages.invalidBirthDate;

  if (staff.departmentId == null || staff.departmentId <= 0) return messages.departmentRequired;
  if (staff.cityId == null || staff.cityId <= 0) return messages.cityRequired;
  if (!staff.address!.trim()) return messages.addressRequired;
  

  if (staff.phone?.trim() && !validatePhoneNumber(staff.phone.trim())) {
    return messages.invalidPhone;
  }
  if (staff.email?.trim() && !validateEmail(staff.email.trim())) {
    return messages.invalidEmail;
  }

  return null;
}