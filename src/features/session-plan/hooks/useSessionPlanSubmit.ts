import { toast } from "react-toastify";
import type { SessionPlanFormValues } from "../schemas/session-plan.schema";
import type { UseFormReturn } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { TotalSessionPlanService } from "../services/totalSessionPlan.service";
import type { SavedSessionPlan } from "../types/saveSessionPlanResult";
import { getErrorMessage } from "@/shared/utils/error";

export const useSessionPlanSubmit = (
    form: UseFormReturn<SessionPlanFormValues>,
    onSaved: (plan: SavedSessionPlan) => void,
) => {
    const mutation = useMutation({
        mutationFn: async (values: SessionPlanFormValues) => {
            const result = TotalSessionPlanService.saveCompletePlan(values);
            return result;
        },

        onSuccess: (result, values) => {
            toast.success("Plan guardado");

            onSaved({ ...result, customerId: values.session.customerId });
        },

        onError: (error) => {
            toast.error(getErrorMessage(error));
        },
    });

    const onSubmit = form.handleSubmit(
        (values) => {
            console.log("[useSessionPlanSubmit] validación OK -> disparando mutate", values);
            mutation.mutate(values);
        },
        (errors) => {
            // MUY ÚTIL: si el formulario no pasa Zod, handleSubmit NO llama al primer callback
            console.warn("[useSessionPlanSubmit] validación FALLÓ (errores de form):", errors);
        }
    );

    return {
        loading: mutation.isPending,

        onSubmit/*: form.handleSubmit((values) =>
            mutation.mutate(values)
        ),*/
    };
};
