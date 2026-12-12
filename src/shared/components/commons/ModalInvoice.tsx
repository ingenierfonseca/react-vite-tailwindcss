import { X } from 'lucide-react';
import { createPortal } from 'react-dom';

interface ModalInvoiceProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
}

export default function ModalInvoice({ title, isOpen, onClose, children }: ModalInvoiceProps) {
    if (!isOpen) return null;

    return createPortal(
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
            {/* 1. Overlay (Fondo oscuro con desenfoque) */}
            <div
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300"
                onClick={onClose}
            />

            {/* 2. Contenedor del Modal */}
            <div className="relative w-3xl bg-white  rounded shadow-2xl dark:border /50 overflow-hidden animate-in zoom-in-95 duration-200">
                {/* Cabecera */}
                <div className="flex items-center justify-between pt-12 pb-1 px-6 bg-primary  dark:border-b ">
                    <h3 className="text-xl font-bold text-white">
                        {title}
                    </h3>
                    <button
                        onClick={onClose}
                        className="p-2 text-ink hover:text-ink-muted hover:bg-surface-muted rounded-full transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>
                {/* Cuerpo del Modal */}
                <div className="h-screen">

                    {children}
                </div>
            </div>
        </div>,
        document.body,
    );
}
