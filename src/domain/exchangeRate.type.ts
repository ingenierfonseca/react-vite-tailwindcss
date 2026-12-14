import type { Currency } from "../features/general-catalogs/domain/entities/currency.type"

export interface ExchangeRate {
    id: number
    fromCurrencyId: number
    toCurrencyId: number
    rate: number
    date: string
    fromCurrency?: Currency
    toCurrency?: Currency
    isActive: boolean
}

export interface ExchangeRateBatchItem {
    fromCurrencyId: number
    toCurrencyId: number
    rate: number
}
