import { AvatarInfoXS } from "@/shared/components/commons/AvatarInfo";
import { useState } from "react";

type ChipColor = "blue" | "emerald" | "amber" | "violet" | "rose" | "cyan";

const CHIP_STYLES: Record<ChipColor, { badge: string; dot: string }> = {
    blue: { badge: "bg-blue-50 text-blue-700 border-blue-300", dot: "bg-blue-600" },
    emerald: { badge: "bg-emerald-50 text-emerald-700 border-emerald-300", dot: "bg-emerald-600" },
    amber: { badge: "bg-amber-50 text-amber-800 border-amber-300", dot: "bg-amber-600" },
    violet: { badge: "bg-violet-50 text-violet-700 border-violet-300", dot: "bg-violet-600" },
    rose: { badge: "bg-rose-50 text-rose-700 border-rose-300", dot: "bg-rose-600" },
    cyan: { badge: "bg-cyan-50 text-cyan-800 border-cyan-300", dot: "bg-cyan-600" },
};

const CHIP_COLORS = Object.keys(CHIP_STYLES) as ChipColor[];

function chipColorFor(id: number): ChipColor {
    return CHIP_COLORS[Math.abs(id * 2654435761) % CHIP_COLORS.length];
}

interface CatalogItem {
    id: number;
    name: string;
}

interface AgendaFiltersProps {
    doctors: Array<CatalogItem & { count: number }>;
    isDoctorVisible: (doctorId: number) => boolean;
    onToggleDoctor: (doctorId: number) => void;
    onSetAllDoctors: (visible: boolean) => void;
    types: CatalogItem[];
    disabledTypeIds: Set<number>;
    onToggleType: (typeId: number) => void;
    statuses: CatalogItem[];
    disabledStatusIds: Set<number>;
    onToggleStatus: (statusId: number) => void;
}

export default function AgendaFilters({
    doctors, isDoctorVisible, onToggleDoctor, onSetAllDoctors,
    types, disabledTypeIds, onToggleType,
    statuses, disabledStatusIds, onToggleStatus
}: AgendaFiltersProps) {
    const [tab, setTab] = useState<"types" | "status">("types");

    const visibleCount = doctors.filter((doctor) => isDoctorVisible(doctor.id)).length;

    const renderChips = (items: CatalogItem[], disabled: Set<number>, onToggle: (id: number) => void) => (
        <div className="flex flex-wrap gap-2 mt-3">
            {items.map((item) => {
                const isDisabled = disabled.has(item.id);
                const style = CHIP_STYLES[chipColorFor(item.id)];
                return (
                    <button
                        key={item.id}
                        type="button"
                        aria-pressed={!isDisabled}
                        onClick={() => onToggle(item.id)}
                        className={`flex items-center gap-2 w-fit text-xs font-medium px-2 py-1 rounded-full border transition
                            ${style.badge} ${isDisabled ? "opacity-40 line-through" : ""} cursor-pointer`}
                    >
                        <span className={`h-2 w-2 rounded-full ${style.dot}`} />
                        {item.name}
                    </button>
                );
            })}
            {items.length === 0 && <p className="text-xs text-ink-muted">Sin elementos en el catálogo.</p>}
        </div>
    );

    return (
        <div className="bg-surface rounded-2xl border border-border p-3 flex flex-col gap-4">
            <section>
                <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-ink">Doctores</p>
                    <div className="flex gap-2 text-xs text-primary dark:text-primary-dark">
                        <button type="button" onClick={() => onSetAllDoctors(true)} className="hover:underline">Todos</button>
                        <span className="text-ink-muted">/</span>
                        <button type="button" onClick={() => onSetAllDoctors(false)} className="hover:underline">Ninguno</button>
                    </div>
                </div>
                <p className="text-xs text-ink-muted">{visibleCount} de {doctors.length} visibles · citas en el rango</p>

                <ul className="mt-2 max-h-56 overflow-y-auto flex flex-col pr-1">
                    {doctors.map((doctor) => (
                        <li key={doctor.id}>
                            <label className="flex items-center rounded-lg px-2 justify-between hover:bg-slate-50 dark:hover:bg-slate-700/50">
                                <div className="flex gap-1">
                                    <input
                                    type="checkbox"
                                    className="accent-primary dark:accent-primary-dark cursor-pointer"
                                    checked={isDoctorVisible(doctor.id)}
                                    onChange={() => onToggleDoctor(doctor.id)}
                                    />
                                    <AvatarInfoXS
                                        firstName={doctor.name}
                                    />
                                </div>
                                <span className="text-xs font-semibold rounded-full bg-primary/10 text-primary px-2 py-0.5 dark:bg-primary-dark dark:text-primary-foreground">
                                    {doctor.count} {/*doctor.count === 1 ? "cita" : "citas"*/}
                                </span>
                            </label>
                        </li>
                    ))}
                    {doctors.length === 0 && <p className="text-xs text-ink-muted">No hay doctores registrados.</p>}
                </ul>
            </section>

            <section>
                <div className="flex bg-surface-muted p-1 rounded-full w-fit">
                    <button
                        type="button"
                        onClick={() => setTab("types")}
                        className={`${tab === "types" ? "bg-secondary text-secondary-foreground dark:bg-primary-dark" : ""} text-sm px-3 py-1 rounded-full`}
                    >
                        Tipos
                    </button>
                    <button
                        type="button"
                        onClick={() => setTab("status")}
                        className={`${tab === "status" ? "bg-secondary text-secondary-foreground dark:bg-primary-dark" : ""} text-sm px-3 py-1 rounded-full`}
                    >
                        Estados
                    </button>
                </div>

                <div hidden={tab !== "types"}>{renderChips(types, disabledTypeIds, onToggleType)}</div>
                <div hidden={tab !== "status"}>{renderChips(statuses, disabledStatusIds, onToggleStatus)}</div>
            </section>
        </div>
    );
}
