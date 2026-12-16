import type { SessionPlan } from "../treatment-plan/treatmentPlan.type"

export interface ClinicalSession {
    id: number
    customerId: number
    doctorId: number
    date: string
    reasonForVisit: string
    clinicalNotes: string
    consultationSpecialtyId: number;
    consultationTypeId: number;
    statusId: number;
    financial: SessionPlanFinancial
    plans: SessionPlan[]
}

export interface ClinicalSessionShortInfo {
    id: number;
    consultationNumber: string;
}

export interface ClinicalSessionImportDto {
    date: string;
    reasonForVisit: string;
    clinicalNotes?: string;
    doctorName?: string;
    specialtyName?: string;
    consultationTypeName?: string;
}

export interface ClinicalSessionRequest {
    customerId: number
    doctorId: number
    date: string
    reasonForVisit: string
    clinicalNotes: string
    consultationSpecialtyId: number;
    consultationTypeId: number;
}

export interface SessionPlanFinancialRequest {
    currencyId: number
    paymentTermId: number
    isFinanced: boolean
    downPayment: number
    startDate: string
    endDate: string
    comments?: string
}

export interface SessionPlanMasterRequest {
    treatmentPlanTemplateId: number
    comments: string
}

export interface SaveClinicalSessionRequest {
    session: ClinicalSessionRequest
    financial: SessionPlanFinancialRequest
    plans: SessionPlanMasterRequest[]
}

export interface SessionPlanFinancial {
    id: number
    sessionId: number
    customerId: number
    currencyId: number
    paymentTermId: number
    isFinanced: boolean
    downPayment: number
    totalAmount: number
    startDate: string
    endDate: string
    comments?: string
}

export interface SaveClinicalSessionResponse {
    session: ClinicalSession
    financial: SessionPlanFinancial
    plans: SessionPlan[]
}