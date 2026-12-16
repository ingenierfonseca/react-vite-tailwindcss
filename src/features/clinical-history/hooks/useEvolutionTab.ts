import { useState, useMemo } from "react";
import { SessionPlanService } from "@/services/session-plan/sessionPlan.service";
import { calculateMonthsBetweenDates } from "@/shared/utils/date.util";
import type { ClinicalSession } from "@/services/clinical-session/clinicalSession.type";

interface UseEvolutionTabProps {
    session?: ClinicalSession;
    setSession: React.Dispatch<React.SetStateAction<ClinicalSession | undefined>>;
}

export function useEvolutionTab({ session, setSession }: UseEvolutionTabProps) {
    const [executingIds, setExecutingIds] = useState<Set<number>>(new Set());
    const firstTreatment = session?.plans[0]
    const lastTreatment = session?.plans[session?.plans.length - 1]

    // Patrón Memoization: Evita re-cálculos costosos si el componente se re-renderiza por otra causa
    const durationInMonths = useMemo(() => {
        if (!firstTreatment!.startDate! || !lastTreatment!.endDate!) return 0;
        return calculateMonthsBetweenDates(firstTreatment!.startDate, lastTreatment!.endDate!);
    }, [firstTreatment!.startDate, lastTreatment!.endDate]);

    const isItemLoading = (itemId: number) => executingIds.has(itemId);

    const handleChangeStatus = async (itemId: number, newStatus: string) => {
        // Optimización Senior: Usar Set para búsquedas e inserciones O(1) en lugar de arrays
        setExecutingIds(prev => new Set(prev).add(itemId));

        try {
            await SessionPlanService.updateItemStatus({
                id: itemId, 
                status: newStatus 
            });

            setSession(prev => {
                if (!prev) return prev;
                return {
                    ...prev,
                    plans: prev.plans.map(plan => ({
                        ...plan,
                        items: plan.items.map(item =>
                            item.id === itemId 
                                ? { ...item, status: newStatus }
                                : item
                        )
                    }))
                };
            });
        } catch (error) {
            console.error("[ClinicalSuiteNova] Error updating item status:", error);
            // Aquí se dispararía un Toast global de error
        } finally {
            setExecutingIds(prev => {
                const next = new Set(prev);
                next.delete(itemId);
                return next;
            });
        }
    };

    return {
        durationInMonths,
        isItemLoading,
        handleChangeStatus
    };
}