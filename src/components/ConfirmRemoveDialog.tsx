import { useLayoutEffect, useRef } from "react";
import type { MouseEvent, SyntheticEvent } from "react";
import { Trash2, X } from "lucide-react";

interface ConfirmRemoveDialogProps {
  open: boolean;
  fileName: string;
  onCancel: () => void;
  onConfirm: () => void;
}

const FOCUS_RING_CLASSES = "focus-visible:outline-2 focus-visible:outline-offset-2";

export function ConfirmRemoveDialog({
  open,
  fileName,
  onCancel,
  onConfirm,
}: ConfirmRemoveDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (!open) {
      if (dialog.open) {
        dialog.close();
      }
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (!dialog.open) {
      dialog.showModal();
    }
    cancelButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;

      if (dialog.open) {
        dialog.close();
      }
    };
  }, [open]);

  const handleDialogCancel = (event: SyntheticEvent<HTMLDialogElement>): void => {
    // Escape should close our controlled dialog rather than closing it natively.
    event.preventDefault();
    onCancel();
  };

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>): void => {
    if (event.target === event.currentTarget) {
      onCancel();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleDialogCancel}
      onClick={handleBackdropClick}
      aria-labelledby="remove-document-title"
      aria-describedby="remove-document-description"
      className="m-auto max-h-[calc(100vh-2rem)] w-[calc(100%-2rem)] max-w-sm overflow-y-auto rounded-xl border border-line bg-white p-0 text-ink-800 shadow-[0_24px_64px_-24px_rgba(20,32,45,0.55)] backdrop:bg-ink-950/50"
    >
      {open && (
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <h2
              id="remove-document-title"
              className="text-base font-semibold text-ink-950"
            >
              Remove document?
            </h2>
            <button
              type="button"
              onClick={onCancel}
              aria-label="Close confirmation"
              className={`-mr-1 -mt-1 inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-ink-500 hover:bg-canvas-soft hover:text-ink-800 ${FOCUS_RING_CLASSES} outline-brand-600`}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p
            id="remove-document-description"
            className="mt-2 break-words text-sm leading-relaxed text-ink-600"
          >
            This will remove{" "}
            <span className="font-medium text-ink-900">{fileName}</span> and clear
            the current result.
          </p>

          <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              ref={cancelButtonRef}
              type="button"
              onClick={onCancel}
              className={`inline-flex cursor-pointer items-center justify-center rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-medium text-ink-700 hover:bg-canvas-soft hover:text-ink-900 ${FOCUS_RING_CLASSES} outline-brand-600`}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 ${FOCUS_RING_CLASSES} outline-rose-600`}
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Remove document
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
