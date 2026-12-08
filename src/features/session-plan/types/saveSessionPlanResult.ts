export interface SaveSessionPlanResult {
    sessionId: number;
    planId: number;
}

export interface SavedSessionPlan extends SaveSessionPlanResult {
    customerId: number;
}
