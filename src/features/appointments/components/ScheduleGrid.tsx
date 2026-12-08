import { Loader2, Timer } from "lucide-react"
import type { AppointmentInfoDto } from "../../general-catalogs/domain/entities/appointment.types"
import { getStatusColor } from "./appointment.utils"
import {
    hourMarks,
    isInProgress,
    layoutColumn,
    minutesToLabel,
    minutesToTop,
    nowMinutes,
    toLocalDateKey,
    workdayHeight,
    type Workday,
} from "./schedule.layout"

export interface ScheduleColumn {
    id: number
    name: string
}

interface ScheduleGridProps {
    days: Date[]
    appointments: AppointmentInfoDto[]
    columns: ScheduleColumn[]
    columnOf: (appointment: AppointmentInfoDto) => number
    workday: Workday
    now: Date
    loading: boolean
    onAppointmentClick?: (appointment: AppointmentInfoDto) => void
}

export default function ScheduleGrid({ days, appointments, columns, columnOf, workday, now, loading, onAppointmentClick }: ScheduleGridProps) {
    if (loading) {
        return (
            <div className="flex items-center justify-center p-12">
                <Loader2 className="animate-spin text-primary" size={32} />
            </div>
        )
    }

    if (columns.length === 0) {
        return (
            <div className="p-12 text-center text-sm text-slate-500">
                No hay columnas para mostrar. Registra doctores o recursos para ver la agenda.
            </div>
        )
    }

    const height = workdayHeight(workday)
    const marks = hourMarks(workday)
    const todayKey = toLocalDateKey(now)
    const currentTop = nowMinutes(now) >= workday.startMinutes && nowMinutes(now) <= workday.endMinutes
        ? minutesToTop(nowMinutes(now), workday)
        : null

    const cellMap = new Map<string, AppointmentInfoDto[]>()
    for (const appointment of appointments) {
        const key = `${appointment.date}_${columnOf(appointment)}`
        if (!cellMap.has(key)) cellMap.set(key, [])
        cellMap.get(key)!.push(appointment)
    }

    return (
        <div className="overflow-x-auto">
            <div className="inline-flex min-w-full">
                <div className="w-20 shrink-0 sticky left-0 z-30 bg-surface-muted dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700">
                    <div className="h-12 flex items-center justify-center border-b border-slate-200 dark:border-slate-700 text-slate-400">
                        <Timer size={16} />
                    </div>
                    <div className="relative" style={{ height }}>
                        {marks.map((minutes) => (
                            <span
                                key={minutes}
                                className="absolute right-2 -translate-y-1/2 text-xs text-slate-400"
                                style={{ top: minutesToTop(minutes, workday) }}
                            >
                                {minutesToLabel(minutes)}
                            </span>
                        ))}
                        {currentTop !== null && (
                            <div
                                className="absolute right-1 -translate-y-1/2 translate-x-1/2 flex items-center justify-center rounded-full bg-red-200  p-1"
                                style={{ top: currentTop-5 }}
                            >
                                <span className="h-2 w-2 rounded-full bg-red-500"/>
                            </div>
                        )}
                    </div>
                </div>

                {days.map((day) => {
                    const dateKey = toLocalDateKey(day)
                    const isToday = dateKey === todayKey

                    return (
                        <div key={dateKey} className="relative flex-1 flex border-l border-slate-200 dark:border-slate-700">
                            <div className="absolute inset-x-0 top-12 pointer-events-none" style={{ height }}>
                                {marks.map((minutes) => (
                                    <div
                                        key={minutes}
                                        className="absolute inset-x-0 border-t border-slate-100 dark:border-slate-700/60"
                                        style={{ top: minutesToTop(minutes, workday) }}
                                    />
                                ))}
                            </div>

                            {isToday && currentTop !== null && (
                                <div
                                    className="absolute inset-x-0 z-20 pointer-events-none"
                                    style={{ top: 48 + currentTop }}
                                >
                                    <span
                                        className="absolute right-0 -translate-y-1/1 rounded bg-red-500 px-1 text-[10px] font-semibold text-white"
                                    >
                                        {minutesToLabel(nowMinutes(now))}
                                    </span>
                                    <div className="h-0.5 w-full bg-red-500 shadow-[0_0_4px_rgba(239,68,68,0.6)]" />
                                </div>
                            )}

                            <div className="flex-1 flex flex-col">
                                <div
                                    className="h-12 flex-1 flex items-center border-b border-slate-200 dark:border-slate-700 bg-surface-muted dark:bg-slate-800 px-2 text-xs font-semibold text-slate-600 dark:text-slate-300"
                                    
                                >
                                    <span className={isToday ? "text-primary" : ""}>
                                        {day.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "short" })}
                                    </span>
                                </div>

                                <div className="flex">
                                    {columns.map((column) => {
                                        const positioned = layoutColumn(
                                            cellMap.get(`${dateKey}_${column.id}`) ?? [],
                                            workday,
                                        )

                                        return (
                                            <div
                                                key={column.id}
                                                className="flex-1 relative border-r border-slate-100 dark:border-slate-700/50"
                                                style={{ height }}
                                            >
                                                {positioned.map(({ appointment, top, height: blockHeight, lane, laneCount, outsideWorkday }) => {
                                                    const inProgress = isToday && isInProgress(appointment, dateKey, now)
                                                    const widthPercent = 100 / laneCount

                                                    return (
                                                        <button
                                                            key={appointment.id}
                                                            type="button"
                                                            onClick={() => onAppointmentClick?.(appointment)}
                                                            title={`${appointment.patientName} · ${appointment.startTime}–${appointment.endTime} · ${appointment.doctorName}`}
                                                            className={`absolute overflow-hidden rounded-lg border-2 p-1.5 text-left text-xs leading-tight shadow-sm transition hover:shadow-md
                                                                ${getStatusColor(appointment.statusId)}
                                                                ${inProgress ? "ring-2 ring-red-500 ring-offset-1" : ""}
                                                                ${outsideWorkday ? "border-dashed" : ""}`}
                                                            style={{
                                                                top,
                                                                height: blockHeight - 2,
                                                                left: `calc(${lane * widthPercent}% + 2px)`,
                                                                width: `calc(${widthPercent}% - 4px)`,
                                                            }}
                                                        >
                                                            <p className="truncate font-semibold">{appointment.patientName}</p>
                                                            {blockHeight >= 44 && (
                                                                <p className="truncate opacity-80">{appointment.startTime}–{appointment.endTime} · {appointment.typeName}</p>
                                                            )}
                                                            {blockHeight >= 64 && (
                                                                <p className="truncate opacity-70">{appointment.doctorName}</p>
                                                            )}
                                                            {inProgress && (
                                                                <span className="absolute right-1 top-1 rounded bg-red-500 px-1 text-[9px] font-bold text-white">En curso</span>
                                                            )}
                                                        </button>
                                                    )
                                                })}
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
