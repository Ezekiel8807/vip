'use client';

import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  useEffect,
  useCallback,
  useRef,
} from 'react';

interface PopoverProps {
  children: React.ReactNode;
  position?: 'left' | 'right';
}

interface PopoverContextValues {
  open: boolean;
  style: React.CSSProperties | undefined;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleUpdateStyle: () => void;
  nodeRef: React.MutableRefObject<HTMLDivElement | null>;
  triggerRef: React.MutableRefObject<HTMLButtonElement | null>;
}

const PopoverContext = createContext<PopoverContextValues | undefined>(undefined);

export const usePopover = () => {
  const context = useContext(PopoverContext);
  if (context === undefined) throw new Error('usePopover cannot be use outside popover context');
  return context;
};

const Popover: React.FC<PopoverProps> = ({ position = 'left', children }) => {
  const [style, setStyle] = useState<React.CSSProperties | undefined>();
  const [open, setOpen] = useState<boolean>(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const nodeRef = useRef<HTMLDivElement | null>(null);

  const handleUpdateStyle = useCallback(() => {
    if (!triggerRef.current || !nodeRef.current) return;

    const nodeRect = nodeRef.current.getBoundingClientRect();
    const triggerRect = triggerRef.current.getBoundingClientRect();
    const { clientHeight } = document.documentElement;
    const { clientWidth } = document.documentElement;
    const availableSpaceAbove = triggerRect.top;
    const availableSpaceBelow = clientHeight - triggerRect.bottom;
    const horizontalCordinate =
      position === 'right' ? clientWidth - triggerRect.right : triggerRect.left;
    if (availableSpaceAbove >= nodeRect.height) {
      setStyle({
        opacity: 1,
        bottom: availableSpaceBelow + triggerRect.height,
        [position]: horizontalCordinate,
      });
    }
    if (availableSpaceBelow >= nodeRect.height) {
      setStyle({
        opacity: 1,
        top: triggerRect.bottom,
        [position]: horizontalCordinate,
      });
    }
    if (availableSpaceAbove < nodeRect.height && availableSpaceBelow < nodeRect.height) {
      setStyle({
        opacity: 1,
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
      });
    }
  }, [position]);

  useEffect(() => {
    const handleDetectClickOut = (event: MouseEvent) => {
      if (triggerRef.current && triggerRef.current.contains(event.target as Node)) {
        setOpen(true);
        requestAnimationFrame(() => handleUpdateStyle());
      }
      if (nodeRef.current && !nodeRef.current.contains(event.target as Node)) {
        setOpen(false);
        setStyle(undefined);
      }
    };

    document.addEventListener('mousedown', handleDetectClickOut);
    return () => document.removeEventListener('mousedown', handleDetectClickOut);
  }, [handleUpdateStyle, open]);

  useEffect(() => {
    const handleResize = () => {
      if (open) {
        requestAnimationFrame(() => handleUpdateStyle());
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleResize, true);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleResize);
    };
  }, [open, handleUpdateStyle]);

  const contextValues = useMemo(
    () => ({
      open,
      setOpen,
      nodeRef,
      triggerRef,
      style,
      handleUpdateStyle,
    }),
    [open, setOpen, nodeRef, triggerRef, style, handleUpdateStyle]
  );

  return <PopoverContext.Provider value={contextValues}>{children}</PopoverContext.Provider>;
};

export default Popover;
