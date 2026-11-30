export type BadgeVariant = "success" | "danger" | "warning" | "neutral";

interface BadgeAppProps {
    label: string;
    variant?: BadgeVariant;
    showDot?: boolean;
    className?: string;
}

const variantStyles: Record<BadgeVariant, { container: string; dot: string }> = {
    success: {
        container: "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400",
        dot: "bg-green-600 dark:bg-green-400",
    },
    danger: {
        container: "bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400",
        dot: "bg-red-600 dark:bg-red-400",
    },
    warning: {
        container: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
        dot: "bg-amber-600 dark:bg-amber-400",
    },
    neutral: {
        container: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
        dot: "bg-slate-500 dark:bg-slate-400",
    },
};

export default function BadgeApp({
    label,
    variant = "neutral",
    showDot = true,
    className = "",
}: BadgeAppProps) {
    const styles = variantStyles[variant];

    return (
        <span
            className={`inline-flex w-fit items-center gap-2 rounded-2xl px-2.5 py-1 text-[13px] font-semibold leading-none ${styles.container} ${className}`}
        >
            {showDot && <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />}
            {label}
        </span>
    );
}