import { X } from 'lucide-react';
import ConfirmDialog from '../alert-modal/ConfirmDialog';
import type { ReactElement } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  icon?: ReactElement
  children: React.ReactNode;
  foot?: React.ReactNode;
  textBtnConfirm: string,
  clickBtnConfirm: () => void;
  disabled?: boolean
}

export default function Modal({ title, description, textBtnConfirm, icon, isOpen, onClose, children, foot, clickBtnConfirm, disabled = false }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      {/* 1. Overlay (Fondo oscuro con desenfoque) */}
      <div 
        className="absolute inset-0 bg-surface-muted/40 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose} 
      />

      {/* 2. Contenedor del Modal */}
      <div className="relative w-3xl bg-surface rounded-3xl shadow-2xl dark:border dark:border-border overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Cabecera */}
        <div className="flex items-center justify-between p-6 bg-primary  dark:border-b dark:border-border">
          <div className='flex items-center gap-2'>
            {icon}
            <div>
              <p className="text-md font-bold text-primary-foreground">
                {title}
              </p>
              <p className='text-sm text-primary-foreground/60'>{description}</p>
            </div>
          </div>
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

        {/* Pie del Modal (Opcional) */}
        <div className="flex justify-end gap-3 p-6 bg-surface">
          {foot && foot}
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold border border-border text-ink-muted hover:bg-surface-muted rounded-xl transition-all"
          >
            Cancelar
          </button>
          <ConfirmDialog
            title="Confirmar Acción"
            description="¿Estás seguro de que deseas realizar esta acción?"
            onConfirm={clickBtnConfirm}
            trigger={
              <button className={`px-6 py-2 text-sm font-semibold ${disabled ? 'bg-primary/70 text-white/70 cursor-not-allowed' : 'text-white hover:text-white/70 bg-primary hover:bg-primary/70 cursor-pointer'} rounded-xl shadow-lg shadow-indigo-600/20 transition-all active:scale-95`}
              disabled={disabled}>
                {textBtnConfirm}
              </button>
            }
          />
        </div>
      </div>
    </div>
  );
}