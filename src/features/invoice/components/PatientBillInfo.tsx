import { useEffect, useState } from "react"
import AvatarInfo from "@/shared/components/commons/AvatarInfo"
import PageRightComponent from "@/shared/components/commons/PageRightComponent"
import type { CustomerInvoiceDTO } from "../../../services/invoice/customerinvoice.dto.type"
import type { InvoicePrint } from "../../../domain/invoicePrint.type"
import { InvoiceService } from "../../../services/invoice/invoice.service"
import { usePatientBill } from "../hooks/patientBill.hook"
import PaymentModal from "./PaymentModal"
import { formatDateToMMDameDDYYYY } from "@/shared/utils/date.util"
import { CircularProgress } from "@mui/material"
import { EllipsisVertical, Printer, Receipt } from "lucide-react"
import TickectModal from "./TicketModal"
import InvoicePrintModal from "./InvoicePrint"
import { PDFViewer } from '@react-pdf/renderer';
import InvoicePDF from "./InvoicePDF"
import ModalInvoice from "@/shared/components/commons/ModalInvoice"
import { ASSETS_URLS } from "../../../config/constants"

interface PatientBillInfoProps {
    customer: CustomerInvoiceDTO | null
    setIsOpen: (value: boolean) => void
    reload: () => void,
    openInvoiceDetail: (id: string) => void
}

export default function PatientBillInfo({ customer, setIsOpen, reload/*, openInvoiceDetail*/ }: PatientBillInfoProps) {
    const {
        setCustomer,
        invoiceData,
        paymentHistoryData,
        setReload,
        loading,
        openPopUp,
        openPopUpPayment,
        isOpenModal,
        isOpenTicket,
        isOpenInvoicePDF,
        paymentId,
        setOpenPopUp,
        setOpenPopUpPayment,
        setIsOpenModal,
        setIsOpenTicket,
        setIsOpenInvoicePDF,
        setPaymentId
    } = usePatientBill()

    const [invoicePrintData, setInvoicePrintData] = useState<InvoicePrint | null>(null)
    const [printLoading, setPrintLoading] = useState(false)

    useEffect(() => {
        if (customer) {
            setCustomer(customer);
        }
    }, [customer, setCustomer]);

    return (
        <PageRightComponent
            title="Información de Pago del Paciente"
            onClose={() => setIsOpen(false)}
        >
            <AvatarInfo
                className={"mt-6"}
                avatar={`${ASSETS_URLS.avatars}/${customer!.avatar}`}
                firstName={customer?.firstName || ""}
                lastName={customer?.lastName || ""}
                title={`Ultima Visita: ${customer?.lastVisit ? formatDateToMMDameDDYYYY(customer.lastVisit) : 'No ha realizado visitas'}`}
                onClick={() => { }}
            />
            <div className="w-full h-0.5 bg-slate-700 mb-12" />

            <p className="text-xl md:text-2xl font-semibold text-ink ">Lista de Facturas</p>
            {!loading && invoiceData && invoiceData.map((invoice) => (
                <div key={invoice.id} className="flex justify-between items-center mt-4 p-4 bg-surface border-b-2 ">
                    <div>
                        <p className="font-bold text-lg text-ink ">{invoice.number}</p>
                        <p className="text-sm text-ink-muted">{formatDateToMMDameDDYYYY(invoice.dueDate)}</p>
                    </div>
                    <div className="flex gap-3 relative">
                        <div>
                            <p className="text-right font-semibold text-lg text-ink ">{invoice.currency}{invoice.total.toFixed(2)}</p>
                            <p className={`text-right text-md px-2 font-semibold rounded-md bg-emerald-300/20 ${invoice.statusId === 2 ? "text-emerald-500" : "text-amber-500"}`}>
                                {invoice.status}
                            </p>
                        </div>
                        <div className="flex-1 flex justify-end items-center">
                            <div className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700  rounded-full transition-colors" onClick={() => setOpenPopUp(`inv-${invoice.id}`)}><EllipsisVertical /></div>
                        </div>
                        {openPopUp === `inv-${invoice.id}` && (
                            <div className="absolute flex flex-col w-fit right-0 mt-2 mr-2 bg-white  border-border rounded-lg shadow-lg z-50" onMouseLeave={() => setOpenPopUp('')}>
                                {/*<TooltipButton
                                    text="Ver Factura"
                                    icon={<Receipt />}
                                    onClick={() => openInvoiceDetail(invoice.id.toString())}
                                />*/}
                                <TooltipButton
                                    text="Imprimir Factura"
                                    icon={<Printer />}
                                    onClick={async () => {
                                        setInvoicePrintData(null)
                                        setPrintLoading(true)
                                        setIsOpenInvoicePDF(true)
                                        try {
                                            const data = await InvoiceService.print(invoice.id)
                                            setInvoicePrintData(data)
                                        } catch {
                                            setIsOpenInvoicePDF(false)
                                        } finally {
                                            setPrintLoading(false)
                                        }
                                    }}
                                />
                            </div>
                        )}
                    </div>
                </div>
            ))}
            {loading &&
                <div className="flex flex-col justify-center items-center mt-4 p-4 bg-surface border-b-2 ">
                    <CircularProgress size={50} color="primary" />
                    <p className="text-ink-muted">Cargando información...</p>
                </div>
            }

            <p className="text-xl md:text-2xl mt-28 font-semibold text-ink ">Historial de Pago</p>
            {!loading && paymentHistoryData && paymentHistoryData.length > 0 && paymentHistoryData.map((payment) => (
                <div key={payment.id} className="flex justify-between items-center mt-4 p-4 bg-surface border-b-2 ">
                    <div>
                        <p className="font-bold text-lg text-ink ">{payment.currencySymbol}{payment.amount.toFixed(2)}</p>
                        <p className="text-lg text-ink-muted">{payment.paymentTypeName}</p>
                    </div>
                    <div className="flex gap-3 relative">
                        <div>
                            <p className="text-right font-semibold text-lg text-ink ">{formatDateToMMDameDDYYYY(payment.date)}</p>
                            <p className="text-right font-semibold text-lg text-ink-muted">{payment.invoiceNumber}</p>
                        </div>
                        <div className="flex-1 flex justify-end items-center">
                            <div className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700  rounded-full transition-colors" onClick={() => setOpenPopUpPayment(`pay-${payment.id}`)}><EllipsisVertical /></div>
                        </div>
                        {openPopUpPayment === `pay-${payment.id}` && (
                            <div className="absolute flex flex-col right-0 mt-2 mr-2 bg-white  border-border rounded-lg shadow-lg z-50" onMouseLeave={() => setOpenPopUpPayment('')}>
                                <TooltipButton
                                    text="Ver Pago"
                                    icon={<Receipt />}
                                    onClick={() => {
                                        setPaymentId(payment.id)
                                        setIsOpenModal(true)
                                    }}
                                />
                                <TooltipButton
                                    text="Imprimir Pago"
                                    icon={<Printer />}
                                    onClick={() => {
                                        setPaymentId(payment.id)
                                        setIsOpenTicket(true)
                                    }}
                                />
                                {/*<TooltipButton
                                    text="Descargar Pago"
                                    icon={<Download />}
                                    onClick={() => {}}
                                />
                                <TooltipButton
                                    text="Compartir"
                                    icon={<Share2 />}
                                    />
                                    onClick={() => {}}*/}
                            </div>
                        )}
                    </div>
                </div>
            ))}
            {loading &&
                <div className="flex flex-col justify-center items-center mt-4 p-4 bg-surface border-b-2 ">
                    <CircularProgress size={50} color="primary" />
                    <p className="text-ink-muted">Cargando información...</p>
                </div>
            }

            <div className="mt-28 rounded-md p-2 border border-border">
                <p className="font-semibold text-ink ">Acciones Rapidas</p>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4 mt-4">
                    <button className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-600" 
                        onClick={() => {
                            setPaymentId(0)
                            setIsOpenModal(true)
                        }} 
                        disabled={customer?.balances.length === 0}>
                        Agregar Pago
                    </button>
                </div>
            </div>

            <PaymentModal id={paymentId} customer={customer!} 
                isModalOpen={isOpenModal} 
                setIsModalOpen={setIsOpenModal} 
                setPaymentId={setPaymentId}
                onClick={() => { 
                    setReload((prev) => prev + 1); 
                    reload();
                    setIsOpenModal(false)
                    setIsOpenTicket(true) 
                }} />
            <TickectModal id={paymentId} isOpen={isOpenTicket} onClose={() => setIsOpenTicket(false)} title={"Baucher"} />
            <InvoicePrintModal isOpen={false} onClose={() => setIsOpenTicket(false)} title={"Baucher"} textBtnConfirm={"Imprimir"} clickBtnConfirm={() => { }} />
            <ModalInvoice isOpen={isOpenInvoicePDF} onClose={() => { setIsOpenInvoicePDF(false); setInvoicePrintData(null) }} title={"Factura"}>
                {printLoading || !invoicePrintData ? (
                    <div className="flex items-center justify-center h-full">
                        <CircularProgress size={60} color="primary" />
                    </div>
                ) : (
                    <PDFViewer width="100%" height="98%">
                        <InvoicePDF {...invoicePrintData} />
                    </PDFViewer>
                )}
            </ModalInvoice>
        </PageRightComponent>
    )
}

interface TooltipButtonProps {
    text: string,
    onClick: () => void,
    icon?: React.ReactElement
}
function TooltipButton({text, icon, onClick}: TooltipButtonProps) {
    return (
        <button
            className="flex gap-2 text-left px-2 py-1 hover:bg-surface-muted"
            onClick={onClick}
        >
            {icon}<span>{text}</span>
        </button>
    )
}