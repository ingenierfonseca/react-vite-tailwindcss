import type { ReactNode } from "react";

export interface RowAction<T> {
    id: string;
    label: string;
    icon?: ReactNode;
    onClick: (item: T) => void;
    hidden?: (item: T) => boolean;
    disabled?: (item: T) => boolean;
    variant?: "default" | "danger";
}