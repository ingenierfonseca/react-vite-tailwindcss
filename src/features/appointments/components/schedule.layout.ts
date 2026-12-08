import type { AppointmentInfoDto } from "@/features/general-catalogs/domain/entities/appointment.types";

export const HOUR_HEIGHT = 80;
export const MIN_BLOCK_HEIGHT = 28;
const FALLBACK_START = "08:00";
const FALLBACK_END = "18:00";

export interface Workday {
    startMinutes: number;
    endMinutes: number;
}

export interface PositionedAppointment {
    appointment: AppointmentInfoDto;
    top: number;
    height: number;
    lane: number;
    laneCount: number;
    outsideWorkday: boolean;
}

export function toLocalDateKey(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

export function timeToMinutes(time: string): number {
    const [hours, minutes] = time.split(":").map(Number);
    return (hours || 0) * 60 + (minutes || 0);
}

export function minutesToLabel(totalMinutes: number): string {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export function toWorkday(start?: string | null, end?: string | null): Workday {
    const startMinutes = timeToMinutes(start || FALLBACK_START);
    const endMinutes = timeToMinutes(end || FALLBACK_END);
    return endMinutes > startMinutes
        ? { startMinutes, endMinutes }
        : { startMinutes: timeToMinutes(FALLBACK_START), endMinutes: timeToMinutes(FALLBACK_END) };
}

export function workdayHeight(workday: Workday): number {
    return ((workday.endMinutes - workday.startMinutes) / 60) * HOUR_HEIGHT;
}

export function minutesToTop(minutes: number, workday: Workday): number {
    return ((minutes - workday.startMinutes) / 60) * HOUR_HEIGHT;
}

export function hourMarks(workday: Workday): number[] {
    const marks: number[] = [];
    for (let minutes = workday.startMinutes; minutes < workday.endMinutes; minutes += 60) {
        marks.push(minutes);
    }
    return marks;
}

/**
 * Coloca las citas de una columna. Cada cita ocupa exactamente su rango de minutos,
 * aunque cruce horas. Las citas que se solapan se reparten en carriles (lanes).
 */
export function layoutColumn(appointments: AppointmentInfoDto[], workday: Workday): PositionedAppointment[] {
    type Item = {
        appointment: AppointmentInfoDto;
        start: number;
        end: number;
        outsideWorkday: boolean;
        lane: number;
    };

    const items: Item[] = appointments.map((appointment) => {
        const rawStart = timeToMinutes(appointment.startTime);
        const rawEnd = Math.max(timeToMinutes(appointment.endTime), rawStart + 15);
        const start = Math.min(Math.max(rawStart, workday.startMinutes), workday.endMinutes - 15);
        const end = Math.min(Math.max(rawEnd, start + 15), workday.endMinutes);
        return {
            appointment,
            start,
            end,
            outsideWorkday: rawStart < workday.startMinutes || rawEnd > workday.endMinutes,
            lane: 0,
        };
    });

    items.sort((a, b) => a.start - b.start || b.end - a.end);

    const groups: Item[][] = [];
    let current: Item[] = [];
    let currentEnd = Number.NEGATIVE_INFINITY;
    for (const item of items) {
        if (current.length && item.start >= currentEnd) {
            groups.push(current);
            current = [];
            currentEnd = Number.NEGATIVE_INFINITY;
        }
        current.push(item);
        currentEnd = Math.max(currentEnd, item.end);
    }
    if (current.length) groups.push(current);

    const positioned: PositionedAppointment[] = [];
    for (const group of groups) {
        const laneEnds: number[] = [];
        for (const item of group) {
            let lane = laneEnds.findIndex((end) => end <= item.start);
            if (lane === -1) {
                lane = laneEnds.length;
                laneEnds.push(item.end);
            } else {
                laneEnds[lane] = item.end;
            }
            item.lane = lane;
        }
        for (const item of group) {
            positioned.push({
                appointment: item.appointment,
                top: minutesToTop(item.start, workday),
                height: Math.max(minutesToTop(item.end, workday) - minutesToTop(item.start, workday), MIN_BLOCK_HEIGHT),
                lane: item.lane,
                laneCount: laneEnds.length,
                outsideWorkday: item.outsideWorkday,
            });
        }
    }
    return positioned;
}

export function nowMinutes(now: Date): number {
    return now.getHours() * 60 + now.getMinutes();
}

export function isInProgress(appointment: AppointmentInfoDto, todayKey: string, now: Date): boolean {
    if (appointment.date !== todayKey) return false;
    const current = nowMinutes(now);
    return timeToMinutes(appointment.startTime) <= current && current < timeToMinutes(appointment.endTime);
}

export function countByDoctor(appointments: AppointmentInfoDto[]): Map<number, number> {
    const counts = new Map<number, number>();
    for (const appointment of appointments) {
        counts.set(appointment.doctorId, (counts.get(appointment.doctorId) ?? 0) + 1);
    }
    return counts;
}

export interface AgendaFilterState {
    disabledStatusIds: Set<number>;
    disabledTypeIds: Set<number>;
    isDoctorVisible: (doctorId: number) => boolean;
}

export function applyAgendaFilters(appointments: AppointmentInfoDto[], filters: AgendaFilterState): AppointmentInfoDto[] {
    return appointments.filter((appointment) =>
        filters.isDoctorVisible(appointment.doctorId) &&
        !filters.disabledStatusIds.has(appointment.statusId) &&
        !filters.disabledTypeIds.has(appointment.appointmentTypeId)
    );
}
