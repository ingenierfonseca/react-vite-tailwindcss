import { Globe } from "lucide-react";
import DropDownApp from "@/shared/components/commons/DropDownApp";
import NumberInputApp from "@/shared/components/commons/NumberInputApp";
import TextFieldApp from "@/shared/components/commons/TextFieldApp";
import type { DropDownAppModel } from "@/domain/dropdownapp.type";
import type { CompanyCatalogs } from "../domain/company-catalogs";
import type { CompanyRegion, CompanySettings } from "../domain/company-settings";

interface RegionCurrencyProps {
    draft: CompanySettings
    canEdit: boolean
    visible: boolean
    catalogs: CompanyCatalogs | undefined
    updateRegion: (patch: Partial<CompanyRegion>) => void
}

const formatUtcOffset = (minutes: number) => {
    const sign = minutes < 0 ? "-" : "+";
    const absolute = Math.abs(minutes);
    const hours = String(Math.floor(absolute / 60)).padStart(2, "0");
    const rest = String(absolute % 60).padStart(2, "0");
    return `UTC${sign}${hours}:${rest}`;
};

export default function RegionCurrency({ draft, canEdit, visible, catalogs, updateRegion }: RegionCurrencyProps) {
    const { region } = draft;

    if (!catalogs) {
        return (
            <div hidden={!visible} className="flex-1 p-3 text-sm text-ink-muted">
                Cargando catálogos...
            </div>
        );
    }

    const dateFormatOptions: DropDownAppModel[] = catalogs.dateFormats.map((item) => ({
        id: item.id,
        value: `${item.pattern} · ejemplo ${item.example}`,
    }));
    const timeZoneOptions: DropDownAppModel[] = catalogs.timeZones.map((item) => ({
        id: item.id,
        value: `${item.displayName} (${formatUtcOffset(item.utcOffsetMinutes)})`,
    }));
    const currencyOptions: DropDownAppModel[] = catalogs.currencies.map((item) => ({
        id: item.id,
        value: `${item.code ? `${item.code} · ` : ""}${item.name} (${item.symbol})`,
    }));
    const monthOptions: DropDownAppModel[] = catalogs.months.map((item) => ({ id: item.id, value: item.name }));
    const selectedMonth = catalogs.months.find((item) => item.id === region.financialYearStartMonthId);
    const maxDay = selectedMonth?.maxDays ?? 31;

    const updateWorkday = (patch: { workdayStartTime?: string; workdayEndTime?: string }) => {
        const toMinutes = (time: string) => {
            const [hours, minutes] = time.split(":").map(Number);
            return Number.isNaN(hours) || Number.isNaN(minutes) ? 0 : hours * 60 + minutes;
        };
        const start = patch.workdayStartTime ?? region.workdayStartTime;
        const end = patch.workdayEndTime ?? region.workdayEndTime;
        const hours = Math.max(toMinutes(end) - toMinutes(start), 0) / 60;
        updateRegion({ ...patch, workingHoursPerDay: Number(hours.toFixed(2)) });
    };

    const toggleWorkingDay = (dayId: number) => {
        const isSelected = region.workingDayIds.includes(dayId);
        const next = isSelected
            ? region.workingDayIds.filter((id) => id !== dayId)
            : [...region.workingDayIds, dayId];
        updateRegion({ workingDayIds: next.sort((a, b) => a - b) });
    };

    return (
        <div hidden={!visible} className="flex-1 flex flex-col p-3 gap-4 bg-surface rounded-lg border border-border">
            <div className="flex flex-col gap-1 pb-4 border-b border-border">
                <div className="px-2 border-l-4 border-accent text-sm text-ink font-bold flex items-center gap-2">
                    <Globe className="size-4" /> Región y moneda
                </div>
                <p className="text-xs text-ink-muted">
                    Formatos y valores por defecto que usará la aplicación en fechas, horas, montos y calendario.
                </p>
            </div>

            <section className="grid gap-4 sm:grid-cols-2">
                <DropDownApp
                    title="Formato de fecha"
                    data={dateFormatOptions}
                    value={region.dateFormatId ?? ""}
                    disabled={!canEdit}
                    className="w-full"
                    onChange={(value) => updateRegion({ dateFormatId: Number(value) })} />
                <DropDownApp
                    title="Zona horaria"
                    data={timeZoneOptions}
                    value={region.timeZoneId ?? ""}
                    disabled={!canEdit}
                    className="w-full"
                    onChange={(value) => updateRegion({ timeZoneId: Number(value) })} />
                <DropDownApp
                    title="Moneda"
                    data={currencyOptions}
                    value={region.currencyId ?? ""}
                    disabled={!canEdit}
                    className="w-full"
                    onChange={(value) => updateRegion({ currencyId: Number(value) })} />
            </section>

            <section>
                <p className="text-ink text-sm font-bold mb-3">Año financiero</p>
                <div className="grid gap-4 sm:grid-cols-2">
                    <DropDownApp
                        title="Mes de inicio"
                        data={monthOptions}
                        value={region.financialYearStartMonthId ?? ""}
                        disabled={!canEdit}
                        className="w-full"
                        onChange={(value) => {
                            const monthId = Number(value);
                            const month = catalogs.months.find((item) => item.id === monthId);
                            updateRegion({
                                financialYearStartMonthId: monthId,
                                financialYearStartDay: Math.min(region.financialYearStartDay, month?.maxDays ?? 31),
                            });
                        }} />
                    <NumberInputApp
                        title={`Día de inicio (1 a ${maxDay})`}
                        value={region.financialYearStartDay}
                        min={1}
                        max={maxDay}
                        shrink
                        disabled={!canEdit}
                        className="w-full"
                        onChange={(value) => updateRegion({ financialYearStartDay: value })} />
                </div>
            </section>

            <section>
                <p className="text-ink text-sm font-bold mb-3">Jornada laboral</p>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Días laborables">
                    {catalogs.weekDays.map((day) => {
                        const selected = region.workingDayIds.includes(day.id);
                        return (
                            <button
                                key={day.id}
                                type="button"
                                disabled={!canEdit}
                                aria-pressed={selected}
                                onClick={() => toggleWorkingDay(day.id)}
                                className={`rounded-lg border px-3 h-8 text-xs font-bold disabled:opacity-50 ${selected ? "border-primary bg-primary/10 text-primary dark:bg-primary dark:text-primary-foreground" : "border-border bg-surface"}`}
                            >
                                {day.name}
                            </button>
                        );
                    })}
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    <TextFieldApp
                        label="Hora de inicio"
                        type="time"
                        value={region.workdayStartTime}
                        disabled={!canEdit}
                        onChange={(workdayStartTime) => updateWorkday({ workdayStartTime })} />
                    <TextFieldApp
                        label="Hora de fin"
                        type="time"
                        value={region.workdayEndTime}
                        disabled={!canEdit}
                        onChange={(workdayEndTime) => updateWorkday({ workdayEndTime })} />
                    <NumberInputApp
                        title="Horas por día (calculadas)"
                        value={region.workingHoursPerDay}
                        shrink
                        disabled
                        className="w-full"
                        onChange={() => {}} />
                </div>
            </section>
        </div>
    )
}
