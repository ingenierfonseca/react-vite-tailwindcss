import type { SessionPlanFormValues } from "@/features/session-plan/schemas/session-plan.schema";
import { useFormContext } from "react-hook-form";
import { formatNumber } from "@/shared/utils/number.util";
import { Plus, Trash2 } from "lucide-react";
import type { SessionPlanInfo } from "@/services/treatment-plan/treatmentPlan.type";
import { toSessionPlan } from "../../utils/sessionPlanHelpers";

interface EditTreatmentPlanProps {
    selectedPlan: SessionPlanInfo | undefined,
    selectedPlanIndex: number | undefined,
    setIsOpenModal: (value: boolean) => void
    onSelectPlan: (index: number, plan: SessionPlanInfo) => void
    onRemovePlan: (index: number) => void
}
export default function EditTreatmentPlan({
    selectedPlan,
    selectedPlanIndex,
    setIsOpenModal,
    onSelectPlan,
    onRemovePlan
}: EditTreatmentPlanProps) {

    const {
        watch,
    } = useFormContext<SessionPlanFormValues>();

    const plans = watch("plans")??[];
    const currency = watch("currency");
    const session = watch("session");

    return (
        <div className="p-4 flex flex-col space-y-3">
            <div>
                <p className="text-2xl font-medium  mt-3">Plan de tratamiento propuesto</p>
                <p className="text-ink-muted mb-3">Selecciona el tipo de tratamiento y configura los detalles</p>
                {/*<p className="text-lg mb-3  wrap-break-word">{plan?.name}</p>*/}
            </div>

            <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                    <p className="text-sm font-bold">Planes agregados ({plans.length})</p>
                    <button
                        type="button"
                        onClick={() => setIsOpenModal(true)}
                        className="flex items-center gap-1 rounded-lg border border-primary px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/10"
                    >
                        <Plus className="size-3.5" /> Agregar otro plan
                    </button>
                </div>
                {plans.length === 0 && (
                    <p className="text-xs text-ink-muted">Aún no hay planes agregados. El plan actual se guardará al confirmar.</p>
                )}
                <div className="flex gap-3">
                    <div className="flex flex-col gap-2">
                        {plans.map((committed, index) => (
                            <div key={index} onClick={()=> onSelectPlan(index, toSessionPlan(committed, session.id))} className={`flex flex-col gap-2 rounded-lg border-2
                                ${selectedPlan !== undefined && selectedPlan.id == committed.id ? 'border-primary' : 'border-border'}
                                p-2 text-sm cursor-pointer`}>
                                <div className="flex gap-3 justify-between">
                                    <span className="min-w-0 truncate text-ink font-semibold">{committed.name}</span>
                                    <button type="button" aria-label={`Quitar plan ${index + 1}`} onClick={() => onRemovePlan(index)} className="text-red-500 hover:text-red-600 cursor-pointer">
                                            <Trash2 className="size-3.5" />
                                    </button>
                                </div>
                                <span className="text-xs">{committed.originalCurrencySymbol}{formatNumber(committed.basePrice)}</span>
                                <div className="flex shrink-0 items-center gap-3 text-xs text-ink-muted border-t border-border pt-2">
                                    <span>{committed.items.length} ítems · {committed.estimatedDurationMonths}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    {plans.length > 0 && <div className="flex-1 p-3 rounded-lg border border-border">
                        {selectedPlan !== undefined && 
                            plans
                                .find((plan) => plan.id === selectedPlan.id)
                                ?.items.map((item) => (
                            <div key={item.id} className="text-sm text-ink-muted">{`${item.order} ${item.name}`}</div>
                        ))}
                    </div>}
                </div>
            </div>
        </div>
    )
}