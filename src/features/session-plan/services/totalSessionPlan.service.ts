import type { RequestSessionPlanMaster } from "@/services/treatment-plan/treatmentPlan.type";
import type { SessionPlanFormValues } from "../schemas/session-plan.schema";
import { ClinicalSessionService } from "@/services/clinical-session/clinicalSession.service";
import { SessionPlanService } from "@/services/session-plan/sessionPlan.service";
import type { SaveSessionPlanResult } from "../types/saveSessionPlanResult";
import type { ClinicalSession } from "@/services/clinical-session/clinicalSession.type";
import { buildPlanEntries } from "../utils/sessionPlanHelpers";

export const TotalSessionPlanService =  {
    async saveCompletePlan(values: SessionPlanFormValues): Promise<SaveSessionPlanResult> {
        let sessionId = values.session.id;

        const session = mapToClinicalSession(values.session)
        if (!sessionId) {
            const sessionResult = await ClinicalSessionService.post_(session);
            sessionId = sessionResult.value.id;
        } else {
            await ClinicalSessionService.put(sessionId, session);
        }

        const planIds: number[] = [];
        const toCreate: RequestSessionPlanMaster[] = [];

        for (const { id, request } of buildPlanEntries(values, sessionId)) {
            if (id) {
                await SessionPlanService.put(id, request);
                planIds.push(id);
            } else {
                toCreate.push(request);
            }
        }

        if (toCreate.length > 0) {
            const batchResult = await SessionPlanService.postBatch(toCreate);
            planIds.push(...batchResult.value.map((plan) => plan.id));
        }

        return { sessionId, planIds };
    }
}

const DEFAULT_SESSION_STATUS_ID = 1;

function mapToClinicalSession(
  session: SessionPlanFormValues["session"],
  options?: { id?: number; statusId?: number }
): ClinicalSession {
  return {
    id: options?.id ?? session.id,
    customerId: session.customerId,
    doctorId: session.doctorId,
    date: session.date,
    reasonForVisit: session.reasonForVisit,
    clinicalNotes: session.clinicalNotes,
    consultationSpecialtyId: session.consultationSpecialtyId,
    consultationTypeId: session.consultationTypeId,
    statusId: options?.statusId ?? DEFAULT_SESSION_STATUS_ID,
  };
}