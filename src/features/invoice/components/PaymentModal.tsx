import { toast } from "react-toastify";
import Modal from "@/shared/components/commons/Modal";
import NumberInputApp from "@/shared/components/commons/NumberInputApp";
import TextFieldApp from "@/shared/components/commons/TextFieldApp";
import type { Payment } from "../../../services/payment/payment.type";
import DropDownApp from "@/shared/components/commons/DropDownApp";
import type { CustomerInvoiceDTO } from "../../../services/invoice/customerinvoice.dto.type";
import { useQuickPayment } from "../hooks/quickPayment.hook";
import { useEffect, useState } from "react";
import type { InvoiceInfoDTO } from "../../../services/invoice/invoice.types";
import { formatNumber } from "@/shared/utils/number.util";
import { Banknote, CreditCard, Landmark, Printer } from "lucide-react";
import { PaymentService } from "../../../services/payment/payment.service";
import { InvoiceStatus, PaymentTypes } from "../state/state";
import type { DropDownAppModel } from "@/domain/dropdownapp.type";
import { AvatarInfoSmall } from "@/shared/components/commons/AvatarInfo";
import { ASSETS_URLS } from "@/config/constants";
import BadgeApp from "@/shared/components/commons/BadgeApp";

const transactionTypes: DropDownAppModel[] = [
    //{ id: 1, value: "Abono" },
    { id: 2, value: "Pago de factura" }
]

const moneys: DropDownAppModel[] = [
    { id: 1, value: 'C$' },
    { id: 2, value: '$' }
]

interface PaymentModalProps {
    id: number
    customer: CustomerInvoiceDTO,
    isModalOpen: boolean,
    setIsModalOpen: (value: boolean) => void,
    setPaymentId: (value: number) => void
    onClick: () => void,
}

export default function PaymentModal({ id, customer, isModalOpen, setIsModalOpen, setPaymentId, onClick }: PaymentModalProps) {
    const { 
        invoiceData,
        invoice,
        payment,
        transactionId,
        onUpdateField,
        setCustomer,
        setPayment,
        setInvoice,
        setTransactionId,
        registerPayment
    } = useQuickPayment();
    const [disabled, setDisabled] = useState(id !== 0)

    useEffect(() => {
        if (id === 0) {
            setPayment({id: 0, amount: 0, currencyId: 0, customerId: customer.id, invoiceId: 0, paymentTypeId: 0})
            setDisabled(false)
            return
        }
        
        setDisabled(true)

        PaymentService.find(id).then(item => {
            setPayment(item)
        })
    }, [id]);

    useEffect(() => {
        if (customer) {
            setCustomer(customer);
        }
    }, [customer, setCustomer]);

    const resetFields = () => {
        onUpdateField("invoiceId", 0);
        onUpdateField("amount", 0);
        setInvoice(undefined);
    }

    const avatarUrl = (avatar: string) => (
        avatar && !avatar.includes("null")
            ? `${ASSETS_URLS.avatars}${avatar}`
            : undefined
    );

    return (
        <Modal isOpen={isModalOpen}
            onClose={() => {
                resetFields();
                setIsModalOpen(false);
            }}
            icon={<CreditCard className="text-primary-foreground" size={30} />}
            title="Registrar pago"
            description="Se aplica a una factura · actualiza su estado al instante"
            disabled={disabled}
            textBtnConfirm="Registrar pago"
            clickBtnConfirm={async () => {
                if (validateFields(transactionId, payment, invoice!, customer)) {
                    const { success, paymentId, error: apiError } = await registerPayment();
                    if (!success) {
                        toast.error("Error al registrar el pago: " + (apiError?.message || "Error desconocido"));
                    } else {
                        onClick()
                        setPaymentId(paymentId!)
                        setDisabled(true)
                    }
                }
            }}
            foot={disabled ? Foot() : <div />}>
            <div className="flex gap-3">
                <fieldset className="flex-1 flex flex-col p-2 gap-3">
                    <div className="flex flex-col gap-1">
                        <span className="text-xs text-ink font-bold">Tipo de transacción</span>
                        <DropDownApp
                            title="Tipo de transacción"
                            data={transactionTypes}
                            value={transactionId}
                            onChange={(val) => setTransactionId(Number(val))}
                            disabled={disabled} />
                    </div>

                    {transactionId === 2 && invoiceData && invoiceData.length > 0 && (
                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-ink font-bold">Factura</span>
                            <DropDownApp
                                title="Factura"
                                data={invoiceData.filter(i => { return id !== 0 || (i.statusId === InvoiceStatus.PENDING || i.statusId === InvoiceStatus.OVERDUE || i.statusId === InvoiceStatus.PARTIAL) }).map((invoice) => ({ id: invoice.id, value: invoice.number }))}
                                value={payment.invoiceId}
                                onChange={(val) => {
                                    const selectedInvoice = invoiceData.find((inv) => inv.id.toString() === val);
                                    if (selectedInvoice) {
                                        setInvoice(selectedInvoice);
                                        onUpdateField("invoiceId", val);
                                    }
                                }}
                                disabled={disabled} />
                            </div>
                    )}

                    {transactionId === 1 && (
                        <TextFieldApp label="Saldo Pendiente" value={`${customer.currency}${formatNumber(customer.balance)}`} className="md:flex-2 px-2 text-sm" disabled={true} onChange={() => { }} />
                    )}
                    {transactionId === 2 && invoice && (
                        <TextFieldApp label="Saldo Pendiente" value={`${invoice.currency}${formatNumber(invoice.pendingBalance)}`} className="md:flex-2 px-2 text-sm" disabled={true} onChange={() => { }} />
                    )}

                    <div className="flex flex-col gap-1">
                        <span className="text-xs text-ink font-bold">Monto</span>
                        <div className="flex gap-2">
                            <DropDownApp 
                                title="Moneda"
                                className="w-20"
                                data={moneys} value={payment.currencyId}
                                onChange={(val) => onUpdateField("currencyId", Number(val))}
                                disabled={disabled} />

                            <NumberInputApp
                                title="Monto"
                                value={payment.amount}
                                permitDecimal={true}
                                className="md:flex-1 px-2 text-sm" min={1}
                                onChange={(val) => onUpdateField("amount", val)}
                                disabled={disabled}
                                shrink={true} />
                        </div>
                    </div>

                    <div className="flex gap-2 justify-around">
                        {PaymentTypes.map((it) => {
                            return <button onClick={disabled ? ()=>{} : () => onUpdateField("paymentTypeId", it.id)}
                                className={`flex-1 flex flex-col h-20 items-center justify-center ${payment.paymentTypeId === it.id ? 'bg-primary/15 text-primary border border-primary shadow-lg' : 'bg-surface-muted'} ${disabled ? 'opacity-80 cursor-no-drop' : 'cursor-pointer'}  rounded-lg`}>
                                {getIconByPaymentType(it.id)}
                                <span className="text-xs font-semibold">{it.value}</span>
                            </button>
                        })}
                    </div>

                    <TextFieldApp label="Concepto de pago" value={payment.memo} className="md:flex-2 px-2 text-sm" 
                        disabled={disabled}
                        onChange={(val) => onUpdateField("memo", val)} />
                </fieldset>
                <div className="w-72 bg-surface-muted p-3 rounded-lg">
                    <div className="flex text-sm justify-between pb-3 border-b border-border">
                        <span>VISTA PREVIA DEL RECIBO</span>
                        <span>{invoice?.number}</span>
                    </div>
                    <AvatarInfoSmall avatar={avatarUrl(customer.avatar)} firstName={customer.firstName} title={invoice?.number} />
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between border-b border-border">
                            <div className="flex gap-2 text-xs items-center p-1">
                                {getIconByPaymentType(payment.paymentTypeId)}
                                <span>{PaymentTypes.find(x => x.id === payment.paymentTypeId)?.value}</span>
                            </div>
                            <span className="text-xs font-medium text-ink">{moneys.find(x => x.id === payment.currencyId)?.value}{payment.amount}</span>
                        </div>

                        <div className="flex items-center justify-between border-b border-border">
                            <span className="text-xs font-medium text-ink">Total a pagar</span>
                            <span className="text-md font-medium text-ink">{moneys.find(x => x.id === payment.currencyId)?.value}{payment.amount}</span>
                        </div>
                        <div className="flex items-center justify-between border-b border-border">
                            <span className="text-xs">Balance previo</span>
                            <span className="text-xs font-medium text-ink">{moneys.find(x => x.id === payment.currencyId)?.value}{payment.amount}</span>
                        </div>
                        <div className="flex items-center justify-between border-b border-border">
                            <span className="text-xs">Nuevo balance</span>
                            <span className="text-xs font-medium text-ink">{moneys.find(x => x.id === payment.currencyId)?.value}{payment.amount}</span>
                        </div>
                        <div className="flex items-center justify-between border-b border-border">
                            <span className="text-xs">Estado anterior</span>
                            <BadgeApp label={"pendiente"} />
                        </div>
                        <span className="text-xs mt-5">7 Dic 2026 · 10:24 · Riverside front desk. Todos los datos están completos. Confirma para registrar este pago en el sistema.</span>
                    </div>
                    
                </div>
            </div>
        </Modal>
    )
}

const getIconByPaymentType = (id: number) => {
    switch(id) {
        case 1:
            return <CreditCard />
        case 2:
            return <Banknote />
        case 3:
            return <Landmark />
    }
}

const validateFields = (transactionId: number, item: Payment, invoice: InvoiceInfoDTO, customer: CustomerInvoiceDTO) => {
    const { customerId, invoiceId, currencyId, amount, paymentTypeId } = item;
    if (customerId === undefined || customerId <= 0) {
        toast.error("El campo cliente es requerido");
        return false;
    }
    if (transactionId === 2 && (invoiceId === undefined || invoiceId <= 0)) {
        toast.error("El campo factura es requerido");
        return false;
    }
    if (paymentTypeId === undefined || paymentTypeId <= 0) {
        toast.error("El campo tipo de pago es requerido");
        return false;
    }
    if (currencyId === undefined || currencyId <= 0) {
        toast.error("El campo moneda es requerido");
        return false;
    }
    if (amount === undefined || amount <= 0) {
        toast.error("El campo monto debe ser mayor a 0");
        return false;
    }
    if (transactionId === 2 && amount > invoice.total) {
        toast.error("El monto excede al saldo pendiente de la factura");
        return false;
    }

    if (transactionId === 1 && amount > customer.balance) {
        toast.error("El monto excede al saldo pendiente de la factura");
        return false;
    }

    return true;
}

function Foot() {
    const className = "flex gap-3 px-4 py-2 text-sm font-semibold bg-surface-muted text-ink-muted hover:bg-slate-300 dark:hover:bg-slate-700 rounded-xl transition-all"
    return (
        <div className="flex gap-3">
            <button
                className={className} >
                <Printer /><span>Imprimir</span>
            </button>
        </div>
    )
}