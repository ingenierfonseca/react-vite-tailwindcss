import { ArrowRight, CircleCheck, X } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { useNavigate } from "react-router";
import { Card } from "@/shared/components/ui/card";
import type { SessionPlanFormValues } from "../../schemas/session-plan.schema";
import ContractPrintButton from "../../contract/ContractPrintButton";
import type { SaveClinicalSessionResponse } from "@/services/clinical-session/clinicalSession.type";

const SECONDARY_BUTTON = "flex items-center gap-2 rounded-lg border-borderpx-4 py-2 text-sm font-medium text-ink hover:bg-surface-muted";
const PRIMARY_BUTTON = "flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 disabled:opacity-50";

interface SavedPlanStepProps {
    saved: SaveClinicalSessionResponse | null;
    onClose: () => void;
}

export default function SavedPlanStep({ saved, onClose }: SavedPlanStepProps) {
    const navigate = useNavigate();
    const { watch } = useFormContext<SessionPlanFormValues>();
    const planName = (watch("plans") ?? []).map((plan) => plan.name).filter(Boolean).join(" | ");

    return (
        <div className="w-full shrink-0 basis-full">
            <Card className="p-8 flex flex-col items-center gap-4 text-center">
                <div className="rounded-full bg-green-400/10 p-4 text-green-600">
                    <CircleCheck className="size-12" />
                </div>
                <p className="text-2xl font-medium ">Plan guardado correctamente</p>
                <p className="text-lg text-ink-muted">
                    El plan de tratamiento {planName ? `"${planName}" ` : ""}se registró para el paciente.
                </p>
                {saved && (
                    <p className="text-sm text-ink-muted">
                        {saved.plans.length === 1 ? "Plan" : "Planes"} Nº {saved.plans.filter(x => x.id).map(x => x.id).join(", ")} · Consulta Nº {saved.session.id}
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
                        disabled={!saved || saved.plans.length === 0}
                        onClick={() => saved && saved.plans.length > 0 && navigate(`/patients/${saved.session.customerId}/treatment-plan/${saved.plans[0].id}`)}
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
