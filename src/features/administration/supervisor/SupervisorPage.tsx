import { PageComponentBasic } from "@/shared/components/commons/PageComponent";
import { SupervisionScopeType, type StaffSupervision } from "./domain/StaffSupervision";
import { container } from "./infrastructure/di/container";
import { container as staffContainer } from "../staff/infrastructure/di/container";
import ButtonSaveApp, { ButtonApp } from "@/shared/components/commons/ButtonSaveApp";
import { PaginatedAutocomplete } from "@/shared/components/pagination-data/PaginatedAutocomplete";
import DropDownApp from "@/shared/components/commons/DropDownApp";
import { type EntityPanelState } from "@/shared/hooks/useEntityPanel";
import { Edit2, Users } from "lucide-react";
import { AvatarInfoSmall } from "@/shared/components/commons/AvatarInfo";
import { PaginatedTable } from "@/shared/components/pagination-data/PaginatedDataTable";
import { useStaffAssignedColumns } from "../staff/hooks/useStaffAssignedColumns";
import { useSupervisors } from "./hooks/useSupervisors";

export const supervisionScopes: { id: SupervisionScopeType; value: string }[] = [
    { id: SupervisionScopeType.Global, value: "Global" },
    { id: SupervisionScopeType.Branch, value: "Branch" },
    { id: SupervisionScopeType.BranchSelectedStaff, value: "Personalize" },
];

const PANEL_TITLES = {
    create: "Agregar Supervisor",
    edit: "Editar Supervisor",
    view: "Ver Supervisor",
} as const;

function getPanelTitle(panel: EntityPanelState<StaffSupervision> | null): string {
    if (!panel) return "";
    if (panel.type === "view") return PANEL_TITLES.view;
    return panel.mode === "edit" ? PANEL_TITLES.edit : PANEL_TITLES.create;
}

const PANEL_STAFF_TITLES = {
    create: "Agregar Staff",
    edit: "Editar Staff",
    view: "Ver Staff",
} as const;

export default function SupervisorPage() {
    const {supervisor, assignment, drawer} = useSupervisors()

    const columns = useStaffAssignedColumns({
        scope: supervisor.draft.scopeType,
        onDelete: (staff) => {
            assignment.deleteAssignmentSupervisor(staff.id)
        },
    })
    
    const panelTitle = getPanelTitle(drawer.panel);

    const drawerContent = (
        <div key={supervisor.draft.id ? `edit-${supervisor.draft.id}` : "create-supervisor"} className="flex flex-col gap-4 mt-4">
            {supervisor.draft.id ? (
                <PaginatedAutocomplete
                    label="Empleado"
                    value={supervisor.draft.staffId}
                    onChange={(value) => supervisor.setDraft({ ...supervisor.draft, staffId: value })}
                    fetchData={staffContainer.staffRepository.list}
                    getValue={(item) => item.id}
                    getLabel={(item) => `${item.firstName.trim()} ${item.lastName.trim()}`} />
            ) : (
                <PaginatedAutocomplete
                    label="Empleado"
                    value={supervisor.draft.staffId}
                    onChange={(value) => supervisor.setDraft({ ...supervisor.draft, staffId: value })}
                    fetchData={container.staffSupervisionRepository.listAvailableSupervisors}
                    getValue={(item) => item.id}
                    getLabel={(item) => `${item.firstName.trim()} ${item.lastName.trim()}`} />
            )}

            <div className="min-w-0 space-y-1">
                <label id="client-gender-label" htmlFor="client-gender" className="text-sm text-slate-800 font-medium">
                    Alcanse de supervision
                </label>
                <DropDownApp
                    title="Alcanse de supervision"
                    data={supervisionScopes}
                    value={supervisor.draft.scopeType}
                    className="w-full min-w-0"
                    onChange={(val) => {
                        let g = supervisionScopes.find(x => x.id === parseInt(val));
                        supervisor.setDraft({ ...supervisor.draft, scopeType: g?.id ?? SupervisionScopeType.BranchSelectedStaff });
                    }} />
            </div>

            <ButtonSaveApp
                label="Guardar Supervisor"
                onClick={() => supervisor.saveSupervisor()}
                className="w-full"
            />
        </div>
    )

    const drawerStaffContent = (
        <div key={`staff-${supervisor.selectedSupervisorId}`} className="flex flex-col gap-4 mt-4">
            <PaginatedAutocomplete
                label="Empleado"
                value={assignment.assignmentStaffId}
                onChange={(value) => assignment.setAssignmentStaffId(Number(value ?? 0))}
                fetchData={(params) => container.staffSupervisionRepository.listAvailableStaff(supervisor.selectedSupervisorId ?? 0, params)}
                getValue={(item) => item.id}
                getLabel={(item) => `${item.firstName.trim()} ${item.lastName.trim()}`} />

            <ButtonSaveApp
                label="Agregar Staff"
                saveText="Agregar Staff"
                loadingText="Agregando..."
                loading={assignment.savingAssignment}
                disabled={assignment.assignmentStaffId === 0}
                onClick={assignment.saveAssignment}
                className="w-full"
            />
        </div>
    )

    return (
        <PageComponentBasic
            title="Supervisores"
            description="Asgina staff a un supervisor para monitorear su actividad"
            drawer={{
                open: drawer.panelVisible,
                active: Boolean(drawer.panel),
                title: drawer.activeContent === "staff" ? PANEL_STAFF_TITLES.create : panelTitle,
                onClose: drawer.closePanel,
                actionLabel: "Agregar Supervisor",
                onCreate: supervisor.openCreateSupervisor,
                content: drawer.activeContent === "staff" ? drawerStaffContent : drawerContent,
            }}
            renderMetrics={
                <ButtonApp
                    label="Agregar Nuevo Supervisor"
                    className="flex ml-auto"
                    onClick={supervisor.openCreateSupervisor} />
            }
        >
            <div className="px-4 py-3" >
                <div className="flex">
                    <p className="text-black font-bold text-[14px] mb-1" >SUPERVISORES</p>

                </div>

                <div className="flex gap-3 items-stretch" >
                    <div className="w-78 shrink-0 flex flex-col gap-3" >
                        {supervisor.supervisorData ? supervisor.supervisorData.data.map((spr) => (
                            <div
                                key={spr.id}
                                onClick={() => supervisor.selectSupervisor(spr)}
                                className={`px-3 py-3 rounded-lg cursor-pointer text-sm border-2 transition-colors ${supervisor.selectedSupervisorId === spr.id
                                    ? "border-primary dark:bg-blue-900/40"
                                    : "border-slate-100 hover:border-slate-300"
                                    } ${0 === spr.id ? "opacity-50" : ""}`}
                            >
                                <AvatarInfoSmall
                                    avatar={supervisor.avatarUrl(spr)}
                                    firstName={`${spr.firstName} ${spr.lastName}`}
                                    lastName={spr.lastName}
                                    title={`Alcance ${spr.scopeName}`}
                                />

                                <div className="flex gap-3 text-xs mt-3 border-t border-slate-200 pt-2" >
                                    <div className="flex gap-2">
                                        <Users size={16} /> 1 usuario asignado
                                    </div>
                                    <div className="flex gap-2 hover:bg-slate-100" onClick={() => supervisor.openEditSupervisor(spr)}>
                                        <Edit2 size={14} /> Editar supervisor
                                    </div>
                                </div>
                            </div>
                        )) :
                            <div className="flex flex-col p-3 gap-5 items-center rounded-lg border-2 border-slate-300">
                                Aún no hay supervisores
                                <ButtonApp
                                    label="Crear Primer Supervisor"
                                    onClick={supervisor.openCreateSupervisor}
                                />
                            </div>
                        }
                    </div>
                    <div className="flex flex-1 min-w-0">
                        {assignment.assignmentData && <PaginatedTable
                            data={assignment.assignmentData?.data!}
                            columns={columns}
                            getRowId={(item) => item.id}
                            isLoading={false}
                            sortBy={assignment.assignmentSort.sortBy}
                            sortDirection={assignment.assignmentSort.sortDirection}
                            onSortChange={assignment.handleAssignmentSort}
                            search={assignment.search}
                            onSearchChange={assignment.handleAssignmentSearch}
                            searchLabel="Buscar staff"
                            onPageSizeChange={assignment.handleAssignmentSizeChange}
                            pagination={{
                                page: assignment.assignmentData.currentPage,
                                pageSize: assignment.assignmentData?.pageSize ?? 10,
                                totalItems: assignment.assignmentData?.totalItems ?? 0,
                                totalPages: assignment.assignmentData?.totalPages,
                            }}
                            onPageChange={(nextPage) => {
                                assignment.setPage(nextPage);
                                if (supervisor.selectedSupervisorId !== null) assignment.getAssignmentSupervisor(supervisor.selectedSupervisorId, { page: nextPage });
                            }}
                            btnVisible={supervisor.draft.scopeType === SupervisionScopeType.BranchSelectedStaff}
                            bntLabel="Agregar Staff"
                            onClick={assignment.openAddStaff} />}
                    </div>
                </div>
            </div>
        </PageComponentBasic>
    )
}
