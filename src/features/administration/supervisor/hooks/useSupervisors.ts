import { useCallback, useEffect, useRef, useState } from "react";
import { SupervisionScopeType, type StaffSupervisionInfo } from "../domain/StaffSupervision";
import type { PaginatedResponse } from "@/domain/paginatedResponse";
import type { AssignmentSort, StaffSupervisionAssignmentInfo } from "../domain/StaffSupervisionAssignment";
import { container } from "../infrastructure/di/container";
import { useEntityPanel } from "@/shared/hooks/useEntityPanel";
import { ASSETS_URLS } from "@/config/constants";
import { toast } from "react-toastify";
import type { SortDirection } from "@/shared/components/pagination-data/PaginatedDataTable";

type ActiveContentKind = "supervisor" | "staff" | null;

type AssignmentQuery = {
    page?: number;
    size?: number;
    search?: string;
    sort?: AssignmentSort;
};

const createEmptyDraft = (): StaffSupervisionInfo => ({
    id: 0,
    staffId: 0,
    scopeType: SupervisionScopeType.BranchSelectedStaff,
    scopeName: "",
    isActive: true,
    avatar: "",
    firstName: "",
    lastName: ""
});

export const useSupervisors = () => {
    const [draft, setDraft] = useState<StaffSupervisionInfo>(createEmptyDraft());
    const resetDraft = useCallback(() => {
        setDraft(createEmptyDraft());
    }, []);
    const [supervisorData, setSupervosorData] = useState<PaginatedResponse<StaffSupervisionInfo>>()
    const [page, setPage] = useState(1)
    const [size, setSize] = useState(8)
    const [search, setSearch] = useState("")

    const [assignmentData, setAssignmentData] = useState<PaginatedResponse<StaffSupervisionAssignmentInfo>>()
    const [assignmentPage, setAssignmentPage] = useState(1)
    const [assignmentSize, setAssignmentSize] = useState(10)
    const [assignmentSearch, setAssignmentSearch] = useState("")
    const [assignmentSort, setAssignmentSort] = useState<AssignmentSort>({ sortBy: null, sortDirection: null })
    const searchTimer = useRef<number | null>(null)
    const [activeContent, setActiveContent] = useState<ActiveContentKind>(null)
    const [selectedSupervisorId, setSelectedSupervisorId] = useState<number | null>(null)
    const [assignmentStaffId, setAssignmentStaffId] = useState(0)
    const [savingAssignment, setSavingAssignment] = useState(false)

    const {
            panel,
            panelVisible,
            openCreate,
            openEdit,
            showPanel,
            closePanel,
        } = useEntityPanel<StaffSupervisionInfo, StaffSupervisionInfo>({
            createEmptyDraft,
            toDraft: (spr) => ({ ...spr }),
            setDraft,
            resetDraft,
        });

    const openCreateSupervisor = () => {
            setActiveContent("supervisor");
            openCreate();
        };
    
        const openEditSupervisor = (supervisor: StaffSupervisionInfo) => {
            setActiveContent("supervisor");
            openEdit(supervisor);
        };
    
        const openAddStaff = () => {
            if (selectedSupervisorId === null) return;
            setAssignmentStaffId(0);
            setActiveContent("staff");
            showPanel({ type: "form", mode: "create" });
        };
    
        const getSupervisors = async () => {
            try {
                const res = await container.staffSupervisionRepository.list({ page: page, search: search, size: size })
                setSupervosorData(res);
                if (res.data.length > 0) {
                    selectSupervisor(res.data[0])
                }
            } catch {
    
            }
        }
    
        const selectSupervisor = (it: StaffSupervisionInfo) => {
            setDraft(it)
            getAssignmentSupervisor(it.id)
        }
    
        const getAssignmentSupervisor = async (id: number, query: AssignmentQuery = {}) => {
            setSelectedSupervisorId(id);
            const params = {
                page: query.page ?? assignmentPage,
                size: query.size ?? assignmentSize,
                search: query.search ?? assignmentSearch,
            };
            try {
                const res = await container.staffSupervisionRepository.listAssignment(id, params, query.sort ?? assignmentSort)
                setAssignmentData(res);
            } catch {
    
            }
        }
    
        const handleAssignmentSort = (columnId: string, nextDirection: SortDirection) => {
            const nextSort: AssignmentSort = {
                sortBy: nextDirection ? columnId : null,
                sortDirection: nextDirection,
            };
            setAssignmentSort(nextSort);
            setAssignmentPage(1);
            if (selectedSupervisorId !== null) getAssignmentSupervisor(selectedSupervisorId, { page: 1, sort: nextSort });
        }
    
        const handleAssignmentSearch = (value: string) => {
            setAssignmentSearch(value);
            if (searchTimer.current !== null) window.clearTimeout(searchTimer.current);
            searchTimer.current = window.setTimeout(() => {
                setAssignmentPage(1);
                if (selectedSupervisorId !== null) getAssignmentSupervisor(selectedSupervisorId, { page: 1, search: value });
            }, 300);
        }
    
        const handleAssignmentSizeChange = (nextSize: number) => {
            setAssignmentSize(nextSize);
            setAssignmentPage(1);
            if (selectedSupervisorId !== null) getAssignmentSupervisor(selectedSupervisorId, { page: 1, size: nextSize });
        }
    
        const deleteAssignmentSupervisor = async (id: number) => {
            try {
                const res = await container.staffSupervisionRepository.deleteAssignment(id)
            } catch {
    
            }
        }
    
        useEffect(() => {
            getSupervisors();
            return () => {
                if (searchTimer.current !== null) window.clearTimeout(searchTimer.current);
            };
        }, []);
    
        const avatarUrl = (supervisor: StaffSupervisionInfo) => (
            supervisor.avatar && !supervisor.avatar.includes("null")
                ? `${ASSETS_URLS.staffAvatars}${supervisor.avatar}`
                : undefined
        );
    
        const saveSupervisor = async () => {
            try {
                await container.staffSupervisionRepository.save(draft)
                closePanel()
                resetDraft()
                getSupervisors()
            } catch {
    
            }
        };
    
        const saveAssignment = async () => {
            if (selectedSupervisorId === null || assignmentStaffId === 0) return;
    
            setSavingAssignment(true);
            try {
                await container.staffSupervisionRepository.assignment({
                    id: 0,
                    supervisionId: selectedSupervisorId,
                    staffId: assignmentStaffId
                });
                closePanel();
                setAssignmentStaffId(0);
                getAssignmentSupervisor(selectedSupervisorId);
            } catch (error) {
                toast.error(error instanceof Error ? error.message : "No se pudo agregar el staff.");
            } finally {
                setSavingAssignment(false);
            }
        };


    return {
        supervisor: {
            draft,
            supervisorData,
            page,
            size,
            search,
            selectedSupervisorId,
            avatarUrl,
            createEmptyDraft,
            openCreateSupervisor,
            openEditSupervisor,
            saveSupervisor,
            setDraft,
            resetDraft,
            selectSupervisor
        },
        assignment: {
            assignmentData,
            assignmentStaffId,
            page: assignmentPage,
            size: assignmentSearch,
            search: assignmentSearch,
            assignmentSort,
            savingAssignment,
            deleteAssignmentSupervisor,
            getAssignmentSupervisor,
            handleAssignmentSort,
            handleAssignmentSearch,
            handleAssignmentSizeChange,
            openAddStaff,
            saveAssignment,
            setAssignmentStaffId,
            setPage: setAssignmentPage
        },
        drawer: {
            activeContent,
            panel,
            panelVisible,
            closePanel
        }
    }
}