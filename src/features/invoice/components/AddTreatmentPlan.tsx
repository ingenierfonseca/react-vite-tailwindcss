import { Plus } from "lucide-react"

interface AddTreatmentPlanProps {
    onClick: () => void,
    disabled: boolean
}

export default function AddTreatmentPlan({onClick, disabled}:AddTreatmentPlanProps) {
    return (
        <button className="flex flex-col gap-3 bg-surface-muted my-4 p-6 border w-fit rounded-md border-border cursor-pointer"
            onClick={onClick}
            disabled={disabled}>
            <div className="flex gap-3">
                <div
                    className={`rounded-2xl p-1 disabled:opacity-50 bg-primary text-primary-foreground dark:hover:bg-surface`}>
                    <Plus size={16} />
                </div>
                <span className="font-semibold text-ink">Agregar Plan de Tratamiento</span>
            </div>
            <span className="text-xs text-ink-muted">Añade tratamientos para comenzar</span>
        </button>
    )
}