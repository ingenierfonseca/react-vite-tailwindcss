import { useState } from "react";
import type { Customer } from "@/services/customer/customer.type";
import { useSessionPlanStepper } from "./useSessionPlanStepper";
import { useSessionPlanSubmit } from "./useSessionPlanSubmit";
import { useSessionPlan } from "./useSessionPlan";
import { CONFIRMATION_STEP } from "../utils/sessionPlanHelpers";
import type { SaveClinicalSessionResponse } from "@/services/clinical-session/clinicalSession.type";

export const useSessionPlanForm = (customer: Customer) => {
    const form = useSessionPlan(customer);
    const stepper = useSessionPlanStepper(form!.form);
    const [savedPlan, setSavedPlan] = useState<SaveClinicalSessionResponse | null>(null);

    const submit = useSessionPlanSubmit(form!.form, (plan) => {
        setSavedPlan(plan);
        stepper.goTo(CONFIRMATION_STEP);
    });

    return {
        form,
        loading: submit.loading,
        ...stepper,
        savedPlan,
        onSubmit: submit.onSubmit
    };
};
