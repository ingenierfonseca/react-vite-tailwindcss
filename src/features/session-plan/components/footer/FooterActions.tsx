import ConfirmDialog from "@/shared/components/alert-modal/ConfirmDialog";
import { BackButtonApp, NextButtonApp, SaveButtonApp } from "@/shared/components/commons/AddButtonApp";
import { SAVE_STEP } from "../../utils/sessionPlanHelpers";

interface FooterActionsProps {
    step: number;
    loading: boolean;
    onBack: () => void;
    onNext: () => void;
    onSubmit: () => void;
}

export default function FooterActions({ step, loading, onBack, onNext, onSubmit }: FooterActionsProps) {
    return (
        <div className="flex gap-3 ml-auto">
            {step > 1 && step <= SAVE_STEP && <BackButtonApp label="Volver" onclick={onBack} disabled={loading} loading={loading} />}
            {step < SAVE_STEP && <NextButtonApp
                label={"Continuar"}
                disabled={loading}
                onclick={onNext}
            />}
            {step === SAVE_STEP &&
                <ConfirmDialog
                    onConfirm={loading ? () => { } : onSubmit}
                    title="Registrar plan"
                    description="¿Está seguro de que desea registrar este plan de tratamiento?"
                    trigger={
                        <SaveButtonApp
                            label="Plan"
                            disabled={loading}
                            loading={loading} />
                    }
                />
            }
        </div>
    )
}
