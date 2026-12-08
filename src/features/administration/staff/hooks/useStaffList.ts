import { useCatalog } from "@/shared/hooks/useCatalog";
import type { Staff } from "@/domain/staff.type";
import { StaffService } from "@/services/staff/staff.service";
import { useCallback, useEffect, useRef, useState } from "react";
import { ASSETS_URLS } from "@/config/constants";

const createEmptyStaff = (): Staff => ({
    id: 0,
    dniTypeId: 1,
    dni: "",
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    birthDate: "",
    gender: "",
    avatar: "",
    departmentId: 0,
    cityId:0,
    jobPositionId: 0,
    hireDate: "",
    isActive: true
});

type PanelState =
    | { type: "profile"; }
    | { type: "form"; }
    | { type: "others"; }
    | null;

export const useStaffList = () => {
    const { setItem, ...rest } = useCatalog<Staff | null>({ fetchFn: StaffService.get });
    const [panelVisible, setPanelVisible] = useState(false);
    const closeTimer = useRef<number | null>(null);
    const closeWaiters = useRef<Array<() => void>>([]);
    const [panel, setPanel] = useState<PanelState>(null);
    const animationFrame = useRef<number | null>(null);
    const panelClassName = "dark:bg-slate-800";
    const panelWidthClassName = "md:w-7/12 md:max-w-none";

    const resolveCloseWaiters = useCallback(() => {
        closeWaiters.current.splice(0).forEach((resolve) => resolve());
    }, []);

    useEffect(() => () => {
        if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
        resolveCloseWaiters();
    }, [resolveCloseWaiters]);

    const openCreate = () => {
        const staff = createEmptyStaff();
        setItem(staff)
        showPanel({ type: "form" });
    };

    const openEdit = (staff: Staff) => {
        const snapshot = { ...staff };
        setItem(snapshot)
        showPanel({ type: "form" });
    };

    const showPanel = (nextPanel: NonNullable<PanelState>) => {
        if (closeTimer.current !== null) {
            window.clearTimeout(closeTimer.current);
            closeTimer.current = null;
            resolveCloseWaiters();
        }
        setPanel(nextPanel);
        if (!panelVisible) {
            if (animationFrame.current !== null) window.cancelAnimationFrame(animationFrame.current);
            animationFrame.current = window.requestAnimationFrame(() => {
                setPanelVisible(true);
                animationFrame.current = null;
            });
        }
    };

    const closePanel = (): Promise<void> => {
        setPanelVisible(false);
        if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);

        return new Promise((resolve) => {
            closeWaiters.current.push(resolve);
            closeTimer.current = window.setTimeout(() => {
                setPanel(null);
                setItem(null);
                closeTimer.current = null;
                resolveCloseWaiters();
            }, 500);
        });
    };

    const avatarUrl = (staff: Staff) => (
        staff.avatar && !staff.avatar.includes("null")
          ? `${ASSETS_URLS.staffAvatars}${staff.avatar}`
          : undefined
    );

    return { setItem, general: {...rest}, avatarUrl, closePanel, openCreate, openEdit, showPanel, panel, panelClassName, panelWidthClassName, panelVisible };
};
