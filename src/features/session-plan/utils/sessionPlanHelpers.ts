import type { ExchangeRatesMap, PlanCurrencyInput, RequestSessionPlanMaster, SessionPlanInfo, TreatmentPlan } from "@/services/treatment-plan/treatmentPlan.type";
import type { PlanValues, SessionPlanFormValues } from "../schemas/session-plan.schema";
import dayjs from "dayjs";
import type { SaveClinicalSessionRequest, SessionPlanMasterRequest } from "@/services/clinical-session/clinicalSession.type";

export const SAVE_STEP = 4;
export const CONFIRMATION_STEP = 5;
export const TOTAL_STEPS = CONFIRMATION_STEP;

export const buildUpdatedPlan = (
    items: SessionPlanFormValues["items"],
    session: SessionPlanFormValues["session"],
    plan: TreatmentPlan
): SessionPlanInfo => {
    let currentPlan: SessionPlanInfo = {
        id: plan.id,
        treatmentPlanTemplateId: plan.id,
        sessionId: session.id,
        name: plan.title,
        originalCurrencyId: plan.currencyId,
        targetCurrencyId: plan.currencyId,
        originalCurrencySymbol: plan.currency.symbol,
        basePrice: plan.basePrice,
        convertedTotal: plan.basePrice,
        estimatedDurationMonths: plan.estimatedDurationMonths,
        items: items,
        status: "Pendiente",
        startDate: dayjs().format("YYYY-MM-DD"),
        endDate: "",
        comments: "",
    };
    return currentPlan;
};

/** Convierte un plan del formulario al modelo SessionPlan que usa el panel de detalle. */
export const toSessionPlan = (plan: PlanValues, sessionId: number): SessionPlanInfo => ({
    id: plan.id,
    treatmentPlanTemplateId: plan.id,
    sessionId,
    name: plan.name,
    status: plan.status,
    startDate: plan.startDate,
    endDate: plan.endDate ?? "",
    originalCurrencyId: plan.originalCurrencyId,
    originalCurrencySymbol: plan.originalCurrencySymbol,
    basePrice: plan.basePrice,
    targetCurrencyId: plan.targetCurrencyId,
    convertedTotal: plan.convertedTotal,
    estimatedDurationMonths: plan.estimatedDurationMonths,
    comments: plan.comments,
    items: plan.items.map((item) => ({
        id: item.id,
        sessionPlanMasterId: 0,
        treatmentPlanTemplateItemId: item.teplateId,
        status: item.status,
        templateItem: item,
    })),
});

export function mapToClinicalSessionRequest(
    session: SessionPlanFormValues["session"],
    financing: SessionPlanFormValues["financing"],
    plans: SessionPlanFormValues["plans"]
): SaveClinicalSessionRequest {
    const convertedPlan : SessionPlanMasterRequest[] = []
    plans.forEach(element => {
        convertedPlan.push({
            treatmentPlanTemplateId: element.treatmentPlanTemplateId,
            comments: element.comments
        })
    });
    return {
        session: {
            customerId: session.customerId,
            doctorId: session.doctorId,
            date: session.date,
            reasonForVisit: session.reasonForVisit,
            clinicalNotes: session.clinicalNotes,
            consultationSpecialtyId: session.consultationSpecialtyId,
            consultationTypeId: session.consultationTypeId
        },
        financial: {
            currencyId: financing.currencyId,
            paymentTermId: financing.paymentTermId,
            isFinanced: financing.isFinanced,
            downPayment: financing.downPayment,
            startDate: financing.startDate,
            endDate: financing.endDate,
            comments: financing.comments
        },
        plans: convertedPlan
    };
}

/** Todos los planes: los ya agregados más el activo si tiene ítems. */
export const collectPlans = (values: SessionPlanFormValues): PlanValues[] => {
    /*const active = activePlanValues(values);
    return active.items.length > 0 ? [...values.plans, active] : values.plans;*/
    return values.plans;
};

/** Un RequestSessionPlanMaster por plan, conservando su id. El financiamiento es único por consulta. */
/*export const buildPlanEntries = (
    values: SessionPlanFormValues,
    sessionId: number,
): { id: number; request: RequestSessionPlanMaster }[] =>
    collectPlans(values).map((plan) => ({
        id: plan.id,
        request: {
            sessionId,
            name: plan.name,
            status: plan.status,
            currencyId: values.financing.currencyId,
            paymentTermId: values.financing.paymentTermId,
            isFinanced: values.financing.isFinanced,
            downPayment: values.financing.downPayment,
            comments: plan.comments,
            plansIds: [],
        },
    }));*/

export const STEPS = {
    1: {
        fields: [
            "session.date",
            "session.consultationSpecialtyId",
            "session.doctorId",
            "session.consultationTypeId",
            "session.reasonForVisit",
            "session.clinicalNotes",
        ]
    },
    //2: { fields: [] },
    2: {
        fields: [
            "plans"
        ]
    },
    3: {
        fields: [
            "financing.startDate",
            "financing.endDate",
            "financing.currencyId",
            "financing.paymentTermId",
            "financing.downPayment"
        ]
    }
} as const;

export function calculatePlanEstimatedPrice(
    plan: PlanCurrencyInput,
    targetCurrencyId: number | undefined,
    exchangeRates: ExchangeRatesMap
): number {
    const sourceCurrencyId = plan.originalCurrencyId;
    const baseAmount = Number(plan.basePrice) || Number(plan.convertedTotal) || 0;

    if (sourceCurrencyId === targetCurrencyId) {
        return baseAmount;
    }

    const rate = exchangeRates[sourceCurrencyId];
    /*if (!rate) {
        return Number((Number(plan.convertedTotal) || 0).toFixed(2));
    }*/

    return baseAmount * rate;
}

export function updatePlansConvertedPrices<T extends PlanCurrencyInput>(
    plans: T[] = [],
    targetCurrencyId: number | undefined,
    exchangeRates: ExchangeRatesMap
): T[] {
    return plans.map((plan) => ({
        ...plan,
        convertedTotal: calculatePlanEstimatedPrice(
            plan,
            targetCurrencyId,
            exchangeRates
        ),
    }));
}

export function sumPlansEstimatedPrice(
  plans: Array<{ convertedTotal: number }> = []
): number {
  const rawTotal = plans.reduce(
    (acc, plan) => acc + plan.convertedTotal,
    0
  );

  return rawTotal;
}