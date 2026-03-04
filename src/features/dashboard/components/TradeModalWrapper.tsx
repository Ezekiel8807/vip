import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { IoMdClose } from 'react-icons/io';
import { createPortal } from 'react-dom';
import { useEffect, useState } from 'react';
import BackIconButton from '../../../components/BackIconButton';

interface TradeModalWrapperProps {
  title: string;
  open: boolean;
  onClose: () => void;
  onGoBack?: () => void;
  className?: string;
  children: React.ReactNode;
}

export default function TradeModalWrapper({
  title,
  open,
  onClose,
  onGoBack,
  className,
  children,
}: TradeModalWrapperProps) {
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.section
          initial={{ opacity: 'var(--x-from)' }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 'var(--x-from)' }}
          transition={{ duration: 0.2 }}
          className="fixed inset-x-0 top-0 z-50 h-full bg-black/50 dark:bg-[#121212]/90 xl:z-auto xl:bg-off-white xl:pl-[15.375rem] xl:pt-[6rem] xl:dark:bg-[#121212]"
        >
          <div
            className="absolute inset-0 xl:hidden"
            role="button"
            aria-label="Close Modal"
            tabIndex={0}
            onClick={onClose}
            onKeyDown={(e) => {
              if (e.key === 'Esc') onClose();
            }}
          />
          <div className="relative h-full sm:h-[calc(100%-5.25rem)] xl:h-full">
            <motion.div
              initial={{ x: 'var(--x-from)', y: 'var(--y-from)' }}
              animate={{ x: 'var(--x-to)', y: 'var(--y-to)' }}
              exit={{ x: 'var(--x-from)', y: 'var(--y-from)' }}
              transition={{ ease: 'linear', duration: 0.2 }}
              className={cn(
                '[--y-to:0% absolute bottom-0 left-1/2 flex h-full w-[98vw] max-w-[42rem] flex-col overflow-y-auto bg-white px-4 pb-[6.25rem] [--x-from:-50%] [--x-to:-50%] [--y-from:100%] [--y-to:0%] dark:bg-[#121212] sm:bottom-auto sm:top-1/2 sm:h-fit sm:max-h-[95%] sm:rounded-2xl sm:px-10 sm:pb-[1.875rem] sm:[--y-from:100%] sm:[--y-to:-50%] sm:dark:bg-[#0A0A0A] xl:relative xl:left-0 xl:top-0 xl:[--x-from:0%] xl:[--x-to:0%] xl:[--y-from:0%] xl:[--y-to:0%]',
                className
              )}
            >
              <header className="sticky top-0 z-20 flex justify-between bg-white pb-8 pt-[1.875rem] dark:bg-[#121212] sm:dark:bg-[#0A0A0A]">
                <div className="-ml-2 flex items-center gap-1">
                  <BackIconButton
                    className="hover:bg-gray-200 dark:hover:bg-gray-800"
                    onClick={onGoBack}
                  />
                  <h4 className="font-bold">{title}</h4>
                </div>
                <button
                  type="button"
                  className="grid size-6 shrink-0 place-content-center rounded-full bg-black text-white hover:bg-gray-700 dark:bg-white dark:text-black dark:hover:bg-gray-300"
                  onClick={onClose}
                >
                  <IoMdClose size={13} />
                </button>
              </header>
              {children}
            </motion.div>
          </div>
        </motion.section>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
