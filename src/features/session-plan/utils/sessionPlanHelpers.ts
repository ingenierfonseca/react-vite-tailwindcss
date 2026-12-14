import type { RequestSessionPlanMaster, SessionPlan, SessionPlanInfo, TreatmentPlan } from "@/services/treatment-plan/treatmentPlan.type";
import type { PlanValues, SessionPlanFormValues } from "../schemas/session-plan.schema";
import dayjs from "dayjs";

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
        sessionId: session.id,
        name: plan.title,
        currencyId: plan.currencyId,
        toCurrenciId: plan.currencyId,
        currencySymbol: plan.currency.symbol,
        basePrice: plan.basePrice,
        totalEstimatedPrice: plan.basePrice,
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
export const toSessionPlan = (plan: PlanValues, sessionId: number): SessionPlan => ({
    id: plan.id,
    sessionId,
    name: plan.name,
    status: plan.status,
    startDate: plan.startDate,
    endDate: plan.endDate ?? "",
    currencyId: plan.currencyId,
    totalEstimatedPrice: plan.totalEstimatedPrice,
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

/** Todos los planes: los ya agregados más el activo si tiene ítems. */
export const collectPlans = (values: SessionPlanFormValues): PlanValues[] => {
    /*const active = activePlanValues(values);
    return active.items.length > 0 ? [...values.plans, active] : values.plans;*/
    return values.plans;
};

/** Un RequestSessionPlanMaster por plan, conservando su id. El financiamiento es único por consulta. */
export const buildPlanEntries = (
    values: SessionPlanFormValues,
    sessionId: number,
): { id: number; request: RequestSessionPlanMaster }[] =>
    collectPlans(values).map((plan) => ({
        id: plan.id,
        request: {
            sessionId,
            name: plan.name,
            status: plan.status,
            currencyId: plan.currencyId,
            paymentTermId: values.financing.paymentTermId,
            isFinanced: values.financing.isFinanced,
            downPayment: values.financing.downPayment,
            comments: plan.comments,
            plansIds: [],
        },
    }));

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