import { PlanStatus, type SessionPlanItem } from "@/services/treatment-plan/treatmentPlan.type";
import { formatNumber } from "@/shared/utils/number.util";
import { Card } from "@/shared/components/ui/card";
import { CircularProgress } from "@mui/material";
import { Clock, BrickWall, CheckIcon, Loader, Play } from "lucide-react";

import AlertDialogApp from "@/shared/components/alert-modal/ConfirmDialog";
import { LabelIconBadge } from "@/shared/components/commons/LabelBadge";
import ItemHeaderIcon from "@/features/patients/components/ItemHeaderIcon";
import { useEvolutionTab } from "../hooks/useEvolutionTab";
import type { ClinicalSession } from "@/services/clinical-session/clinicalSession.type";

// Strategy Pattern: Mapeo estático centralizado para configuraciones de interfaz
const ACTION_CONFIG = {
    [PlanStatus.PENDING]: {
        title: 'Iniciar tratamiento',
        description: '¿Está seguro que desea iniciar este tratamiento?',
        confirmStatus: PlanStatus.INPROCESS,
        buttonText: 'Iniciar',
        loadingText: 'Iniciando...',
        icon: <Play className="w-4 h-4 mr-1" />
    },
    [PlanStatus.INPROCESS]: {
        title: 'Completar tratamiento',
        description: '¿Está seguro que desea completar este tratamiento?',
        confirmStatus: PlanStatus.COMPLETED,
        buttonText: 'Completar',
        loadingText: 'Completando...',
        icon: null
    }
} as const;

const STATUS_STYLE_STRATEGY = {
    [PlanStatus.COMPLETED]: { className: "bg-green-400/10 text-green-600", icon: <CheckIcon className="w-4 h-4" /> },
    [PlanStatus.PENDING]: { className: "bg-yellow-400/10 text-yellow-600", icon: <Clock className="w-4 h-4" /> },
    [PlanStatus.INPROCESS]: { className: "bg-slate-300 dark:bg-slate-600 text-ink ", icon: <Loader className="w-4 h-4" /> }
} as const;

interface EvolutionTabProps {
    session: ClinicalSession;
    setSession: React.Dispatch<React.SetStateAction<ClinicalSession | undefined>>;
}

export default function EvolutionTab({ session, setSession }: EvolutionTabProps) {
    const { durationInMonths, isItemLoading, handleChangeStatus } = useEvolutionTab({ session, setSession });
    const items = session.plans.flatMap(treatment => treatment.items)

    return (
        <div className="flex flex-col gap-4">
            <Card className="p-3">
                <p className="text-2xl font-medium ">Tratamiento en curso</p>
                <p className="text-lg text-ink">{session.plans.filter(t => t.name).map(t => t.name).join(" - ")}</p>

                {/* Métricas del Encabezado */}
                <div className="flex gap-3 mt-3 p-2 bg-surface-muted">
                    {/*<ItemHeaderIcon className="flex-1" icon={Calendar} label="Tipo de tratamiento" value={sessionPlan?.name ?? 'Sin definir'} />*/}
                    <ItemHeaderIcon className="flex-1" icon={Clock} label="Duración estimada" value={`${durationInMonths} ${durationInMonths > 1 ? "meses" : "mes"}`} />
                    <ItemHeaderIcon className="flex-1" icon={BrickWall} label="Precio estimado" value={`$${formatNumber(session.financial?.totalAmount ?? 0)}`} />
                </div>

                {/* Tabla de Fases */}
                <div className="flex flex-col border-border p-2 mt-3">
                    <p className="font-medium text-lg ">Plan de tratamientos</p>
                    <TableHeader />
                    
                    <div className="flex flex-col gap-2 mt-2">
                        {items.map((item, index) => (
                            <TreatmentItemRow 
                                key={item.id} 
                                item={item} 
                                index={index} 
                                isLoading={isItemLoading(item.id)} 
                                onStatusChange={handleChangeStatus}
                            />
                        ))}
                    </div>
                </div>
            </Card>
        </div>
    );
}

// Sub-componentes limpios (Sub-views)
const TableHeader = () => (
    <div className="flex text-ink  mt-3 border-b border-border pb-2 font-medium">
        <div className="flex-2">Fase de tratamiento</div>
        <div className="flex-1">Duración estimada</div>
        <div className="flex-1 flex justify-center">Estado</div>
        <div className="flex-1">Acciones</div>
    </div>
);

interface ItemRowProps {
    item: SessionPlanItem;
    index: number;
    isLoading: boolean;
    onStatusChange: (itemId: number, status: string) => void;
}

const TreatmentItemRow = ({ item, index, isLoading, onStatusChange }: ItemRowProps) => {
    const config = ACTION_CONFIG[item.status as keyof typeof ACTION_CONFIG];
    const strategy = STATUS_STYLE_STRATEGY[item.status as keyof typeof STATUS_STYLE_STRATEGY] || STATUS_STYLE_STRATEGY[PlanStatus.PENDING];

    return (
        <div className="flex gap-2 text-lg  items-center py-1">
            <div className="flex-2 flex gap-2 shrink-0 min-w-0 items-center">
                <div className={`w-10 h-10 flex justify-center items-center rounded-full shrink-0 ${item.status === PlanStatus.PENDING ? "bg-slate-300 dark:bg-slate-600 text-ink" : "bg-primary text-primary-foreground"}`}>
                    <span>{index + 1}</span>
                </div>
                <p className="flex-1 truncate text-base">{item.templateItem.name}</p>
            </div>
            <div className="flex-1 text-base">1 día</div>
            <div className="flex-1 flex justify-center">
                <LabelIconBadge label={item.status} icon={strategy.icon} className={strategy.className} />
            </div>
            <div className="flex-1">
                {config && (
                    <AlertDialogApp 
                        trigger={
                            <button disabled={isLoading} className="flex gap-1 items-center px-3 py-1 rounded-md border  text-ink-muted text-sm hover:bg-surface-muted transition-colors disabled:opacity-50 cursor-pointer">
                                {isLoading ? (
                                    <>
                                        <CircularProgress size={16} color="inherit" />
                                        <span>{config.loadingText}</span>
                                    </>
                                ) : (
                                    <>
                                        {config.icon}
                                        <span className="text-sm font-semibold">{config.buttonText}</span>
                                    </>
                                )}
                            </button>
                        } 
                        title={config.title} 
                        description={config.description} 
                        onConfirm={() => onStatusChange(item.id, config.confirmStatus)} 
                    />
                )}
            </div>
        </div>
    );
};