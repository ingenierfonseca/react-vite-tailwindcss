import { X } from 'lucide-react';

interface ModalFullScreenProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export default function ModalFullScreen({ isOpen, onClose, title, children }: ModalFullScreenProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      {/* 1. Overlay (Fondo oscuro con desenfoque) */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose} 
      />

      {/* 2. Contenedor del Modal */}
      <div className="relative w-full h-full bg-white  rounded-3xl shadow-2xl border border-slate-200/50 /50 overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Cabecera */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100 ">
          <h3 className="text-xl font-bold text-ink">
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
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}