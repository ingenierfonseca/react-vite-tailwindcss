import { useEffect, type ReactNode } from "react";

interface SlideOverPanelProps {
    open: boolean;
    ariaLabel: string;
    children: ReactNode;
    onClose?: () => void;
}

export function SlideOverPanel({
    open,
    ariaLabel,
    children,
    onClose
}: SlideOverPanelProps) {
    useEffect(() => {
        if (!open || !onClose) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [open, onClose]);

    const className = "dark:bg-slate-800";
    const widthClassName = "md:w-7/12 md:max-w-none";

    return (
        <div className="pointer-events-none fixed inset-0 z-50" role="presentation">
            <div
                className={`pointer-events-auto fixed right-0 top-0 z-10 overflow-y-auto bg-white shadow-2xl transition-transform duration-500 ease-in-out dark:bg-slate-900 
                    ${""} ${className} ${
                    open ? "translate-x-0" : "translate-x-full"
                }`}
                role="dialog"
                aria-modal="true"
                aria-label={ariaLabel}
                inert={!open}
            >
                {children}
            </div>
        </div>
    );
}