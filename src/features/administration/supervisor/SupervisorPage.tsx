import { PageComponentBasic } from "@/shared/components/commons/PageComponent";
import { useCallback, useEffect, useState } from "react";
import { SupervisionScopeType, type StaffSupervision, type StaffSupervisionInfo } from "./domain/StaffSupervision";
import { container } from "./infrastructure/di/container";
import { container as staffContainer } from "../staff/infrastructure/di/container";
import type { PaginatedResponse } from "@/domain/paginatedResponse";
import ButtonSaveApp, { ButtonApp } from "@/shared/components/commons/ButtonSaveApp";
import { PaginatedAutocomplete } from "@/shared/components/pagination-data/PaginatedAutocomplete";
import DropDownApp from "@/shared/components/commons/DropDownApp";
import { useEntityPanel, type EntityPanelState } from "@/shared/hooks/useEntityPanel";
import { Edit2, Users } from "lucide-react";
import { AvatarInfoSmall } from "@/shared/components/commons/AvatarInfo";
import { ASSETS_URLS } from "@/config/constants";
import { PaginatedTable } from "@/shared/components/pagination-data/PaginatedDataTable";
import type { StaffSupervisionAssignmentInfo } from "./domain/StaffSupervisionAssignment";
import { useStaffAssignedColumns } from "../staff/hooks/useStaffAssignedColumns";

export const supervisionScopes: { id: SupervisionScopeType; value: string }[] = [
    { id: SupervisionScopeType.Global, value: "Global" },
    { id: SupervisionScopeType.Branch, value: "Branch" },
    { id: SupervisionScopeType.SelectedStaff, value: "Personalize" },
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

const createEmptyDraft = (): StaffSupervisionInfo => ({
    id: 0,
    staffId: 0,
    scopeType: SupervisionScopeType.SelectedStaff,
    scopeName: "",
    isActive: true,
    avatar: "",
    firstName: "",
    lastName: ""
});

export default function SupervisorPage() {
    const [draft, setDraft] = useState<StaffSupervisionInfo>(createEmptyDraft());
    const resetDraft = useCallback(() => {
        setDraft(createEmptyDraft());
    }, []);
    const [supervisorData, setSupervosorData] = useState<PaginatedResponse<StaffSupervisionInfo>>()
    const [page, setPage] = useState(1)
    const [size, setSize] = useState(8)
    const [search, setSearch] = useState("")

    const [assignmentData, setAssignmentData] = useState<PaginatedResponse<StaffSupervisionAssignmentInfo>>()
    const [currentAssignmentPage, setCurrentAssignmentPage] = useState(1)
    const [sizeAssignment, setSizeAssignment] = useState(10)
    const [searchAssignment, setSearchAssignment] = useState("")

    const {
        panel,
        panelVisible,
        openCreate,
        openEdit,
        closePanel,
    } = useEntityPanel<StaffSupervisionInfo, StaffSupervisionInfo>({
        createEmptyDraft,
        toDraft: (spr) => ({ ...spr }),
        setDraft,
        resetDraft,
    });

    const columns = useStaffAssignedColumns({
        onDelete: (staff) => {
            deleteAssignmentSupervisor(staff.id)
        },
    })
    const panelTitle = getPanelTitle(panel);

    const getSupervisors = async () => {
        try {
            const res = await container.staffSupervisionRepository.list({ page: currentAssignmentPage, search: searchAssignment, size: sizeAssignment })
            setSupervosorData(res);
            if (res.data.length > 0) {
                setDraft(res.data[0])
                getAssignmentSupervisor(res.data[0].id)
            }
        } catch {

        }
    }

    const getAssignmentSupervisor = async (id: number) => {
        try {
            const res = await container.staffSupervisionRepository.listAssignment(id, { page: page, search: search, size: size })
            setAssignmentData(res);
        } catch {

        }
    }

    const deleteAssignmentSupervisor = async (id: number) => {
        try {
            const res = await container.staffSupervisionRepository.deleteAssignment(id)
        } catch {

        }
    }

    useEffect(() => {
        getSupervisors();
    }, []);

    const avatarUrl = (supervisor: StaffSupervisionInfo) => (
        supervisor.avatar && !supervisor.avatar.includes("null")
            ? `${ASSETS_URLS.staffAvatars}${supervisor.avatar}`
            : undefined
    );

    const saveSupervisor = async (supervisor: StaffSupervisionInfo) => {
        try {
            await container.staffSupervisionRepository.save(supervisor)
            closePanel()
            resetDraft()
            getSupervisors()
        } catch {

        }
    };

    const drawerContent = (
        <div className="flex flex-col gap-4 mt-4">
            <PaginatedAutocomplete
                label="Empleado"
                value={draft.staffId}
                onChange={(value) => setDraft({ ...draft, staffId: value })}
                fetchData={staffContainer.staffRepository.list}
                getValue={(item) => item.id}
                getLabel={(item) => `${item.firstName.trim()} ${item.lastName.trim()}`} />

            <div className="min-w-0 space-y-1">
                <label id="client-gender-label" htmlFor="client-gender" className="text-sm text-slate-800 font-medium">
                    Alcanse de supervision
                </label>
                <DropDownApp
                    title="Alcanse de supervision"
                    data={supervisionScopes}
                    value={draft.scopeType}
                    className="w-full min-w-0"
                    onChange={(val) => {
                        let g = supervisionScopes.find(x => x.id === parseInt(val));
                        setDraft({ ...draft, scopeType: g?.id ?? SupervisionScopeType.SelectedStaff });
                    }} />
            </div>

            <ButtonSaveApp
                label="Guardar Supervisor"
                onClick={() => saveSupervisor(draft)}
                className="w-full"
            />
        </div>
    )

    return (
        <PageComponentBasic
            title="Supervisores"
            description="Asgina staff a un supervisor para monitorear su actividad"
            drawer={{
                open: panelVisible,
                active: Boolean(panel),
                title: panelTitle,
                onClose: closePanel,
                actionLabel: "Agregar Supervisor",
                onCreate: openCreate,
                content: drawerContent,
            }}
            renderMetrics={
                <ButtonApp
                    label="Agregar Nuevo Supervisor"
                    className="flex ml-auto"
                    onClick={() => openCreate()} />
            }
        >
            <div className="px-4 py-3" >
                <div className="flex">
                    <p className="text-black font-bold text-[14px] mb-1" >SUPERVISORES</p>

                </div>

                <div className="flex gap-3 items-stretch" >
                    <div className="w-78 shrink-0 flex flex-col gap-3" >
                        {supervisorData ? supervisorData.data.map((supervisor) => (
                            <div
                                key={supervisor.id}
                                onClick={() => getAssignmentSupervisor(supervisor.id)}
                                className={`px-3 py-3 rounded-lg cursor-pointer text-sm border-2 transition-colors ${draft && draft.id === supervisor.id
                                    ? "border-primary dark:bg-blue-900/40"
                                    : "border-slate-100 hover:border-slate-300"
                                    } ${0 === supervisor.id ? "opacity-50" : ""}`}
                            >
                                <AvatarInfoSmall
                                    avatar={avatarUrl(supervisor)}
                                    firstName={`${supervisor.firstName} ${supervisor.lastName}`}
                                    lastName={supervisor.lastName}
                                    title={`Alcance ${supervisor.scopeName}`}
                                />

                                <div className="flex gap-3 text-xs mt-3 border-t border-slate-200 pt-2" >
                                    <div className="flex gap-2">
                                        <Users size={16} /> 1 usuario asignado
                                    </div>
                                    <div className="flex gap-2 hover:bg-slate-100" onClick={() => openEdit(supervisor)}>
                                        <Edit2 size={14} /> Editar supervisor
                                    </div>
                                </div>
                            </div>
                        )) :
                            <div className="flex flex-col p-3 gap-5 items-center rounded-lg border-2 border-slate-300">
                                Aún no hay supervisores
                                <ButtonApp
                                    label="Crear Primer Supervisor"
                                    onClick={() => openCreate()}
                                />
                            </div>
                        }
                    </div>
                    <div>
                        {assignmentData && <PaginatedTable
                            data={assignmentData?.data!}
                            columns={columns}
                            getRowId={(item) => item.id}
                            isLoading={false}
                            sortBy={"status"}
                            sortDirection={"desc"}
                            pagination={{
                                page: assignmentData.currentPage,
                                pageSize: assignmentData?.pageSize ?? 10,
                                totalItems: assignmentData?.totalItems ?? 0,
                                totalPages: assignmentData?.totalPages,
                            }}
                            onPageChange={setCurrentAssignmentPage} />}
                    </div>
                </div>
            </div>
        </PageComponentBasic>
    )
}