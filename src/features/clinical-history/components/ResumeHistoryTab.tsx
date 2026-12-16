import type { SessionPlan, SessionPlanItem } from "@/services/treatment-plan/treatmentPlan.type"
import { useCallback, useEffect, useState } from "react"
import { calculateMonthsBetweenDates } from "@/shared/utils/date.util"
import { SessionPlanService } from "@/services/session-plan/sessionPlan.service"
import type { ClinicalFile } from "@/domain/clinicalFile.type"
import { ClinicalFileService } from "@/services/clinical-file/clinicalFile.service"
import type { ClinicalNote } from "@/domain/clinicalNote.type"
import { ClinicalNoteService } from "@/services/clinical-note/clinicalNote.service"
import TreatmentProgressCard from "./resume-history-tab/cards/TreatmentProgressCard"
import TreatmentEvolutionCard from "./resume-history-tab/cards/TreatmentEvolutionCard"
import NextAppointmentCard from "./resume-history-tab/cards/NextAppointmentCard"
import TreatmentPlanCard from "./resume-history-tab/cards/TreatmentPlanCard"
import PaymentHistoryCard from "./resume-history-tab/cards/PaymentHistoryCard"
import RecentNotesCard from "./resume-history-tab/cards/RecentNotesCard"
//import IndicatorsCard from "./resume-history-tab/cards/IndicatorsCard"
import { SkeletonNotesLoader } from "./SkeletonComponent"
import {
    TreatmentProgressSkeleton,
    TreatmentEvolutionSkeleton,
    NextAppointmentSkeleton,
    TreatmentPlanSkeleton,
    PaymentHistorySkeleton,
    //IndicatorsSkeleton,
} from "./resume-history-tab/skeletons"
import { CustomerService } from "@/services/customer/customer.service"
import type { AppointmentInfoDto } from "@/features/general-catalogs/domain/entities/appointment.types"
import type { ClinicalSession } from "@/services/clinical-session/clinicalSession.type"

interface ResumeHistoryTabProps {
    session?: ClinicalSession
    reloadNexAppointment: number
}

export default function ResumeHistoryTab({ session, reloadNexAppointment }: ResumeHistoryTabProps) {
    const [loading, setLoading] = useState(true)
    const [progress, setProgress] = useState<ProgressInfo>({
        percentage: 0,
        nextPlan: null,
        currentPlan: null,
        currentId: 0,
        estimatedMonths: 0,
        transcurredMonths: 0,
    })
    const [totalPaid, setTotalPaid] = useState(0)
    const [images, setImages] = useState<ClinicalFile[]>([])
    const [recentNotes, setRecentNotes] = useState<ClinicalNote[]>([])
    const [nextAppointment, setNextAppointment] = useState<AppointmentInfoDto>()
    const [treatment, setTreatment] = useState<SessionPlan>()
    const [totalItems, setTotalItems] = useState(0)

    const loadImages = useCallback(() => {
        const targetSessionId = session?.id
        if (!targetSessionId) return

        ClinicalFileService.getImagesFromSession(targetSessionId).then((data) => setImages(data))
    }, [session?.id, treatment?.sessionId])

    useEffect(() => {//console.log("session", session)
        if (session && session.plans) {
            setTreatment(session.plans[0])
            const totalItems = session.plans.reduce(
                (total, plan) => total + plan.items.length,
                0
            );
            setTotalItems(totalItems)
        }
    }, [session])

    useEffect(() => {
        if (!session) {
            setLoading(false)
            return
        }

        setLoading(true)
        setProgress(getProgress(session.plans))

        Promise.all([
            SessionPlanService.getPlanTotalPaid(session.financial.id).then((data) => setTotalPaid(data.value)),
            ClinicalFileService.getImagesFromSession(session.id).then((data) => setImages(data)),
            ClinicalNoteService.getNotesFromSession(session.id).then((data) =>
                setRecentNotes(data.slice(0, 2))
            ),
            CustomerService.getCustomerNextAppointment(session?.customerId!).then((data) => setNextAppointment(data))
        ]).finally(() => setLoading(false))
    }, [treatment])

    useEffect(() => {
        if (reloadNexAppointment === 0) return
        CustomerService.getCustomerNextAppointment(session?.customerId!).then((data) => setNextAppointment(data))
    }, [reloadNexAppointment])

    if (!treatment) {
        return (
            <div className="flex flex-col gap-4 p-4">
                <p className="text-center text-ink-muted">
                    No hay información disponible
                </p>
            </div>
        )
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-4 w-full">
                {loading ? (
                    <>
                        <div className="flex-[1_1_450px] min-w-0 border-border rounded-xl">
                            <TreatmentProgressSkeleton />
                        </div>
                        <div className="flex-[2_1_900px] min-w-0 border-border rounded-xl">
                            <TreatmentEvolutionSkeleton />
                        </div>
                    </>
                ) : (
                    <>
                        <TreatmentProgressCard progress={progress} itemsCount={totalItems} />
                        <TreatmentEvolutionCard images={images} customerId={session?.customerId} sessionId={session?.id} onImageUploaded={loadImages} />
                    </>
                )}
            </div>

            <div className="grid grid-cols-[repeat(auto-fit,minmax(350px,1fr))] gap-4">
                {loading ? (
                    <>
                        <div className="border-border rounded-xl">
                            <NextAppointmentSkeleton />
                        </div>
                        <div className="border-border rounded-xl">
                            <TreatmentPlanSkeleton />
                        </div>
                        <div className="border-border rounded-xl">
                            <PaymentHistorySkeleton />
                        </div>
                    </>
                ) : (
                    <>
                        <NextAppointmentCard appointment={nextAppointment}/>
                        <TreatmentPlanCard treatments={session?.plans??[]} />
                        <PaymentHistoryCard total={session?.financial.totalAmount??0} totalPaid={totalPaid} />
                    </>
                )}
            </div>

            <div className="grid grid-cols-[repeat(auto-fit,minmax(380px,1fr))] gap-4">
                {loading ? (
                    <>
                        <div className="border-border rounded-xl">
                            <SkeletonNotesLoader />
                        </div>
                        {/*<div className="border-border rounded-xl">
                            <IndicatorsSkeleton />
                        </div>*/}
                    </>
                ) : (
                    <>
                        <RecentNotesCard recentNotes={recentNotes} />
                        {/*<IndicatorsCard />*/}
                    </>
                )}
            </div>
        </div>
    )
}

interface ProgressInfo {
    percentage: number
    currentPlan: SessionPlanItem | null
    currentId: number
    nextPlan: SessionPlanItem | null
    estimatedMonths: number
    transcurredMonths: number
}

function getProgress(treatments: SessionPlan[]): ProgressInfo {
    const defaultProgress: ProgressInfo = {
        percentage: 0,
        currentPlan: null,
        currentId: -1,
        nextPlan: null,
        estimatedMonths: 0,
        transcurredMonths: 0,
    }

    if (!treatments.length) return defaultProgress

    const firstTreatment = treatments[0]
    const lastTreatment = treatments[treatments.length - 1]

    const items = treatments.flatMap(treatment => treatment.items)
    if (!items.length) return defaultProgress

    const estimatedMonths = calculateMonthsBetweenDates(
        firstTreatment.startDate!,
        lastTreatment.endDate!
    )

    const transcurredMonths = calculateMonthsBetweenDates(
        firstTreatment.startDate!,
        new Date().toISOString()
    )

    let completedCount = 0
    let currentPlan: SessionPlanItem | null = null
    let nextPlan: SessionPlanItem | null = null
    let currentIndex = -1

    for (let i = 0; i < items.length; i++) {
        const item = items[i]
        const status = item.status.toLowerCase()

        if (status === "completado") {
            completedCount++
        } else if (!currentPlan) {
            currentPlan = item
            currentIndex = i

            nextPlan = status === "pendiente"
                ? item
                : items[i + 1] || null
        }
    }

    return {
        percentage: Math.round((completedCount / items.length) * 100),
        currentPlan,
        currentId: currentIndex,
        nextPlan,
        estimatedMonths,
        transcurredMonths: Math.max(0, transcurredMonths),
    }
}
