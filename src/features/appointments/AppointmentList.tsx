import { useState, useMemo, useCallback, useEffect } from "react"
import {
    Calendar,
    CalendarCheck,
    CalendarX,
    Clock,
    ChevronLeft,
    ChevronRight,
} from "lucide-react"
import { PageComponentBasic } from "@/shared/components/commons/PageComponent"
import { useAppointmentStats, useAppointmentSchedule } from "./appointment.hooks"
import type { Appointment, AppointmentInfoDto } from "../general-catalogs/domain/entities/appointment.types"
import ScheduleGrid from "./components/ScheduleGrid"
import MonthView from "./components/MonthView"
import AgendaMiniCalendar from "./components/AgendaMiniCalendar"
import AgendaFilters from "./components/AppoiintmentFilters"
import { getDateRange, formatCursorLabel, type ViewMode } from "./components/appointment.utils"
import {
    applyAgendaFilters,
    countByDoctor,
    toLocalDateKey,
    toWorkday,
} from "./components/schedule.layout"
import { useAgendaCatalogs } from "./useAgendaCatalogs"
import AppointmentCreate from "./components/AppoinmentCreateEdit"
import { DashboardCardV4 } from "@/shared/components/dashboard/DashboardCard"
import { ButtonApp } from "@/shared/components/commons/ButtonSaveApp"
import { useSettings } from "@/shared/hooks/useSettings"
import AppointmentInfo from "./components/Appointmentinfo"

type ColorKey = "blue" | "emerald" | "amber" | "rose";
type GroupBy = "doctor" | "resource";

const COLOR_STYLES: Record<ColorKey, { bg: string; darkBg: string; text: string }> = {
    blue: {
        bg: "bg-blue-100/50",
        darkBg: "dark:bg-blue-900/20",
        text: "text-blue-600"
    },
    emerald: {
        bg: "bg-emerald-100/50",
        darkBg: "dark:bg-emerald-900/20",
        text: "text-emerald-600"
    },
    amber: {
        bg: "bg-amber-100/50",
        darkBg: "dark:bg-amber-900/20",
        text: "text-amber-600"
    },
    rose: {
        bg: "bg-rose-100/50",
        darkBg: "dark:bg-rose-900/20",
        text: "text-rose-600"
    },
};

function useNow(intervalMs = 30_000) {
    const [now, setNow] = useState(() => new Date())

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), intervalMs)
        return () => clearInterval(timer)
    }, [intervalMs])

    return now
}

export default function AppointmentList() {
    const [view, setView] = useState<ViewMode>("day")
    const [cursor, setCursor] = useState(new Date())
    const [groupBy, setGroupBy] = useState<GroupBy>("doctor")
    const [visibleDoctorIds, setVisibleDoctorIds] = useState<Set<number> | null>(null)
    const [disabledTypeIds, setDisabledTypeIds] = useState<Set<number>>(new Set())
    const [disabledStatusIds, setDisabledStatusIds] = useState<Set<number>>(new Set())
    const [selectedAppointment, setSelectedAppointment] = useState<Partial<Appointment> | null>(null)
    const [isOpenCreateAppointment, setIsOpenCreateAppointment] = useState(false)
    const [isOpenAppointmentInfo, setIsOpenAppointmentInfo] = useState(false)
    const [selectedInfo, setSelectedInfo] = useState<AppointmentInfoDto | null>(null)

    const now = useNow()
    const { settings } = useSettings()
    const workday = useMemo(
        () => toWorkday(settings.region.workdayStartTime, settings.region.workdayEndTime),
        [settings.region.workdayStartTime, settings.region.workdayEndTime],
    )
    const catalog = useAgendaCatalogs()

    const dateRange = useMemo(() => getDateRange(view, cursor), [view, cursor])

    const filters = useMemo(() => ({
        startDate: toLocalDateKey(dateRange.start),
        endDate: toLocalDateKey(dateRange.end),
    }), [dateRange])

    const { stats, refetch: refetchStats } = useAppointmentStats(filters)
    const { appointments, loading: scheduleLoading, refetch: refetchSchedule, openTransition, setOpenTransition } = useAppointmentSchedule(filters)

    const navigate = useCallback((dir: -1 | 1) => {
        const d = new Date(cursor)
        if (view === "day") d.setDate(d.getDate() + dir)
        else if (view === "week") d.setDate(d.getDate() + 7 * dir)
        else d.setMonth(d.getMonth() + dir)
        setCursor(d)
    }, [cursor, view])

    const days = useMemo(() => {
        const list: Date[] = []
        const day = new Date(dateRange.start.getFullYear(), dateRange.start.getMonth(), dateRange.start.getDate())
        const last = new Date(dateRange.end.getFullYear(), dateRange.end.getMonth(), dateRange.end.getDate())
        while (day <= last) {
            list.push(new Date(day))
            day.setDate(day.getDate() + 1)
        }
        return list
    }, [dateRange])

    const doctorOptions = useMemo(() => {
        const names = new Map<number, string>()
        catalog.doctors.forEach((doctor) => names.set(doctor.id, doctor.name))
        appointments.forEach((appointment) => {
            if (!names.has(appointment.doctorId)) names.set(appointment.doctorId, `${appointment.doctorName}`)
        })
        return Array.from(names, ([id, name]) => ({ id, name }))
    }, [catalog.doctors, appointments])

    const doctorCounts = useMemo(() => countByDoctor(appointments), [appointments])

    const isDoctorVisible = useCallback(
        (doctorId: number) => visibleDoctorIds === null || visibleDoctorIds.has(doctorId),
        [visibleDoctorIds],
    )

    const toggleDoctor = useCallback((doctorId: number) => {
        const next = new Set(visibleDoctorIds ?? doctorOptions.map((doctor) => doctor.id))
        if (next.has(doctorId)) next.delete(doctorId)
        else next.add(doctorId)
        setVisibleDoctorIds(next)
    }, [visibleDoctorIds, doctorOptions])

    const setAllDoctors = useCallback((visible: boolean) => {
        setVisibleDoctorIds(visible ? null : new Set())
    }, [])

    const toggleSet = (setter: typeof setDisabledTypeIds) => (id: number) => {
        setter((previous) => {
            const next = new Set(previous)
            if (next.has(id)) next.delete(id)
            else next.add(id)
            return next
        })
    }

    const visibleAppointments = useMemo(
        () => applyAgendaFilters(appointments, { disabledStatusIds, disabledTypeIds, isDoctorVisible }),
        [appointments, disabledStatusIds, disabledTypeIds, isDoctorVisible],
    )

    const columns = useMemo(() => {
        if (groupBy === "doctor") {
            return doctorOptions
                .filter((doctor) => isDoctorVisible(doctor.id))
                .map((doctor) => ({ id: doctor.id, name: doctor.name }))
        }
        const names = new Map<number, string>()
        catalog.resources.forEach((resource) => names.set(resource.id, resource.name))
        appointments.forEach((appointment) => {
            if (!names.has(appointment.resourceId)) names.set(appointment.resourceId, appointment.resourceName)
        })
        return Array.from(names, ([id, name]) => ({ id, name }))
    }, [groupBy, doctorOptions, isDoctorVisible, catalog.resources, appointments])

    const columnOf = useCallback(
        (appointment: AppointmentInfoDto) => groupBy === "doctor" ? appointment.doctorId : appointment.resourceId,
        [groupBy],
    )

    const handleAppointmentClick = useCallback((appt: AppointmentInfoDto) => {
        setSelectedInfo(appt)
        openCreateAppointment(false)
        openAppointmentInfo(true)
    }, [])

    const handleSelectDate = (date: Date) => {
        setCursor(date);
        setView("day");
    };

    function openCreateAppointment(value: boolean) {
        if (value) {
            setOpenTransition(value)
            setIsOpenCreateAppointment(value)
        } else {
            setOpenTransition(false)
            setTimeout(() => {
                setIsOpenCreateAppointment(false)
            }, 500);
        }
    }

    function openAppointmentInfo(value: boolean) {
        if (value) {
            setOpenTransition(value)
            setIsOpenAppointmentInfo(value)
        } else {
            setOpenTransition(false)
            setTimeout(() => {
                setIsOpenAppointmentInfo(false)
            }, 500);
        }
    }

    return (
        <PageComponentBasic
            title="Agenda de Citas"
            description="Gestiona las citas de tus pacientes"
            renderHeader={
                <div className="ml-auto">
                    <ButtonApp
                        label="Nueva cita"
                        onClick={() => { setSelectedAppointment(null); openCreateAppointment(true); }} />
                </div>
            }
            renderMetrics={
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-3">
                    <DashboardCardV4 icon={<Calendar size={20} />} title="Total de Citas" value={`${stats?.total ?? 0}`} description="" color={COLOR_STYLES["blue"]} />
                    <DashboardCardV4 icon={<CalendarCheck size={20} />} title="Confirmadas" value={`${stats?.confirmed ?? 0}`} description="" color={COLOR_STYLES["emerald"]} />
                    <DashboardCardV4 icon={<Clock size={20} />} title="Pendientes" value={`${stats?.pending ?? 0}`} description="" color={COLOR_STYLES["amber"]} />
                    <DashboardCardV4 icon={<CalendarX size={20} />} title="Canceladas" value={`${stats?.cancelled ?? 0}`} description="" color={COLOR_STYLES["rose"]} />
                </div>
            }
        >
            <div className="flex flex-col bg-canvas">
                <div className="flex gap-4 items-start">
                    <aside className="w-72 shrink-0 flex flex-col gap-3">
                        <AgendaMiniCalendar selectedDate={cursor} onSelectDate={handleSelectDate} />
                        <AgendaFilters
                            doctors={doctorOptions.map((doctor) => ({ ...doctor, count: doctorCounts.get(doctor.id) ?? 0 }))}
                            isDoctorVisible={isDoctorVisible}
                            onToggleDoctor={toggleDoctor}
                            onSetAllDoctors={setAllDoctors}
                            types={catalog.types}
                            disabledTypeIds={disabledTypeIds}
                            onToggleType={toggleSet(setDisabledTypeIds)}
                            statuses={catalog.statuses}
                            disabledStatusIds={disabledStatusIds}
                            onToggleStatus={toggleSet(setDisabledStatusIds)}
                        />
                    </aside>

                    <div className="flex-1 min-w-0 bg-surface dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
                        <div className="flex flex-wrap items-center gap-3 p-4 border-b border-slate-200 dark:border-slate-700">
                            <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-0.5">
                                {(["day", "week", "month"] as ViewMode[]).map((m) => (
                                    <button
                                        key={m}
                                        onClick={() => setView(m)}
                                        className={`px-4 py-2 text-xs font-semibold rounded-xl transition ${view === m
                                            ? "bg-primary text-white dark:bg-slate-600 shadow-sm"
                                            : "text-slate-800 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                                            }`}
                                    >
                                        {m === "day" ? "Día" : m === "week" ? "Semana" : "Mes"}
                                    </button>
                                ))}
                            </div>

                            {view !== "month" && (
                                <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-0.5">
                                    {(["doctor", "resource"] as GroupBy[]).map((option) => (
                                        <button
                                            key={option}
                                            onClick={() => setGroupBy(option)}
                                            className={`px-3 py-2 text-xs font-semibold rounded-xl transition ${groupBy === option
                                                ? "bg-secondary text-secondary-foreground shadow-sm"
                                                : "text-slate-600 dark:text-slate-300"
                                                }`}
                                        >
                                            {option === "doctor" ? "Por doctor" : "Por recurso"}
                                        </button>
                                    ))}
                                </div>
                            )}

                            <div className="flex items-center gap-2 ml-auto">
                                <button onClick={() => navigate(-1)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition">
                                    <ChevronLeft size={18} />
                                </button>
                                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 min-w-45 text-center">
                                    {formatCursorLabel(view, cursor)}
                                </span>
                                <button onClick={() => navigate(1)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition">
                                    <ChevronRight size={18} />
                                </button>
                            </div>

                            <button
                                onClick={() => setCursor(new Date())}
                                className="px-3 py-1.5 text-xs font-semibold text-primary bg-primary/10 hover:bg-primary/20 rounded-lg transition"
                            >
                                Hoy
                            </button>
                        </div>

                        <div className="overflow-hidden rounded-lg m-4">
                            {view === "month" ? (
                                <MonthView cursor={cursor} appointments={visibleAppointments} onDateClick={(d) => { setCursor(d); setView("day") }} onAppointmentClick={handleAppointmentClick} />
                            ) : (
                                <ScheduleGrid
                                    days={days}
                                    appointments={visibleAppointments}
                                    columns={columns}
                                    columnOf={columnOf}
                                    workday={workday}
                                    now={now}
                                    loading={scheduleLoading}
                                    onAppointmentClick={handleAppointmentClick}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div
                className={`fixed top-0 right-0 h-full md:w-120 bg-white dark:bg-slate-800 shadow-2xl z-50 
                                transform transition-transform duration-500 ease-in-out 
                                ${openTransition ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                {isOpenCreateAppointment && <AppointmentCreate setIsOpen={(v) => { setOpenTransition(v); if (!v) setSelectedAppointment(null) }} itemParam={selectedAppointment ?? undefined} refetch={() => { refetchSchedule(); refetchStats() }} />}
                {isOpenAppointmentInfo && <AppointmentInfo setIsOpen={(v) => openAppointmentInfo(v)} itemParam={selectedInfo ?? undefined} refetch={() => { refetchSchedule(); refetchStats() }} onOpenEdit={()=> {setSelectedAppointment(selectedInfo); openCreateAppointment(true)}} />}
            </div>
        </PageComponentBasic>
    )
}
