import { CurrencyService } from "@/features/general-catalogs/infrastructure/services/currency.service";
import { useCatalog } from "../../../../../shared/hooks/useCatalog";
import type { Currency } from "../../../domain/entities/currency.type";

export const useCurrencies = () => {
    const { setItem, ...rest } = useCatalog<Currency>({
        fetchFn: CurrencyService.get
    });

    const resetItem = () => {
        setItem({
            id: 0, name: "", code: "", symbol: ""
        });
    };

    return { resetItem, setItem, ...rest };
};
