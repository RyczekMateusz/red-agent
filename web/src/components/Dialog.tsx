import clsx from 'clsx';
import { useEffect, useRef } from 'react';
import type { PropsWithChildren } from 'react';
import { Button } from './Button';
import { CloseIcon } from './icons';

type Dialog = {
  title: string;
  size?: 'sm' | 'md';
  open: boolean;
  onClose: () => void;
};

export const Dialog = ({
  title,
  open,
  onClose,
  size = 'sm',
  children,
}: PropsWithChildren<Dialog>) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Only showModal() adds the backdrop, closes on Escape and traps the focus.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      className={clsx(
        'm-auto w-[calc(100%-2rem)] p-5 open:flex flex-col gap-5 border-t-2 border-edge-key bg-surface-key text-primary max-w-110 backdrop:bg-surface-well/80',
        size === 'md' && 'max-w-150',
      )}
    >
      <span className="pr-10 font-display text-title-lg">{title}</span>

      <Button
        variant="ghost"
        size="icon-sm"
        className="absolute top-2 right-2"
        aria-label="Zamknij"
        onClick={onClose}
      >
        <CloseIcon size={22} />
      </Button>

      {children}
    </dialog>
  );
};
