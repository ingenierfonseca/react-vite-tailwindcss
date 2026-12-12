import { useMemo } from "react";;
import type { ColumnDef } from "@/shared/components/pagination-data/PaginatedDataTable";
import { AvatarInfoMd } from "@/shared/components/commons/AvatarInfo";
import BadgeApp from "@/shared/components/commons/BadgeApp";
import type { CustomerPayment } from "@/services/payment/payment.type";
import { formatDateToDayShortMonth } from "@/shared/utils/date.util";

export function useOutstandingColumns() {

    return useMemo<ColumnDef<CustomerPayment>[]>(() => {
        return [
            {
                id: "patient",
                header: "Paciente",
                sortable: true,
                cell: (item) => (
                    <AvatarInfoMd
                        avatar={null}
                        firstName={item.firstName}
                        lastName={item.lastName}
                        title={item.dni}
                    />
                ),
            },
            {
                id: "invoice",
                header: "Factura",
                sortable: true,
                cell: (item) => <span>{item.number}</span>,
            },
            {
                id: "duedate",
                header: "Vencida",
                sortable: true,
                cell: (item) => <span>{formatDateToDayShortMonth(item.dueDate)}</span>,
            },
            {
                id: "age",
                header: "Antiguedad",
                sortable: true,
                cell: (item) => <BadgeApp
                        label={`${item.age} dias`}
                        variant={"success"}
                    />,
            },
            {
                id: "status",
                header: "Estado",
                sortable: true,
                cell: (item) => (
                    <BadgeApp
                        label={item.status}
                        variant={"danger"}
                    />
                ),
            },
            {
                id: "total",
                header: "Total",
                sortable: true,
                cell: (item) => <span>{item.total}</span>,
            },
            {
                id: "balance",
                header: "Balance",
                sortable: true,
                cell: (item) => <span>{item.pendingBalance}</span>,
            },
        ];
    }, []);
}