import ProgressComponent from "@/shared/components/commons/ProgressComponent"
import { Card, CardContent } from "@/shared/components/ui/card"
import { Progress } from "@/shared/components/ui/progress"
import type { SessionPlan } from "@/services/treatment-plan/treatmentPlan.type"

interface ProgressInfo {
    percentage: number
    currentPlan: { templateItem: { name: string } } | null
    currentId: number
    nextPlan: { templateItem: { name: string } } | null
    estimatedMonths: number
    transcurredMonths: number
}

interface TreatmentProgressCardProps {
    progress: ProgressInfo
    treatment: SessionPlan
}

export default function TreatmentProgressCard({ progress, treatment }: TreatmentProgressCardProps) {
    return (
        <Card className="flex-[1_1_450px] min-w-0">
            <CardContent className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-medium ">Progreso del tratamiento</h2>
                </div>
                <div className="flex gap-3 md:gap-10">
                    <ProgressComponent size={150} sizeText={30} value={progress.percentage} label="Completado" />
                    <div className="w-full flex flex-col gap-3">
                        <div className="flex">
                            <div className="flex-1">
                                <p className="text-ink-muted">Tiempo transcurrido</p>
                                <p className="text-md font-medium text-ink md:text-lg ">
                                    {progress.transcurredMonths} {progress.transcurredMonths === 1 ? "mes" : "meses"}
                                </p>
                            </div>
                            <div className="flex-1">
                                <p className="text-ink-muted">Tiempo estimado</p>
                                <p className="text-md md:text-lg font-medium text-ink ">
                                    {progress.estimatedMonths} {progress.estimatedMonths === 1 ? "mes" : "meses"}
                                </p>
                            </div>
                        </div>
                        <div>
                            <p className="text-ink-muted">Siguiente objetivo</p>
                            <p className="text-md font-medium text-ink ">
                                {progress.nextPlan?.templateItem.name || "Ninguno"}
                            </p>
                        </div>
                        <div className="flex flex-col">
                            <p className="text-md font-medium text-ink ">
                                {progress.currentPlan?.templateItem.name || "Ninguno"}
                            </p>
                            <Progress value={progress.percentage} />
                            <p className="ml-auto text-ink-muted">
                                {progress.currentId} de {treatment.items.length} etapas completadas
                            </p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
