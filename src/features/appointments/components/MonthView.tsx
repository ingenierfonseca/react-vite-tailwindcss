import { ChevronLeft, ChevronRight } from "lucide-react"
import { AppointmentStatus, type AppointmentInfoDto } from "../../general-catalogs/domain/entities/appointment.types"
import { getStatusBadgeColor } from "./appointment.utils"
import { formatMonthFromDate } from "@/shared/utils/date.util"
import { capitalize } from "@/shared/utils/grammar"

interface MonthViewProps {
    cursor: Date
    appointments: AppointmentInfoDto[]
    onDateClick: (d: Date) => void
    onAppointmentClick?: (appointment: AppointmentInfoDto) => void
}

export default function MonthView({ cursor, appointments, onDateClick, onAppointmentClick }: MonthViewProps) {
    const year = cursor.getFullYear()
    const month = cursor.getMonth()
    const firstDay = new Date(year, month, 1).getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()

    const appointmentsByDate = new Map<string, AppointmentInfoDto[]>()
    for (const a of appointments) {
        if (!appointmentsByDate.has(a.date)) appointmentsByDate.set(a.date, [])
        appointmentsByDate.get(a.date)!.push(a)
    }

    const cells: (number | null)[] = []
    for (let i = 0; i < firstDay; i++) cells.push(null)
    for (let d = 1; d <= daysInMonth; d++) cells.push(d)

    return (
        <div className="p-4">
            <div className="grid grid-cols-7 mb-2">
                {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map((d) => (
                    <div key={d} className="text-center text-xs font-semibold text-slate-400 py-1">{d}</div>
                ))}
            </div>
            <div className="grid grid-cols-7 gap-px bg-slate-200 dark:bg-slate-700 rounded-lg overflow-hidden">
                {cells.map((day, i) => {
                    if (day === null) return <div key={`e-${i}`} className="bg-slate-50 dark:bg-slate-800/50 min-h-20" />
                    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
                    const dayAppts = appointmentsByDate.get(dateStr) ?? []
                    return (
                        <button
                            key={dateStr}
                            onClick={() => onDateClick(new Date(year, month, day))}
                            className="bg-white dark:bg-slate-800 min-h-20 p-1.5 text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 transition"
                        >
                            <span className="font-semibold text-xs text-slate-600 dark:text-slate-300">{day}</span>
                            <div className="mt-1 space-y-0.5">
                                {dayAppts.length > 0 && (
                                    <span className="text-lg text-black font-medium">
                                        {dayAppts.length}
                                        <span className="ml-2 text-[10px] text-slate-400">Visitas</span>
                                        {(() => {
                                            const cancelledCount = dayAppts.filter((appt) => appt.statusId === AppointmentStatus.CANCELLED || appt.statusId === AppointmentStatus.NO_SHOW).length;

                                            return cancelledCount > 0 ? (
                                                <span className="text-[11px] text-red-500">- {cancelledCount} cx</span>
                                            ) : null;
                                        })()}
                                    </span>
                                )}
                                
                                <div className="flex gap-1 items-center h-2">
                                    {dayAppts.slice(0, 3).map((a) => (
                                    <div
                                        key={a.id}
                                        className={`w-2 h-2 rounded-full cursor-pointer hover:opacity-80 transition ${getStatusBadgeColor(a.statusId)}`}
                                        onClick={(e) => { e.stopPropagation(); onAppointmentClick?.(a); }}
                                        />
                                    ))}
                                    {dayAppts.length > 3 && (
                                        <span className="text-[11px] text-slate-400">+{dayAppts.length - 3}</span>
                                    )}
                                </div>
                            </div>
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

export function MonthViewMD({ cursor, appointments, onDateClick }: MonthViewProps) {
    const year = cursor.getFullYear()
    const month = cursor.getMonth()
    const firstDay = new Date(year, month, 1).getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()

    const appointmentsByDate = new Map<string, AppointmentInfoDto[]>()
    for (const a of appointments) {
        if (!appointmentsByDate.has(a.date)) appointmentsByDate.set(a.date, [])
        appointmentsByDate.get(a.date)!.push(a)
    }

    const cells: (number | null)[] = []
    for (let i = 0; i < firstDay; i++) cells.push(null)
    for (let d = 1; d <= daysInMonth; d++) cells.push(d)

    return (
        <div className="p-4 bg-surface rounded-lg">
            <div className="flex items-center mb-2">
                <div>
                    <p className="font-bold text-sm text-black">{capitalize(formatMonthFromDate(cursor))} {year}</p>
                    <p className="text-xs">Densidad de reservas</p>
                </div>
                <div className="flex ml-auto">
                    <ChevronLeft className="p-1 rounded-full cursor-pointer hover:bg-slate-100" size={30} />
                    <ChevronRight className="p-1 rounded-full cursor-pointer hover:bg-slate-100" size={30} />
                </div>
            </div>
            <div className="grid grid-cols-7 mb-2">
                {["D", "L", "M", "M", "J", "V", "S"].map((d) => (
                    <div key={d} className="text-center text-xs font-semibold text-slate-400 py-1">{d}</div>
                ))}
            </div>
            <div className="grid grid-cols-7 rounded-lg overflow-hidden">
                {cells.map((day, i) => {
                    if (day === null) return <div key={`e-${i}`} className="min-h-10" />
                    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
                    const dayAppts = appointmentsByDate.get(dateStr) ?? []
                    return (
                        <button
                            key={dateStr}
                            onClick={() => onDateClick(new Date(year, month, day))}
                            className={`${cursor.getDate() == day ? 'bg-primary text-primary-foreground' : 'bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/50'} min-h-10 p-1.5 text-center rounded-lg transition text-xs cursor-pointer`}
                        >
                            <span className="font-semibold">{day}</span>
                            <div className={`h-1 ${dayAppts.length > 0 ? cursor.getDate() == day ? 'bg-primary-foreground' : 'bg-primary' : ''}`}/>
                        </button>
                    )
                })}
            </div>
        </div>
    )
}
