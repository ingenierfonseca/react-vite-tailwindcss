import { validateBirthDate } from "@/shared/utils/date.util";
import { z } from "zod";
import type { StaffLabels } from "../domain/StaffLabels";
import { validatePhoneNumber } from "@/shared/utils/number.util";
import { validateEmail } from "@/shared/utils/email.util";

export const createStaffSchema = (labels: StaffLabels) => {
  const zodDateValidation = (val: string | undefined, ctx: z.core.$RefinementCtx<string | undefined>) => {
    if (!val) return;

    const date = new Date(val);
    if (isNaN(date.getTime())) {
      ctx.addIssue({
        code: "custom",
        message: labels.invalid_birth_date,
      });
      return;
    }

    const result = validateBirthDate(date);

    if (!result.isValid) {
      ctx.addIssue({
        code: "custom",
        message: result.message,
      });
    }
  }

  const validateDniFormat = (dni: string, idType: number, labels: StaffLabels): string | null => {
    if (idType === 1) {
      const idCardRegex = /^\d{3}-\d{6}-\d{4}[A-Z]$/;
      if (!idCardRegex.test(dni.toUpperCase())) {
        return labels.invalid_identity_card;
      }
    } 
    
    if (idType === 2) {
      const passportRegex = /^[A-Z0-9]{1,9}$/i;
      if (!passportRegex.test(dni)) {
        return labels.invalid_passport;
      }
    }

    return null;
  };

  return z.object({
    id: z.number(),
    dniTypeId: z.number().min(1, labels.dni_type_required),
    dni: z.string().min(1, labels.entity_id_required),
    firstName: z.string().min(1, labels.entity_name_required),
    lastName: z.string().min(1, labels.entity_last_name_required),
    gender: z.string().min(1, labels.entity_gender_required),
    birthDate: z.string().min(1, labels.entity_birth_date_required)
      .superRefine((val, ctx) => zodDateValidation(val, ctx)),
    departmentId: z.number().min(1, labels.department_required),
    cityId: z.number().min(1, labels.city_required),
    address: z.string().min(1, labels.address_required),
    phone: z.string().nullable().or(z.literal("")).superRefine((val, ctx) => {
      if (val && val.trim() !== "" && !validatePhoneNumber(val.trim())) {
        ctx.addIssue({
          code: "custom",
          message: labels.invalid_phone,
        });
      }
    }),
    email: z.string().nullable().or(z.literal("")).superRefine((val, ctx) => {
      if (val && val.trim() !== "" && !validateEmail(val.trim())) {
        ctx.addIssue({
          code: "custom",
          message: labels.invalid_email,
        });
      }
    }),
    avatar: z.string().nullable().or(z.literal("")),
    jobPositionId: z.number().min(1, labels.job_position_required),
    hireDate: z.string().min(1, labels.hire_date_required)
      .superRefine((val, ctx) => zodDateValidation(val, ctx)),
  }).superRefine((data, ctx) => {
    const { dni, dniTypeId } = data as { dni?: string; dniTypeId: number };
    
    if (dni && dni.trim() !== "") {
      const dniError = validateDniFormat(dni, dniTypeId, labels);
      if (dniError) {
        ctx.addIssue({
          code: "custom",
          message: dniError,
          path: ["dni"],
        });
      }
    }
  })
}

export type StaffFormValues = z.infer<ReturnType<typeof createStaffSchema>>;
