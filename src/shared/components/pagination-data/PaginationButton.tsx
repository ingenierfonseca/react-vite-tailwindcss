interface PaginationButtonProps {
    onClick: () => void;
    disabled?: boolean;
    children: React.ReactNode;
    active?: boolean;
    isClassNone?: boolean
}

export default function PaginationButton({ onClick, disabled, children, active, isClassNone }: PaginationButtonProps) {
    return (
        <button 
            onClick={onClick} 
            disabled={disabled} 
            className={`flex justify-center items-center p-2 w-8 h-8 rounded-xl ${isClassNone ? "" : `border border-border ${disabled ? 'text-ink-muted border-border cursor-not-allowed' : active ? 'bg-primary text-white border-0 font-bold' : 'bg-surface hover:bg-surface/50 cursor-pointer'}`}`}>
            {children}
        </button>
    )
}