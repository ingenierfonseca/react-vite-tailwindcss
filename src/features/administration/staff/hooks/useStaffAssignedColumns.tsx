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
import { ASSETS_URLS } from "@/config/constants";
import { SupervisionScopeType } from "../../supervisor/domain/StaffSupervision";

interface UseStaffAssignedColumnsParams {
    scope: SupervisionScopeType
    onDelete?: (staff: StaffSupervisionAssignmentInfo) => void;
}

const RESOURCE = PermissionResource.Staff;
export function useStaffAssignedColumns({ scope, onDelete }: UseStaffAssignedColumnsParams) {
    //const [openRowKey, setOpenRowKey] = useState<string | number | null>(null);
    const { can } = usePermissions();

    const avatarUrl = (supervisor: StaffSupervisionAssignmentInfo) => (
            supervisor.avatar && !supervisor.avatar.includes("null")
                ? `${ASSETS_URLS.staffAvatars}${supervisor.avatar}`
                : undefined
        );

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
                        avatar={avatarUrl(item)}
                        firstName={item.firstName}
                        lastName={item.lastName}
                        title={item.dni}
                        onClick={() => {}}
                    />
                ),
            },
            {
                id: "roles",
                header: "Roles",
                cell: (item) => (
                    item.roles.length > 0
                        ? <div className="flex flex-wrap gap-1">
                            {item.roles.map((role) => (
                                <BadgeApp key={role} label={role} variant="neutral" />
                            ))}
                        </div>
                        : <span>—</span>
                ),
            },
            {
                id: "position",
                header: "Puesto",
                sortable: true,
                cell: (item) => <span className="text-ink-muted">{item.jobPosition}</span>,
            },
            {
                id: "status",
                header: "Estado",
                sortable: true,
                cell: (item) => (
                    <BadgeApp
                        label={item.isActive ? "Activo" : "Inactivo"}
                        variant={item.isActive ? "success" : "danger"}
                    />
                ),
            },
            {
                id: "lastactive",
                header: "Ultima vez activo",
                className: "min-w-40",
                cell: () => <span className="text-ink-muted">Hoy, 08:50</span>,
            },
            {
                id: "actions",
                header: "Acciones",
                align: "right",
                cell: (item) => (
                    <>
                        {can(PermissionAction.Delete, RESOURCE) && (scope == SupervisionScopeType.BranchSelectedStaff ) && (
                            <EditIconButtonApp onClick={() => action.onClick(item)} />
                        )}
                    </>
                ),
            },
        ];
    }, [can, onDelete/*, openRowKey*/]);
}