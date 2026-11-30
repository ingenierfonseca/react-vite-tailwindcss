import { useMemo } from "react";
import { Trash2 } from "lucide-react";
import { PermissionAction, PermissionResource } from "@/domain/permission.enum";
import type { ColumnDef } from "@/shared/components/pagination-data/PaginatedDataTable";
import { AvatarInfoMd } from "@/shared/components/commons/AvatarInfo";
import BadgeApp from "@/shared/components/commons/BadgeApp";
import { usePermissions } from "@/shared/hooks/usePermissions";
import type { RowAction } from "@/domain/RowAction";
import type { StaffSupervisionAssignmentInfo } from "../../supervisor/domain/StaffSupervisionAssignment";
import { EditIconButtonApp } from "@/shared/components/commons/ButtonSaveApp";

interface UseStaffAssignedColumnsParams {
    onDelete?: (staff: StaffSupervisionAssignmentInfo) => void;
}

const RESOURCE = PermissionResource.Staff;
export function useStaffAssignedColumns({ onDelete }: UseStaffAssignedColumnsParams) {
    //const [openRowKey, setOpenRowKey] = useState<string | number | null>(null);
    const { can } = usePermissions();

    return useMemo<ColumnDef<StaffSupervisionAssignmentInfo>[]>(() => {
        const action: RowAction<StaffSupervisionAssignmentInfo> =
        {
            id: "delete",
            label: "Eliminar Staff",
            icon: <Trash2 size={18} />,
            variant: "danger",
            hidden: () => !can(PermissionAction.Update, RESOURCE),
            onClick: onDelete!,
        };

        return [
            {
                id: "user",
                header: "Usuario",
                sortable: true,
                cell: (item) => (
                    <AvatarInfoMd
                        avatar={null}
                        firstName={item.firstName}
                        lastName={item.lastName}
                        title={item.id.toString()}
                        onClick={() => {}}
                    />
                ),
            },
            {
                id: "roles",
                header: "Roles",
                sortable: true,
                cell: () => <BadgeApp label="Administrador" variant="neutral" />,
            },
            {
                id: "position",
                header: "Puesto",
                sortable: true,
                cell: () => <span>IT</span>,
            },
            {
                id: "status",
                header: "Estado",
                sortable: true,
                cell: (item) => (
                    <BadgeApp
                        label={item.jobPosition ? "Activo" : "Inactivo"}
                        variant="success"
                    />
                ),
            },
            {
                id: "lastactive",
                header: "Ultima vez activo",
                className: "min-w-40",
                cell: () => <span>Hoy, 08:50</span>,
            },
            {
                id: "actions",
                header: "Acciones",
                align: "right",
                cell: (item) => (
                    <>
                        {can(PermissionAction.Delete, RESOURCE) && (
                            <EditIconButtonApp onClick={() => action.onClick(item)} />
                        )}
                    </>
                ),
            },
        ];
    }, [can, onDelete/*, openRowKey*/]);
}