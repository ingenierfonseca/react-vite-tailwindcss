import { useEffect, useMemo, useRef, useState } from "react";
import { useFormContext } from "react-hook-form";
import type { SessionPlanFormValues } from "../schemas/session-plan.schema";
import { ExchangeRateService } from "@/services/exchange-rate/exchangeRate.service";
import type { ExchangeRatesMap, PlanCurrencyInput } from "@/services/treatment-plan/treatmentPlan.type";
import { sumPlansEstimatedPrice, updatePlansConvertedPrices } from "../utils/sessionPlanHelpers";

type FetchExchangeRatesFn = (params: {
    fromCurrencyIds: number[];
    toCurrencyId: number;
}) => Promise<ExchangeRatesMap>;

const fetchLatestRates: FetchExchangeRatesFn = async ({ fromCurrencyIds, toCurrencyId }) => {
    if (fromCurrencyIds.length === 0) return {};
    const items = await ExchangeRateService.getLatestBatch(fromCurrencyIds, toCurrencyId);
    return Object.fromEntries(items.map((item) => [item.fromCurrencyId, item.rate]));
};

async function fetchRatesForPlans(
    sourceCurrencyIds: number[],
    targetCurrencyId: number,
    fetchExchangeRate: FetchExchangeRatesFn
): Promise<ExchangeRatesMap> {
    const uniqueSourceIds = Array.from(
        new Set(sourceCurrencyIds.filter((id) => Boolean(id) && id !== targetCurrencyId))
    );

    // Una sola petición para todas las monedas de origen.
    const rates = uniqueSourceIds.length > 0
        ? await fetchExchangeRate({ fromCurrencyIds: uniqueSourceIds, toCurrencyId: targetCurrencyId })
        : {};

    return {
        ...rates,
        [targetCurrencyId]: 1,
    };
}

// 2. Cálculo puro desacoplado de React
export function calculateConvertedPlansTotal(
    plans: PlanCurrencyInput[] = [],
    targetCurrencyId: number | undefined,
    exchangeRates: ExchangeRatesMap
): number {
    const rawTotal = plans.reduce((acc, item) => {
        // El monto original manda; totalEstimatedPrice es solo el respaldo.
        const originalAmount = Number(item.basePrice) || Number(item.convertedTotal) || 0;

        if (!item.originalCurrencyId || item.originalCurrencyId === targetCurrencyId) {
            return acc + originalAmount;
        }

        const rate = exchangeRates[item.originalCurrencyId];
        if (!rate) {
            return acc + (Number(item.convertedTotal) || 0);
        }

        return acc + originalAmount * rate;
    }, 0);

    return Number(rawTotal.toFixed(2));
}

export const usePaymentPlan = (fetchExchangeRate: FetchExchangeRatesFn = fetchLatestRates) => {
    const { watch, setValue, control } = useFormContext<SessionPlanFormValues>();

    const maxLength = 300;

    const financing = watch("financing");
    const currency = watch("currency");
    const plans = watch("plans") ?? [];
    const targetCurrencyId = watch("financing.currencyId");

    const [exchangeRates, setExchangeRates] = useState<ExchangeRatesMap>({});
    const [isLoadingRates, setIsLoadingRates] = useState(false);
    const [ratesError, setRatesError] = useState<unknown>(null);

    // Firma estable solo de los currencyId presentes en plans
    const sourceCurrencyIds = useMemo(
        () =>
            Array.from(
                new Set(
                    plans
                        .map((plan) => plan.originalCurrencyId)
                        .filter((id): id is number => Boolean(id))
                )
            ),
        [plans]
    );

    const currencySignature = useMemo(
        () => `${targetCurrencyId ?? ""}|${sourceCurrencyIds.join(",")}`,
        [targetCurrencyId, sourceCurrencyIds]
    );

    const previousTargetRef = useRef<number | undefined>(targetCurrencyId);

    // Las dependencias usan currencySignature: cambia exactamente cuando cambian la
    // moneda destino o las de origen, y evita re-ejecutar el efecto al actualizar la caché.
    useEffect(() => {
        let active = true;

        if (!targetCurrencyId) {
            previousTargetRef.current = targetCurrencyId;
            setExchangeRates({});
            setRatesError(null);
            setIsLoadingRates(false);
            return;
        }

        const targetChanged = previousTargetRef.current !== targetCurrencyId;
        previousTargetRef.current = targetCurrencyId;

        // Al cambiar la moneda destino, las tasas en caché ya no aplican.
        const cachedRates = targetChanged ? {} : exchangeRates;
        const missingIds = sourceCurrencyIds.filter(
            (id) => id !== targetCurrencyId && !cachedRates[id]
        );

        if (missingIds.length === 0) {
            setExchangeRates((prev) =>
                prev[targetCurrencyId] === 1 && !targetChanged
                    ? prev
                    : { ...cachedRates, [targetCurrencyId]: 1 }
            );
            setIsLoadingRates(false);
            return;
        }

        setIsLoadingRates(true);
        setRatesError(null);

        fetchRatesForPlans(missingIds, targetCurrencyId, fetchExchangeRate)
            .then((newRates) => {
                if (!active) return;
                setExchangeRates((prev) => ({
                    ...(targetChanged ? {} : prev),
                    ...newRates,
                    [targetCurrencyId]: 1,
                }));
            })
            .catch((error) => {
                if (!active) return;
                setRatesError(error);
            })
            .finally(() => {
                if (active) {
                    setIsLoadingRates(false);
                }
            });

        return () => {
            active = false;
        };
    }, [currencySignature, fetchExchangeRate]);

    /*const totalEstimatedPrice = useMemo(
        () => calculateConvertedPlansTotal(plans, targetCurrencyId, exchangeRates),
        [plans, targetCurrencyId, exchangeRates]
    );

    useEffect(() => {
        setValue("financing.totalEstimatedPrice", totalEstimatedPrice, {
            shouldDirty: true,
            shouldValidate: false,
        });
    }, [totalEstimatedPrice, setValue]);*/

    useEffect(() => {
        if (!plans.length || !targetCurrencyId) return;

        const updatedPlans = updatePlansConvertedPrices(
            plans,
            targetCurrencyId,
            exchangeRates
        );

        // Evita bucles infinitos si ningún totalEstimatedPrice cambió
        const hasAnyPlanChanged = updatedPlans.some(
            (updated, idx) =>
                Number(plans[idx]?.convertedTotal) !== Number(updated.convertedTotal)
        );

        if (hasAnyPlanChanged) {
            setValue("plans", updatedPlans as SessionPlanFormValues["plans"], {
                shouldDirty: true,
                shouldValidate: false,
            });
        }

        const finalTotal = sumPlansEstimatedPrice(updatedPlans);
        setValue("financing.totalEstimatedPrice", finalTotal, {
            shouldDirty: true,
            shouldValidate: false,
        });
    }, [plans, targetCurrencyId, exchangeRates, setValue]);

    return {
        control,
        //totalEstimatedPrice,
        exchangeRates,
        isLoadingRates,
        ratesError,
        maxLength,
        currency,
        financing,
        watch,
        setValue
    };
};