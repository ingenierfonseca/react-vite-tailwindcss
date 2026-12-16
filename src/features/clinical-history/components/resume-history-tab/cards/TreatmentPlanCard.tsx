import LabelBadge from "@/shared/components/commons/LabelBadge"
import { Card, CardContent } from "@/shared/components/ui/card"
import { Check } from "lucide-react"
import type { SessionPlan } from "@/services/treatment-plan/treatmentPlan.type"

interface StatusStyle {
    text: string
    bg: string
    badgeText: string
}

const STATUS_STYLES: Record<string, StatusStyle> = {
    Completado: {
        text: "text-green-600",
        bg: "bg-green-400/10",
        badgeText: "text-green-600",
    },
    EnProceso: {
        text: "text-primary dark:text-primary-foreground",
        bg: "bg-primary/10 dark:bg-primary-dark",
        badgeText: "text-primary dark:text-primary-foreground",
    },
    Pendiente: {
        text: "text-ink-muted",
        bg: "bg-surface-muted",
        badgeText: "text-ink-muted",
    },
}

const DEFAULT_STYLE: StatusStyle = {
    text: "text-ink-muted",
    bg: "bg-slate-400/10",
    badgeText: "text-ink-muted",
}

interface TreatmentPlanCardProps {
    treatments: SessionPlan[]
}

export default function TreatmentPlanCard({ treatments }: TreatmentPlanCardProps) {
    const items = treatments.flatMap(treatment => treatment.items)
    /*const itemsToShow = 4;

    const pendingIndex = items.findIndex(
        item => item.status.toLowerCase() === "pendiente"
    );

    const startIndex = pendingIndex !== -1
    ? Math.max(0, Math.min(pendingIndex, items.length - itemsToShow))
    : Math.max(0, items.length - itemsToShow);

    const visibleItems = items.slice(
        startIndex,
        startIndex + itemsToShow
    );*/

    return (
        <Card>
            <CardContent className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-medium ">Plan de tratamiento</h2>
                </div>
                <div className="flex flex-col gap-2">
                    {items.map((plan, index) => {
                        const style = STATUS_STYLES[plan.status == "En Proceso" ? "EnProceso" : plan.status] || DEFAULT_STYLE
                        const isComplete = plan.status === "Completado"

                        return (
                            <div key={plan.id ?? index} className="flex justify-between items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <div
                                        className={`h-5 w-5 flex items-center justify-center rounded-full ${style.bg} ${style.text}`}
                                    >
                                        {isComplete && <Check size={16} />}
                                        {!isComplete && (
                                            <p className="text-xs font-semibold">{index + 1}</p>
                                        )}
                                    </div>
                                    <p className={`text-xs text-ink font-semibold`}>
                                        {plan.templateItem.name}
                                    </p>
                                </div>

                                <LabelBadge
                                    label={plan.status}
                                    className={`text-xs ${style.badgeText} ${style.bg}`}
                                />
                            </div>
                        )
                    })}
                </div>
            </CardContent>
        </Card>
    )
}
