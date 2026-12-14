import type { SessionPlanFormValues } from "@/features/session-plan/schemas/session-plan.schema";
import { formatNumber } from "@/shared/utils/number.util";
import { TextField } from "@mui/material";
import dayjs from "dayjs";
import { Check } from "lucide-react";
import { useFormContext } from "react-hook-form";
import ContractPrintButton from "../../contract/ContractPrintButton";
import { collectPlans } from "../../utils/sessionPlanHelpers";

interface ResumeTreatmentPlanProps {
}
export default function ResumeTreatmentPlan({ }: ResumeTreatmentPlanProps) {
    const {
        watch
    } = useFormContext<SessionPlanFormValues>();

    const values = watch();
    const plans = collectPlans(values) ?? [];
    const financing = values.financing;
    const currency = values.currency;
    const paymentTerm = values.paymentTerm;

    const durationInMonths = (startDate: string, endDate?: string) =>
        startDate && endDate
            ? Math.round(dayjs(endDate).diff(dayjs(startDate), "month", true))
            : 0;

    return (
        <div className="p-4 flex flex-col">
            <div className="flex items-center justify-between gap-4">
                <p className="text-2xl font-medium ">Resumen del plan</p>
                <ContractPrintButton />
            </div>

            {plans.map((plan, index) => {
                const months = durationInMonths(plan.startDate, plan.endDate);

                return (
                    <div key={`${plan.id}-${index}`} className="flex flex-col gap-1 border-b border-border pb-3 mb-3">
                        <div className="flex gap-4">
                            <p className="flex-1 font-medium text-lg ">Plan {index + 1}</p>
                            <p className="flex-2 text-lg text-ink-muted">{plan.name || "Sin nombre"}</p>
                        </div>
                        <div className="flex gap-4">
                            <p className="flex-1 font-medium ">Duración estimada</p>
                            <p className="flex-2 text-ink-muted">{months} {months === 1 ? "mes" : "meses"}</p>
                        </div>
                        <div className="flex gap-4">
                            <p className="flex-1 font-medium ">Precio estimado</p>
                            <p className="flex-2 text-ink-muted">{currency?.symbol}{formatNumber(plan.totalEstimatedPrice)}</p>
                        </div>
                        <div className="flex gap-4">
                            <p className="flex-1 font-medium ">Tratamientos</p>
                            <div className="flex-2 flex flex-col gap-1">
                                {plan.items.map((item) => (
                                    <div key={item.id} className="flex gap-2 items-center text-ink-muted">
                                        <div className="w-fit rounded-full bg-green-400/10 text-green-600 p-1">
                                            <Check size={16} />
                                        </div>
                                        {`${item.name}`}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            })}

            <div className="flex gap-4">
                <p className="flex-1 font-medium text-lg ">Total estimado</p>
                <p className="flex-2 text-lg text-ink-muted">{currency?.symbol}{formatNumber(financing.totalEstimatedPrice)}</p>
            </div>
            <div className="flex gap-4">
                <p className="flex-1 font-medium text-lg ">Moneda</p>
                <p className="flex-2 text-lg text-ink-muted">{currency?.name}</p>
            </div>
            <div className="flex gap-4">
                <p className="flex-1 font-medium text-lg ">Requiere pago inicial</p>
                <p className="flex-2 text-lg text-ink-muted">{financing?.isFinanced ? "Sí" : "No"}</p>
            </div>
            {financing?.isFinanced && (
                <div className="flex gap-4">
                    <p className="flex-1 font-medium text-lg ">Monto del pago inicial</p>
                    <p className="flex-2 text-lg text-ink-muted">{currency?.symbol}{formatNumber(financing?.downPayment)}</p>
                </div>
            )}
            <div className="flex gap-4">
                <p className="flex-1 font-medium text-lg ">Termino de pago</p>
                <p className="flex-2 text-lg text-ink-muted">{paymentTerm?.name}</p>
            </div>

            <div className="flex flex-col mt-6 mb-3">
                <p className="text-lg text-ink font-medium ">Notas de los planes</p>
                <p className="text-md text-ink-muted mb-3">Observaciones adicionales sobre los planes de tratamiento</p>
                <TextField
                    id="outlined-multiline-flexible"
                    label="Notas del plan"
                    multiline
                    rows={4}
                    value={financing.comments ?? ""}
                    disabled={true}
                />
                {/*plans.map((plan, index) => (
                    <TextField
                        key={`notes-${plan.id}-${index}`}
                        className="mb-2"
                        label={`Notas del plan ${index + 1}`}
                        multiline
                        rows={2}
                        value={plan.comments}
                        disabled={true}
                    />
                ))*/}
            </div>
        </div>
    )
}
