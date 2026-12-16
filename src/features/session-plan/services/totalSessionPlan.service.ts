import type { SessionPlanFormValues } from "../schemas/session-plan.schema";
import { ClinicalSessionService } from "@/services/clinical-session/clinicalSession.service";
import type { SaveClinicalSessionResponse } from "@/services/clinical-session/clinicalSession.type";
import { mapToClinicalSessionRequest } from "../utils/sessionPlanHelpers";

export const TotalSessionPlanService = {
    async saveCompletePlan(values: SessionPlanFormValues): Promise<SaveClinicalSessionResponse> {
        const request = mapToClinicalSessionRequest(values.session, values.financing, values.plans)

        const sessionResult = await ClinicalSessionService.post(request);
        return sessionResult
    }
}