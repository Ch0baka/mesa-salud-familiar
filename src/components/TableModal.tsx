import React, { useEffect, useId, useRef } from 'react';
import { IconX } from '../icons';

interface TableModalProps {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}

/**
 * Modal nativo <dialog closedby="any"> para ampliar tablas anchas (modo Doble Página o pantallas compactas)
 * Incluye fallback obligatorio de light-dismiss para navegadores sin soporte de HTMLDialogElement.closedBy (ej. Safari).
 */
export const TableModal: React.FC<TableModalProps> = ({
  open,
  title,
  subtitle,
  onClose,
  children,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose();
    };

    const handleBackdropFallback = (event: MouseEvent) => {
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isDialogContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!isDialogContent) {
        dialog.close();
      }
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('click', handleBackdropFallback);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('click', handleBackdropFallback);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      className="table-modal-dialog"
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as React.DialogHTMLAttributes<HTMLDialogElement>)}
    >
      <div className="table-modal-inner">
        <header className="table-modal-header">
          <div>
            <h2 id={titleId} className="table-modal-title">
              {title}
            </h2>
            {subtitle && <p className="table-modal-subtitle">{subtitle}</p>}
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => dialogRef.current?.close()}
            aria-label="Cerrar tabla ampliada"
          >
            <IconX size={18} stroke={2} aria-hidden="true" />
            <span>Cerrar</span>
          </button>
        </header>
        <div className="table-modal-body">{children}</div>
      </div>
    </dialog>
  );
};
