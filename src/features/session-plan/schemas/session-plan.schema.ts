import { z } from "zod";

const surfaceSchema = z.object({
  center: z.string().nullable(),
  top: z.string().nullable(),
  bottom: z.string().nullable(),
  right: z.string().nullable(),
  left: z.string().nullable(),
});

const planValuesSchema = z.object({
  id: z.number(),
  name: z.string(),
  status: z.string(),
  startDate: z.string(),
  endDate: z.string().optional(),
  originalCurrencyId: z.number(),
  originalCurrencySymbol: z.string(),
  basePrice: z.number(),
  targetCurrencyId: z.number(),
  convertedTotal: z.number(),
  estimatedDurationMonths: z.number(),
  treatmentPlanTemplateId: z.number(),
  comments: z.string(),
  items: z.array(z.any())
});

export const sessionPlanSchema = z.object({
  session: z.object({
    id: z.number(),
    customerId: z.number().min(1, "Cliente requerido"),
    doctorId: z.number().min(1, "Médico requerido"),
    consultationSpecialtyId: z.number().min(1, "Especialidad requerida"),
    consultationTypeId: z.number().min(1, "Tipo de consulta requerido"),
    consultationId: z.number().optional(),
    date: z.string(),
    reasonForVisit: z.string().min(1, "Motivo de consulta requerido"),
    clinicalNotes: z.string(),
  }),

  /** Planes ya agregados. Cada uno genera un SessionPlanMaster al guardar. */
  plans: z.array(planValuesSchema).min(1, "Tiene que agregar un plan de tratamiento para continuar"),

  financing: z.object({
    status: z.string(),
    startDate: z.string(),
    endDate: 
      z.string()
      .min(1, "La fecha de finalización es obligatoria")
      .refine((date) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const normalizedDate = new Date(date);
        normalizedDate.setHours(0, 0, 0, 0);

        return normalizedDate >= today;
      }, "La fecha debe ser mayor o igual al día actual"),
    currencyId: z.number().min(1, "Tiene que seleccionar una moneda de pago para continuar"),
    totalEstimatedPrice: z.number(),
    comments: z.string(),
    paymentTermId: z.number().min(1, "Tiene que seleccionar un término de pago para continuar"),
    isFinanced: z.boolean(),
    downPayment: z.number(),
  }).refine(
    (data) => {
      if (data.isFinanced && data.downPayment <= 0) {
        return false;
      }
      return true;
    },
    {
      message: "Tiene que ingresar un monto para el pago inicial",
      path: ["downPayment"],
    }
  ),

  odontogram: z.array(z.object({
    toothId: z.number(),
    surfaces: surfaceSchema,
  })),

  diseases: z.array(z.object({
    id: z.string(),
    name: z.string(),
  })),

  items: z.array(z.any()),
  plansIds: z.array(z.number()),
  currency: z.object({
    id: z.number(),
    symbol: z.string(),
    name: z.string(),
  }).optional(),
  paymentTerm: z.object({
    id: z.number(),
    name: z.string(),
  }).optional(),
});

export type SessionPlanFormValues = z.infer<typeof sessionPlanSchema>;
export type PlanValues = SessionPlanFormValues["plans"][number];

export type SurfaceKey = 'center' | 'top' | 'bottom' | 'right' | 'left';
export type ToothSurfaces = Record<SurfaceKey, string | null>;
export type OdontogramEntry = { toothId: number; surfaces: ToothSurfaces };
export type DiseaseEntry = { id: string; name: string };
