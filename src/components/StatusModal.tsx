import React, { ReactNode } from 'react';
import Modal from './Modal';
import InfoGlowingCircle from './InfoGlowingCircle';
import ErrorGlowingCircle from './ErrorGlowingCircle';
import SuccessGlowingCircle from './SuccessGlowingCircle';
import { Button } from './ui/button';

interface StatusModalProps {
  open: boolean;
  title?: ReactNode;
  type: ModalStatus;
  description?: string;
  actionText?: string;
  onActionClick?: () => void;
  onClose: () => void;
  children?: ReactNode;
}

export default function StatusModal({
  open,
  type,
  title,
  description,
  actionText,
  onActionClick,
  onClose,
  children,
}: StatusModalProps) {
  return (
    <Modal open={open} onClose={onClose}>
      <div className="mt-8 flex flex-col items-center justify-center p-7">
        {type === 'info' && <InfoGlowingCircle />}
        {type === 'error' && <ErrorGlowingCircle />}
        {type === 'success' && <SuccessGlowingCircle />}
        <div className="mt-10 flex flex-col items-center justify-center space-y-5">
          {title && <div className="text-xl font-bold">{title}</div>}
          {description && <p className="whitespace-pre-line text-center text-sm">{description}</p>}
          {actionText && onActionClick && (
            <Button
              onClick={() => {
                onClose();
                onActionClick();
              }}
              className="w-full"
            >
              {actionText}
            </Button>
          )}
          {children}
        </div>
      </div>
    </Modal>
  );
}
