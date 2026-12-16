import { useCallback, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { TreatmentPlanItem, TreatmentPlan, SessionPlanInfo } from "@/services/treatment-plan/treatmentPlan.type";
import type { Customer } from "@/services/customer/customer.type";
import { sessionPlanSchema, type SessionPlanFormValues } from "@/features/session-plan/schemas/session-plan.schema";
import { createDefaultSessionPlanValues } from "../types/sessionPlan.types";
import { buildUpdatedPlan, toSessionPlan } from "../utils/sessionPlanHelpers";

export const useSessionPlan = (customer: Customer) => {
    const [isOpen, setIsOpen] = useState(false);
    const modal = {
        isOpen,
        open: () => setIsOpen(true),
        close: () => setIsOpen(false),
    };

    const form = useForm<SessionPlanFormValues>({
        resolver: zodResolver(sessionPlanSchema),
        defaultValues: createDefaultSessionPlanValues(customer)
    });

    const { control, getValues } = form;

    const { fields, append, remove, update } = useFieldArray({
        control,
        name: "items",
    });

    const { append: appendPlan, remove: removePlan } = useFieldArray({
        control,
        name: "plans",
    });

    const [selectedPlanIndex, setSelectedPlanIndex] = useState<number | undefined>()
    const [selectedPlan, setSelectedPlan] = useState<SessionPlanInfo | undefined>()

    const selectPlan = useCallback((index: number, plan: SessionPlanInfo) => {
        setSelectedPlanIndex(index);
        setSelectedPlan(plan);
    }, []);

    const removeCommittedPlan = useCallback((index: number) => {
        const plans = getValues("plans");
        removePlan(index);

        if (selectedPlanIndex === undefined) return;

        if (selectedPlanIndex === index) {
            const remaining = plans.filter((_, position) => position !== index);
            const lastIndex = remaining.length - 1;
            if (lastIndex >= 0) {
                selectPlan(lastIndex, toSessionPlan(remaining[lastIndex], getValues("session.id")));
            } else {
                setSelectedPlanIndex(undefined);
                setSelectedPlan(undefined);
            }
            return;
        }

        if (selectedPlanIndex > index) setSelectedPlanIndex(selectedPlanIndex - 1);
    }, [getValues, removePlan, selectPlan, selectedPlanIndex]);

    const addTreatmentPlan = useCallback((plan: TreatmentPlan, itemsToAppend: TreatmentPlanItem[]) => {
        const currentValues = getValues();
        const p = buildUpdatedPlan(itemsToAppend, currentValues.session, plan)
        appendPlan(p);
        if (selectedPlan === undefined)
            selectPlan(currentValues.plans.length, p);
    }, [appendPlan, getValues, selectPlan]);

    return {
        form,
        fields,
        append,
        remove,
        update,
        modal,
        selectedPlan,
        selectedPlanIndex,
        addTreatmentPlan,
        selectPlan,
        removeCommittedPlan
    };
};