import { Card } from "@/shared/components/ui/card";
import EditTreatmentPlan from "./EditTreatmentPlan";
import type { SessionPlanInfo } from "@/services/treatment-plan/treatmentPlan.type";

interface TreatmentPlanStepProps {
    modal: {
        isOpen: boolean;
        open: () => void;
        close: () => void;
    },
    selectedPlan: SessionPlanInfo | undefined,
    selectedPlanIndex: number | undefined,
    onSelectPlan: (index: number, plan: SessionPlanInfo) => void,
    onRemovePlan: (index: number) => void,
}
export default function TreatmentPlanStep({ modal, selectedPlan, selectedPlanIndex, onSelectPlan, onRemovePlan }: TreatmentPlanStepProps) {
    return (
        <div className="w-full min-w-full shrink-0 basis-full p-1">
            <Card className="w-full">
                <EditTreatmentPlan
                    selectedPlan={selectedPlan}
                    selectedPlanIndex={selectedPlanIndex}
                    onSelectPlan={onSelectPlan}
                    setIsOpenModal={modal.open}
                    onRemovePlan={onRemovePlan}
                />
            </Card>
        </div>
    )
}