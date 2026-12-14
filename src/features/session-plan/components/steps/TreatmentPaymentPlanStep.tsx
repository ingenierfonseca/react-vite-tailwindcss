import { Card } from "@/shared/components/ui/card";
import { Controller } from "react-hook-form";
import NumberInputApp from "@/shared/components/commons/NumberInputApp";
import { Checkbox, CircularProgress, FormControlLabel, InputAdornment, TextField } from "@mui/material";
import { PaginatedAutocomplete } from "@/shared/components/pagination-data/PaginatedAutocomplete";
import { formatNumber } from "@/shared/utils/number.util";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { PaymentTermService } from "@/services/paymentTerm/paymentTerm.service";
import { CurrencyService } from "@/features/general-catalogs/infrastructure/services/currency.service";
import { usePaymentPlan } from "../../hooks/usePaymentPlan";

export default function TreatmentPaymentPlanStep() {
    const {
        currency,
        maxLength,
        financing,
        setValue,
        control,
        isLoadingRates,
    } = usePaymentPlan()

    return (
        <div className="w-full min-w-full shrink-0 basis-full p-1">
            <Card className="w-full">
                <div className="p-4 flex flex-col space-y-6">
                    <div>
                        <p className="text-2xl font-medium  mt-3">Plan de pago</p>
                        <p className="text-ink-muted mb-3">Selecciona y configura los detalles</p>
                        {/*<p className="text-lg mb-3  wrap-break-word">{plan?.name}</p>*/}
                    </div>
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
                        <Controller
                            control={control}
                            name="financing.startDate"
                            render={({ field }) => (
                                <DatePicker
                                    className="min-w-0"
                                    label="Fecha de inicio"
                                    value={financing?.startDate ? dayjs(financing.startDate) : null}
                                    onChange={(val) => field.onChange(val ? val.toISOString() : "")}
                                    disabled={true}
                                />
                            )}
                        />

                        <Controller
                            control={control}
                            name="financing.endDate"
                            render={({ field }) => (
                                <DatePicker
                                    className="flex-1"
                                    label="Fecha de fin"
                                    value={financing?.endDate ? dayjs(financing.endDate) : null}
                                    onChange={(val) => field.onChange(val ? val.toISOString() : "")}
                                />
                            )}
                        />

                        <Controller
                            control={control}
                            name="financing.currencyId"
                            render={({ field }) => (
                                <PaginatedAutocomplete
                                    label="Moneda"
                                    value={financing.currencyId}
                                    onChange={(value, item) => {
                                        field.onChange(value??0)
                                        setValue("currency", item!)
                                    }}
                                    fetchData={CurrencyService.get}
                                    getValue={(item) => item.id}
                                    getLabel={(item) => `${item.symbol}-${item.name.trim()}`}
                                />
                            )}
                        />

                        <TextField
                            className="flex-1"
                            label="Precio estimado"
                            variant="outlined"
                            value={`${currency?.symbol ?? ""} ${formatNumber(financing?.totalEstimatedPrice) ?? '0'}`}
                            slotProps={{
                                inputLabel: { shrink: true },
                                input: isLoadingRates
                                    ? {
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <CircularProgress size={16} aria-label="Recalculando tipo de cambio" />
                                            </InputAdornment>
                                        ),
                                    }
                                    : undefined,
                            }}
                            disabled={true}
                        />

                        <Controller
                            control={control}
                            name="financing.paymentTermId"
                            render={({ field }) => (
                                <PaginatedAutocomplete
                                    label="Terminos de Pago"
                                    value={financing.paymentTermId}
                                    onChange={(value, item) => {
                                        field.onChange(value??0)
                                        setValue("paymentTerm", item!)
                                    }}
                                    fetchData={PaymentTermService.get}
                                    getValue={(item) => item.id}
                                    getLabel={(item) => item.name.trim()}
                                />
                            )}
                        />

                        <Controller
                            control={control}
                            name="financing.isFinanced"
                            render={({ field }) => (
                                <FormControlLabel
                                    label="Requiere pago inicial"
                                    className="text-ink-muted"
                                    control={
                                        <Checkbox className="dark:text-primary-dark!"
                                            checked={financing.isFinanced}
                                            onChange={(e) => field.onChange(e.target.checked)}
                                        />
                                    }
                                />
                            )}
                        />

                        {financing.isFinanced && (
                            <Controller
                                control={control}
                                name="financing.downPayment"
                                render={({ field }) => (
                                    <NumberInputApp
                                        title="Monto del pago inicial"
                                        value={financing.downPayment}
                                        onChange={(value) => field.onChange(value)}
                                        shrink={true}
                                    />
                                )}
                            />
                        )}
                    </div>

                    <div className="flex flex-col mb-3">
                        <p className="text-2xl font-medium ">Notas del plan</p>
                        <p className="text-lg text-ink-muted mb-3">Observaciones adicionales sobre el plan de tratamiento</p>
                        <TextField
                            id="outlined-multiline-flexible"
                            label="Notas del plan"
                            multiline
                            rows={4}
                            value={financing.comments ?? ""}
                            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
                                if (e.target.value.length <= maxLength) {
                                    setValue("financing", { ...financing, comments: e.target.value })
                                }
                            }}
                            helperText={`${financing.comments.length}/${maxLength}`}
                            slotProps={{
                                input: {
                                    inputProps: {
                                        maxLength: maxLength,
                                    },
                                },
                            }}
                        />
                    </div>
                </div>
            </Card>
        </div>
    )
}