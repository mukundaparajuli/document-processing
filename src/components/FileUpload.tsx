import { useEffect, useId, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import {
  CircleAlert,
  CloudUpload,
  FileText,
  FolderOpen,
  X,
} from "lucide-react";
import { DOCUMENT_RULES, MAX_FILE_SIZE_LABEL } from "../config/documentRules";
import { formatFileSize } from "../utils/fileValidation";

interface FileUploadProps {
  selectedFile: File | null;
  validationError: string | null;
  disabled: boolean;
  onFileSelected: (file: File) => void;
  onRequestRemove: () => void;
}

const brandFocusRingClasses =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600";
const roseFocusRingClasses =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500";

export function FileUpload({
  selectedFile,
  validationError,
  disabled,
  onFileSelected,
  onRequestRemove,
}: FileUploadProps) {
  const helpId = useId();
  const errorId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const browseButtonRef = useRef<HTMLButtonElement>(null);
  const hadSelectedFileRef = useRef(false);
  const dragDepthRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  // After the selected file is removed, return focus to the upload control.
  useEffect(() => {
    if (selectedFile) {
      hadSelectedFileRef.current = true;
      return;
    }

    if (hadSelectedFileRef.current) {
      hadSelectedFileRef.current = false;
      browseButtonRef.current?.focus();
    }
  }, [selectedFile]);

  const openFilePicker = (): void => {
    if (disabled) {
      return;
    }
    inputRef.current?.click();
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    // Reset the input so choosing the same file again still fires onChange.
    input.value = "";

    if (file) {
      onFileSelected(file);
    }
  };

  const handleDragEnter = (event: DragEvent<HTMLDivElement>): void => {
    event.preventDefault();

    if (disabled) {
      return;
    }

    dragDepthRef.current += 1;
    setIsDragging(true);
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>): void => {
    event.preventDefault();
    event.dataTransfer.dropEffect = disabled ? "none" : "copy";
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>): void => {
    event.preventDefault();

    if (disabled) {
      return;
    }

    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);

    if (dragDepthRef.current === 0) {
      setIsDragging(false);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>): void => {
    event.preventDefault();
    dragDepthRef.current = 0;
    setIsDragging(false);

    if (disabled) {
      return;
    }

    const file = event.dataTransfer.files?.[0];

    if (file) {
      onFileSelected(file);
    }
  };

  const isActiveDrag = isDragging && !disabled;

  const dropZoneClasses = disabled
    ? "border-line bg-canvas-soft/60"
    : isActiveDrag
      ? "border-brand-500 bg-brand-50"
      : "border-line bg-canvas-soft/40";

  return (
    <div>
      {/*
        The input is hidden and opened by the visible "Browse Files" button so
        keyboard and screen reader users get a single, clearly labelled control.
      */}
      <input
        ref={inputRef}
        type="file"
        accept={`${DOCUMENT_RULES.extensionLabel},${DOCUMENT_RULES.acceptedMimeType}`}
        className="hidden"
        onChange={handleInputChange}
        disabled={disabled}
        aria-label="Choose a PDF document"
      />

      <div
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`flex flex-col items-center justify-center rounded-xl border border-dashed px-4 py-8 text-center sm:py-10 ${dropZoneClasses}`}
      >
        <CloudUpload
          className={`h-6 w-6 ${disabled ? "text-ink-400" : "text-brand-600"}`}
          aria-hidden="true"
        />

        <p className="mt-3 text-[15px] font-medium text-ink-900">
          {isActiveDrag ? "Drop the PDF to upload" : "Drag and drop your PDF here"}
        </p>
        <p className="mt-1 text-[13px] text-ink-500">or</p>

        <button
          ref={browseButtonRef}
          type="button"
          onClick={openFilePicker}
          disabled={disabled}
          className={`mt-3 inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 py-2 text-sm font-medium text-ink-800 hover:border-brand-200 hover:text-brand-800 disabled:cursor-not-allowed disabled:border-line-soft disabled:bg-canvas-soft disabled:text-ink-400 ${brandFocusRingClasses}`}
        >
          <FolderOpen className="h-4 w-4" aria-hidden="true" />
          Browse Files
        </button>

        <p id={helpId} className="mt-3 text-xs text-ink-500">
          {DOCUMENT_RULES.formatLabel} only &middot; Maximum file size{" "}
          {MAX_FILE_SIZE_LABEL}
        </p>
      </div>

      {validationError && (
        <div
          id={errorId}
          role="alert"
          className="mt-3 flex items-start gap-2.5 rounded-lg border border-danger-200 bg-danger-50 px-3.5 py-3"
        >
          <CircleAlert
            className="mt-0.5 h-4 w-4 shrink-0 text-danger-600"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-danger-900">File not accepted</p>
            <p className="mt-1 break-words text-[13px] leading-relaxed text-danger-800">
              {validationError}
            </p>
          </div>
        </div>
      )}

      {selectedFile && (
        <div className="mt-3 flex flex-col gap-3 rounded-lg border border-line bg-canvas-soft/40 p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand-100 bg-brand-50 text-brand-700">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-500">
                Selected document
              </p>
              <p className="mt-0.5 break-all text-[15px] font-medium leading-snug text-ink-950">
                {selectedFile.name}
              </p>
              <p className="mt-1 text-xs text-ink-600">
                {formatFileSize(selectedFile.size)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onRequestRemove}
            disabled={disabled}
            aria-haspopup="dialog"
            aria-label={`Remove ${selectedFile.name}`}
            className={`inline-flex cursor-pointer items-center justify-center gap-1.5 self-start rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[13px] font-semibold text-rose-700 hover:border-rose-300 hover:bg-rose-100 hover:text-rose-800 disabled:cursor-not-allowed disabled:border-line-soft disabled:bg-canvas-soft disabled:text-ink-400 sm:self-center ${roseFocusRingClasses}`}
          >
            <X className="h-4 w-4" aria-hidden="true" />
            Remove
          </button>
        </div>
      )}
    </div>
  );
}
