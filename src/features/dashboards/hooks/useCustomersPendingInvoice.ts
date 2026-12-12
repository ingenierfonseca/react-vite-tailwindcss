import { useRef } from "react";
import { InvoiceService } from "@/services/invoice/invoice.service";
import { useCatalog } from "@/shared/hooks/useCatalog";
import type { CustomerPayment } from "@/services/payment/payment.type";

export const useCustomersPendingInvoice = () => {
    const { setItem, ...rest } = useCatalog<CustomerPayment>({
        fetchFn: InvoiceService.getPendingBalance
    });

    const resetItem = () => {
        setItem(undefined);
    };

    const searchTimer = useRef<number | null>(null)
    const handleAssignmentSearch = (value: string) => {
            rest.setSearch(value)
            if (searchTimer.current !== null) window.clearTimeout(searchTimer.current);
            searchTimer.current = window.setTimeout(() => {
                rest.setCurrentPage(1);
                InvoiceService.get
            }, 300);
        }

    return { resetItem, setItem, handleAssignmentSearch, ...rest };
};