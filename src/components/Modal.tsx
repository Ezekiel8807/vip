'use client';

import { ReactNode, useEffect, useCallback, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { IoMdClose } from 'react-icons/io';
import { cn } from '@/lib/utils';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  isNotCloseOnClickOutside?: boolean;
}

const Modal: React.FC<ModalProps> = ({
  isNotCloseOnClickOutside = false,
  open,
  onClose,
  children,
  className,
}) => {
  const [mounted, setMounted] = useState<boolean>(false);

  const handleEscClose = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isNotCloseOnClickOutside) onClose();
    },
    [onClose, isNotCloseOnClickOutside]
  );

  const handleBackdropClick = () => {
    if (!isNotCloseOnClickOutside) {
      onClose();
    }
  };

  useEffect(() => {
    setMounted(true);

    if (open) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscClose);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      window.removeEventListener('keydown', handleEscClose);
      document.body.style.overflow = '';
    };
  }, [open, handleEscClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          role="button"
          tabIndex={0}
          className="fixed inset-0 z-[99] cursor-default bg-black/40"
          onClick={handleBackdropClick}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && !isNotCloseOnClickOutside) onClose();
          }}
        >
          <motion.div
            className={cn(
              'absolute bottom-0 left-1/2 flex max-h-[95vh] w-full -translate-x-1/2 flex-col overflow-hidden rounded-t-[36px] bg-background py-7 [--x-from:-50%] [--x-to:-50%] [--y-from:100%] [--y-to:0%] sm:bottom-auto sm:top-1/2 sm:max-w-[31.25rem] sm:-translate-y-1/2 sm:rounded-2xl sm:[--y-from:100%] sm:[--y-to:-50%]',
              className
            )}
            onClick={(e) => e.stopPropagation()}
            initial={{ x: 'var(--x-from)', y: 'var(--y-from)', opacity: 0, scale: 0.95 }}
            animate={{ x: 'var(--x-to)', y: 'var(--y-to)', opacity: 1, scale: 1 }}
            exit={{ x: 'var(--x-from)', y: 'var(--y-from)', opacity: 0, scale: 0.95 }}
            transition={{ opacity: { duration: 0.2 }, y: { duration: 0.3 } }}
          >
            <button
              type="button"
              className="absolute right-4 z-10 ml-auto grid size-6 place-content-center rounded-full bg-black text-white hover:bg-gray-700 sm:right-10"
              onClick={onClose}
            >
              <IoMdClose />
            </button>
            <div
              className={cn(
                'overflow-y-auto px-4',
                isNotCloseOnClickOutside ? 'sm:px-6' : 'sm:px-10'
              )}
            >
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default Modal;
