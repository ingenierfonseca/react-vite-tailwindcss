import { ArrowRight, CircleCheck, X } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { useNavigate } from "react-router";
import { Card } from "@/shared/components/ui/card";
import type { SessionPlanFormValues } from "../../schemas/session-plan.schema";
import type { SavedSessionPlan } from "../../types/saveSessionPlanResult";
import ContractPrintButton from "../../contract/ContractPrintButton";

const SECONDARY_BUTTON = "flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800";
const PRIMARY_BUTTON = "flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 disabled:opacity-50";

interface SavedPlanStepProps {
    saved: SavedSessionPlan | null;
    onClose: () => void;
}

export default function SavedPlanStep({ saved, onClose }: SavedPlanStepProps) {
    const navigate = useNavigate();
    const { watch } = useFormContext<SessionPlanFormValues>();
    const planName = watch("plan.name");

    return (
        <div className="w-full shrink-0 basis-full">
            <Card className="p-8 flex flex-col items-center gap-4 text-center">
                <div className="rounded-full bg-green-400/10 p-4 text-green-600">
                    <CircleCheck className="size-12" />
                </div>
                <p className="text-2xl font-medium dark:text-slate-200">Plan guardado correctamente</p>
                <p className="text-lg dark:text-slate-400">
                    El plan de tratamiento {planName ? `"${planName}" ` : ""}se registró para el paciente.
                </p>
                {saved && (
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Plan Nº {saved.planId} · Consulta Nº {saved.sessionId}
                    </p>
                )}

                <div className="mt-4 flex flex-wrap justify-center gap-3">
                    <ContractPrintButton className={SECONDARY_BUTTON} />
                    <button type="button" onClick={onClose} className={SECONDARY_BUTTON}>
                        <X className="size-4" />
                        Cerrar
                    </button>
                    <button
                        type="button"
                        disabled={!saved}
                        onClick={() => saved && navigate(`/patients/${saved.customerId}/treatment-plan/${saved.planId}`)}
                        className={PRIMARY_BUTTON}
                    >
                        Ir al plan de tratamiento
                        <ArrowRight className="size-4" />
                    </button>
                </div>
            </Card>
        </div>
    );
}
