'use client';

/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable react/jsx-props-no-spreading */
import { AnimatePresence, motion } from 'framer-motion';
import React, { ComponentProps } from 'react';
import { createPortal } from 'react-dom';
import { usePopover } from '.';

interface PopoverContentProps extends Omit<ComponentProps<'div'>, 'ref' | 'type'> {}

interface CustomPopoverProps {
  isSwapList?: boolean;
}

const PopoverContent: React.FC<PopoverContentProps & CustomPopoverProps> = ({
  className,
  children,
  isSwapList,
  ...props
}) => {
  const { triggerRef, nodeRef, open, setOpen, style } = usePopover();

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          id="pop-over-wrapper"
          style={{
            position: 'fixed',
            zIndex: '999999',
            minWidth: !isSwapList ? triggerRef.current?.getBoundingClientRect().width : '',
            ...style,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          ref={nodeRef}
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            id="pop-over-container"
            className={className}
            {...props}
            ref={nodeRef}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={() => {}}
            aria-modal="true"
          >
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,

    document.body
  );
};

export default PopoverContent;
