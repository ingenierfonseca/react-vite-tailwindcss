import { useEffect, useState } from "react"
import { AppointmentStatus, type AppointmentInfoDto } from "@/features/general-catalogs/domain/entities/appointment.types"
import { PageRightSmallComponent } from "@/shared/components/commons/PageRightComponent"
import { useAppointmentForm } from "../appointment.hooks"
import { Calendar } from "lucide-react"
import AvatarInfo from "@/shared/components/commons/AvatarInfo"
import BadgeApp from "@/shared/components/commons/BadgeApp"
import { TextField } from "@mui/material"
import ButtonSaveApp, { CancelButtonApp } from "@/shared/components/commons/ButtonSaveApp"
import { formatDateToDayShortMonth, subtractTimeToMinutes } from "@/shared/utils/date.util"
import { AppointmentService } from "@/services/appointment/appointment.service"
import { toast } from "react-toastify"
import {
    PRIMARY_ACTIONS,
    PROGRESS_STEPS,
    SECONDARY_LABELS,
    TRANSITIONS,
    canTransition,
    isTerminalStatus,
    statusLabel,
} from "../appointment-status.flow"
import { ASSETS_URLS } from "@/config/constants"

interface AppointmentInfoProps {
    itemParam?: Partial<AppointmentInfoDto>
    setIsOpen: (value: boolean) => void
    refetch: () => void
    onOpenEdit: (value: boolean) => void
}

const MAX_CANCELLATION_LENGTH = 100
const MAX_NOTES_LENGTH = 300

export default function AppointmentInfo({ itemParam, setIsOpen, refetch, onOpenEdit }: AppointmentInfoProps) {
    const {
        appointment,
        updateAppointment,
        setAppointment,
        save,
        loading,
        setLastStatusId,
    } = useAppointmentForm()

    const [statusId, setStatusId] = useState<number>(itemParam?.statusId ?? 0)
    const [changing, setChanging] = useState(false)
    const [cancelMode, setCancelMode] = useState(false)
    const [cancellationReason, setCancellationReason] = useState("")

    useEffect(() => {
        if (!itemParam) return

        setStatusId(itemParam.statusId ?? 0)
        setLastStatusId(itemParam.statusId ?? null)
        setCancelMode(false)
        setCancellationReason("")
        setAppointment({
            id: itemParam.id,
            customerId: itemParam.customerId,
            doctorId: itemParam.doctorId,
            resourceId: itemParam.resourceId,
            appointmentTypeId: itemParam.appointmentTypeId,
            date: itemParam.date,
            startTime: itemParam.startTime,
            endTime: itemParam.endTime,
            statusId: itemParam.statusId,
            notes: itemParam.notes,
        })
    }, [itemParam])

    const terminal = isTerminalStatus(statusId)
    const primary = PRIMARY_ACTIONS[statusId]
    const canCancel = canTransition(statusId, AppointmentStatus.CANCELLED)
    const secondaryIds = (TRANSITIONS[statusId] ?? []).filter(
        (id) => id !== primary?.statusId && id !== AppointmentStatus.CANCELLED
    )
    const stepIndex = PROGRESS_STEPS.indexOf(statusId)
    const showProgress = stepIndex >= 0

    const applyStatus = async (targetStatusId: number, reason?: string) => {
        if (!itemParam?.id) return

        setChanging(true)
        try {
            await AppointmentService.changeStatus(itemParam.id, {
                statusId: targetStatusId,
                cancellationReason: reason,
            })
            setStatusId(targetStatusId)
            setLastStatusId(targetStatusId)
            setAppointment((previous) => ({
                ...previous,
                statusId: targetStatusId,
                cancellationReason: reason ?? previous.cancellationReason,
            }))
            setCancelMode(false)
            setCancellationReason("")
            toast.success(`Cita: ${statusLabel(targetStatusId)}`)
            refetch()
        } catch (error: any) {
            toast.error(error?.response?.data?.message ?? "No se pudo cambiar el estado de la cita")
        } finally {
            setChanging(false)
        }
    }

    const handleSaveNotes = async () => {
        const saved = await save()
        if (saved) refetch()
    }

    const duration = itemParam?.startTime && itemParam?.endTime
        ? subtractTimeToMinutes(itemParam.endTime, itemParam.startTime)
        : null

    const avatarUrl = (avatar: string) => (
        avatar && !avatar.includes("null")
          ? `${ASSETS_URLS.avatars}${avatar}`
          : undefined
      );

    return (
        <PageRightSmallComponent
            title="Cita"
            onClose={() => setIsOpen(false)}
        >
            <div className="bg-surface-muted rounded-lg p-3">
                <AvatarInfo
                    avatar={avatarUrl(itemParam?.patientAvatar ?? "")}
                    firstName={itemParam?.patientName ?? ""}
                    lastName={""}
                    title={`${itemParam?.patientDNI ?? ""} ${itemParam?.patientPhone ?? ""}`}
                />
                <div className="flex gap-2 w-fit mt-3 px-3 py-1 items-center bg-primary/15 rounded-4xl text-xs text-primary font-semibold">
                    <Calendar size={16} />{statusLabel(statusId)}
                </div>
            </div>

            {showProgress ? (
                <div className="flex gap-2 mt-3 text-xs">
                    {PROGRESS_STEPS.map((step, index) => (
                        <div key={step} className="flex-1 flex flex-col gap-1">
                            <div className={`h-1 rounded-2xl ${index < stepIndex ? "bg-primary/70" : index == stepIndex ? "bg-primary" : "bg-slate-200"}`} />
                            <div className={index === stepIndex ? "font-semibold text-primary" : ""}>{statusLabel(step)}</div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="mt-3">
                    <BadgeApp
                        label={statusLabel(statusId)}
                        variant={statusId === AppointmentStatus.CANCELLED || statusId === AppointmentStatus.NO_SHOW ? "danger" : "neutral"}
                    />
                </div>
            )}

            <div className="flex py-2 text-sm justify-between border-b border-border mt-3">
                <p>Tipo de cita</p>
                <p className="text-sm text-black font-semibold"><BadgeApp label={itemParam?.typeName ?? ""} /></p>
            </div>
            <div className="flex py-2 text-sm justify-between border-b border-border">
                <p>Médico</p>
                <p className="text-sm text-black font-semibold">{itemParam?.doctorName}</p>
            </div>
            <div className="flex py-2 text-sm justify-between border-b border-border">
                <p>Recurso</p>
                <p className="text-sm text-black font-semibold">{itemParam?.resourceName}</p>
            </div>
            <div className="flex py-2 text-sm justify-between border-b border-border">
                <p>Cuándo</p>
                <p className="text-sm text-black font-semibold">
                    {itemParam?.date ? `${formatDateToDayShortMonth(itemParam.date)} - ${itemParam.startTime ?? ""}` : "—"}
                </p>
            </div>
            <div className="flex py-2 text-sm justify-between border-b border-border">
                <p>Duración</p>
                <p className="text-sm text-black font-semibold">{duration !== null ? `${duration} min` : "—"}</p>
            </div>

            <div className="flex flex-col gap-4 mt-4">
                <TextField
                    className="w-full"
                    label="Notas"
                    multiline
                    rows={4}
                    value={appointment.notes ?? ""}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
                        if (e.target.value.length <= MAX_NOTES_LENGTH) updateAppointment("notes", e.target.value)
                    }}
                    disabled={terminal || changing}
                    helperText={`${appointment.notes?.length ?? 0}/${MAX_NOTES_LENGTH}`}
                />

                {statusId === AppointmentStatus.CANCELLED && (
                    <TextField
                        className="w-full"
                        label="Motivo de cancelación"
                        multiline
                        rows={2}
                        value={appointment.cancellationReason ?? ""}
                        disabled
                    />
                )}

                {cancelMode && (
                    <TextField
                        className="w-full"
                        label="Motivo de cancelación (obligatorio)"
                        multiline
                        rows={2}
                        value={cancellationReason}
                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
                            if (e.target.value.length <= MAX_CANCELLATION_LENGTH) setCancellationReason(e.target.value)
                        }}
                        disabled={changing}
                        helperText={`${cancellationReason.length}/${MAX_CANCELLATION_LENGTH}`}
                    />
                )}
            </div>

            {terminal ? (
                <p className="mt-4 text-sm text-slate-500">Cita finalizada: solo lectura.</p>
            ) : (
                <div className="mt-4 flex flex-col gap-3">
                    {cancelMode ? (
                        <div className="flex gap-3">
                            <CancelButtonApp label="Volver" onClick={() => setCancelMode(false)} disabled={changing} />
                            <ButtonSaveApp
                                label="Cancelar cita"
                                saveText="Confirmar cancelación"
                                loading={changing}
                                disabled={!cancellationReason.trim() || changing}
                                onClick={() => applyStatus(AppointmentStatus.CANCELLED, cancellationReason.trim())}
                            />
                        </div>
                    ) : (
                        <div className="flex flex-wrap gap-2">
                            {primary && (
                                <ButtonSaveApp
                                    label={primary.label}
                                    saveText={primary.label}
                                    loading={changing}
                                    disabled={changing}
                                    onClick={() => applyStatus(primary.statusId)}
                                />
                            )}
                            {secondaryIds.map((id) => (
                                <CancelButtonApp
                                    key={id}
                                    label={SECONDARY_LABELS[id] ?? statusLabel(id)}
                                    disabled={changing}
                                    onClick={id == 7 ? () => onOpenEdit(true)  : () => applyStatus(id)}
                                />
                            ))}
                            {canCancel && (
                                <CancelButtonApp
                                    label="Cancelar cita"
                                    disabled={changing}
                                    onClick={() => setCancelMode(true)}
                                />
                            )}
                        </div>
                    )}

                    <div className="flex justify-between gap-3">
                        <CancelButtonApp label="Cerrar" onClick={() => setIsOpen(false)} disabled={changing} />
                        <ButtonSaveApp
                            label="Notas"
                            saveText="Guardar notas"
                            loading={loading}
                            disabled={changing}
                            onClick={handleSaveNotes}
                        />
                    </div>
                </div>
            )}
        </PageRightSmallComponent>
    )
}
