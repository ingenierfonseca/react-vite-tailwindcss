import { AppointmentStatus, AppointmentStatusLabels } from "@/features/general-catalogs/domain/entities/appointment.types";

export const TRANSITIONS: Record<number, number[]> = {
    [AppointmentStatus.PENDING]: [AppointmentStatus.CONFIRMED, AppointmentStatus.CANCELLED, AppointmentStatus.RESCHEDULED],
    [AppointmentStatus.CONFIRMED]: [AppointmentStatus.IN_PROGRESS, AppointmentStatus.CANCELLED, AppointmentStatus.NO_SHOW, AppointmentStatus.RESCHEDULED],
    [AppointmentStatus.IN_PROGRESS]: [AppointmentStatus.COMPLETED, AppointmentStatus.CANCELLED, AppointmentStatus.NO_SHOW],
    [AppointmentStatus.COMPLETED]: [],
    [AppointmentStatus.CANCELLED]: [],
    [AppointmentStatus.NO_SHOW]: [],
    [AppointmentStatus.RESCHEDULED]: [AppointmentStatus.PENDING, AppointmentStatus.CANCELLED],
};

export const TERMINAL_STATUSES: number[] = [
    AppointmentStatus.COMPLETED,
    AppointmentStatus.CANCELLED,
    AppointmentStatus.NO_SHOW,
];

export const PROGRESS_STEPS: number[] = [
    AppointmentStatus.PENDING,
    AppointmentStatus.CONFIRMED,
    AppointmentStatus.IN_PROGRESS,
    AppointmentStatus.COMPLETED,
];

export const PRIMARY_ACTIONS: Record<number, { statusId: number; label: string }> = {
    [AppointmentStatus.PENDING]: { statusId: AppointmentStatus.CONFIRMED, label: "Confirmar" },
    [AppointmentStatus.CONFIRMED]: { statusId: AppointmentStatus.IN_PROGRESS, label: "Iniciar atención" },
    [AppointmentStatus.IN_PROGRESS]: { statusId: AppointmentStatus.COMPLETED, label: "Completar" },
    [AppointmentStatus.RESCHEDULED]: { statusId: AppointmentStatus.PENDING, label: "Volver a pendiente" },
};

export const SECONDARY_LABELS: Record<number, string> = {
    [AppointmentStatus.CANCELLED]: "Cancelar cita",
    [AppointmentStatus.NO_SHOW]: "No presentado",
    [AppointmentStatus.RESCHEDULED]: "Editar",
};

export function isTerminalStatus(statusId: number): boolean {
    return TERMINAL_STATUSES.includes(statusId);
}

export function canTransition(from: number, to: number): boolean {
    return TRANSITIONS[from]?.includes(to) ?? false;
}

export function statusLabel(statusId: number): string {
    return AppointmentStatusLabels[statusId as keyof typeof AppointmentStatusLabels] ?? "Desconocido";
}
