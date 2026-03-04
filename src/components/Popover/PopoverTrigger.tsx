'use client';

/* eslint-disable react/jsx-props-no-spreading */
import React, { ComponentProps } from 'react';
import { usePopover } from '.';

interface PopoverTriggerProps extends Omit<ComponentProps<'button'>, 'ref' | 'type'> {}

const PopoverTrigger: React.FC<PopoverTriggerProps> = ({
  onMouseDown,
  onClick,
  children,
  ...buttonProps
}) => {
  const { triggerRef } = usePopover();

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(e);
      }}
      ref={triggerRef}
      type="button"
      {...buttonProps}
    >
      {children}
    </button>
  );
};

export default PopoverTrigger;
