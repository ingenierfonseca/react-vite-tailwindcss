import { ChevronLeft, ChevronRight } from "lucide-react";
import { toLocalDateKey } from "./schedule.layout";
import type { AppointmentInfoDto } from "@/features/general-catalogs/domain/entities/appointment.types";

const WEEKDAY_LABELS = ["D", "L", "M", "M", "J", "V", "S"];

interface AgendaMiniCalendarProps {
    appointments: AppointmentInfoDto[]
    selectedDate: Date;
    onSelectDate: (date: Date) => void;
}

export default function AgendaMiniCalendar({ appointments, selectedDate, onSelectDate }: AgendaMiniCalendarProps) {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstWeekday = new Date(year, month, 1).getDay();

    const appointmentsByDate = new Map<string, AppointmentInfoDto[]>()
    for (const a of appointments) {
        if (!appointmentsByDate.has(a.date)) appointmentsByDate.set(a.date, [])
        appointmentsByDate.get(a.date)!.push(a)
    }

    const weekStart = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate() - selectedDate.getDay());
    const weekKeys = new Set(Array.from({ length: 7 }, (_, index) => {
        const day = new Date(weekStart);
        day.setDate(weekStart.getDate() + index);
        return toLocalDateKey(day);
    }));

    const selectedKey = toLocalDateKey(selectedDate);
    const todayKey = toLocalDateKey(new Date());

    const cells: (Date | null)[] = [
        ...Array.from({ length: firstWeekday }, () => null),
        ...Array.from({ length: daysInMonth }, (_, index) => new Date(year, month, index + 1)),
    ];
    while (cells.length % 7 !== 0) cells.push(null);

    const changeMonth = (offset: number) => {
        const target = new Date(year, month + offset, 1);
        const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
        onSelectDate(new Date(target.getFullYear(), target.getMonth(), Math.min(selectedDate.getDate(), lastDay)));
    };

    return (
        <div className="bg-surface rounded-2xl border border-border p-3">
            <div className="flex items-center justify-between mb-2">
                <button type="button" onClick={() => changeMonth(-1)} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-ink-muted" aria-label="Mes anterior">
                    <ChevronLeft size={16} />
                </button>
                <p className="text-sm font-semibold capitalize text-ink">
                    {selectedDate.toLocaleDateString("es-ES", { month: "long", year: "numeric" })}
                </p>
                <button type="button" onClick={() => changeMonth(1)} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-ink-muted" aria-label="Mes siguiente">
                    <ChevronRight size={16} />
                </button>
            </div>

            <div className="grid grid-cols-7 gap-y-1 text-center">
                {WEEKDAY_LABELS.map((label, index) => (
                    <span key={index} className="text-[11px] font-semibold text-ink-muted">{label}</span>
                ))}

                {cells.map((date, index) => {
                    if (!date) return <span key={`empty-${index}`} />;

                    const key = toLocalDateKey(date);
                    const isSelected = key === selectedKey;
                    const inSelectedWeek = weekKeys.has(key);
                    const isToday = key === todayKey;

                    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
                    const dayAppts = appointmentsByDate.get(dateStr) ?? []

                    return (
                        <button
                            key={key}
                            type="button"
                            onClick={() => onSelectDate(date)}
                            aria-pressed={isSelected}
                            className={`relative h-8 mx-0.5 text-xs rounded-md transition
                                ${isSelected ? "font-bold bg-primary text-primary-foreground dark:bg-primary-dark" : inSelectedWeek ? "bg-primary/15 dark:bg-surface-muted text-primary dark:text-ink-muted font-semibold" : "text-ink-muted hover:bg-surface-muted"}`}
                        >
                            {date.getDate()}
                            {isToday && !isSelected && <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 size-1 rounded-full bg-red-500" />}
                            {dayAppts.length > 0 && (
                                <div className={`h-0.5 mx-2 ${isSelected ? 'bg-primary-foreground' : 'bg-primary dark:bg-primary-foreground'}`}/>
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
