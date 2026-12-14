import { CircularProgress } from "@mui/material";
import { PDFViewer } from "@react-pdf/renderer";
import { useQuery } from "@tanstack/react-query";
import { Printer } from "lucide-react";
import { useState } from "react";
import { useFormContext } from "react-hook-form";
import ModalInvoice from "@/shared/components/commons/ModalInvoice";
import { useSettings } from "@/shared/hooks/useSettings";
import { useGeography } from "@/shared/hooks/useGeography";
import { CustomerService } from "@/services/customer/customer.service";
import type { SessionPlanFormValues } from "../schemas/session-plan.schema";
import { buildContractData, joinLocation } from "./contract.data";
import { collectPlans } from "../utils/sessionPlanHelpers";
import ContractPDF from "./ContractPDF";

const DEFAULT_CLASS_NAME = "flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90";

interface ContractPrintButtonProps {
    className?: string;
}

export default function ContractPrintButton({ className = DEFAULT_CLASS_NAME }: ContractPrintButtonProps) {
    const { watch } = useFormContext<SessionPlanFormValues>();
    const values = watch();
    const plans = collectPlans(values)??[];
    const financing = values.financing;
    const currency = values.currency;
    const paymentTerm = values.paymentTerm;
    const customerId = values.session.customerId;
    const planName = plans.map((plan) => plan.name).filter(Boolean).join(" | ");
    const treatmentNames = plans.flatMap((plan) => plan.items.map((item) => item.name));
    const startDate = plans.map((plan) => plan.startDate).filter(Boolean).sort()[0] ?? "";
    const endDate = plans.map((plan) => plan.endDate ?? "").filter(Boolean).sort().at(-1) ?? "";
    const totalEstimatedPrice = plans.reduce((sum, plan) => sum + plan.totalEstimatedPrice, 0);
    const comments = plans.map((plan) => plan.comments).filter(Boolean).join(" | ");
    const { settings } = useSettings();
    const [isContractOpen, setIsContractOpen] = useState(false);

    const patientQuery = useQuery({
        queryKey: ["customer", customerId],
        queryFn: () => CustomerService.find(customerId),
        enabled: isContractOpen && customerId > 0,
    });
    const patient = patientQuery.data;
    const companyGeography = useGeography(settings.location.departmentId);
    const patientGeography = useGeography(patient?.departmentId);
    const geographyReady = !companyGeography.departmentsLoading && !companyGeography.citiesLoading
        && !patientGeography.departmentsLoading && !patientGeography.citiesLoading;

    const contractData = patient && geographyReady
        ? buildContractData({
            company: {
                name: settings.company.name,
                legalName: settings.company.legalName,
                taxId: settings.company.taxId,
                address: settings.company.address,
                phone: settings.company.phone,
                email: settings.company.email,
                logoUrl: settings.branding.logoUrl,
                representativeName: settings.company.contactName,
                representativePosition: settings.company.contactPosition,
                locationText: joinLocation(
                    companyGeography.cities.find((city) => city.id === settings.location.cityId)?.name,
                    companyGeography.departments.find((department) => department.id === settings.location.departmentId)?.name,
                ),
            },
            patient: {
                fullName: `${patient.firstName} ${patient.lastName}`.trim(),
                dni: patient.dni,
                address: patient.address ?? "",
                phone: patient.phone ?? "",
                locationText: joinLocation(
                    patientGeography.cities.find((city) => city.id === patient.cityId)?.name,
                    patientGeography.departments.find((department) => department.id === patient.departmentId)?.name,
                ),
            },
            planName,
            treatmentNames,
            startDate,
            endDate,
            totalEstimatedPrice,
            downPayment: financing?.downPayment ?? 0,
            isFinanced: Boolean(financing?.isFinanced),
            currencySymbol: currency?.symbol ?? "",
            paymentTermName: paymentTerm?.name ?? "",
            comments,
        })
        : null;

    return (
        <>
            <button type="button" onClick={() => setIsContractOpen(true)} className={className}>
                <Printer className="size-4" />
                Imprimir contrato
            </button>

            <ModalInvoice isOpen={isContractOpen} onClose={() => setIsContractOpen(false)} title={"Contrato"}>
                {!contractData ? (
                    <div className="flex items-center justify-center h-full">
                        <CircularProgress size={60} color="primary" />
                    </div>
                ) : (
                    <PDFViewer width="100%" height="98%">
                        <ContractPDF {...contractData} />
                    </PDFViewer>
                )}
            </ModalInvoice>
        </>
    );
}
