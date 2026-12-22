import {
  CircleAlert,
  CircleCheck,
  FileText,
  LoaderCircle,
  RotateCcw,
} from "lucide-react";
import type { ProcessResult, UploadStatus } from "../types";
import { UNEXPECTED_PROCESSING_ERROR_MESSAGE } from "../utils/errors";
import { DocumentResult } from "./DocumentResult";

interface ProcessingStatusProps {
  status: UploadStatus;
  result: ProcessResult | null;
  error: string | null;
  hasSelectedFile: boolean;
  onRetry: () => void;
}

const STATUS_LABELS: Record<UploadStatus, string> = {
  idle: "Ready",
  processing: "Processing",
  complete: "Complete",
  failed: "Failed",
};

const STATUS_TEXT_CLASSES: Record<UploadStatus, string> = {
  idle: "text-ink-600",
  processing: "text-brand-700",
  complete: "text-success-700",
  failed: "text-danger-700",
};

const STATUS_ICON_WELL_CLASSES: Record<UploadStatus, string> = {
  idle: "border-line bg-canvas-soft text-ink-500",
  processing: "border-brand-200 bg-brand-50 text-brand-700",
  complete: "border-success-200 bg-success-50 text-success-700",
  failed: "border-danger-200 bg-danger-50 text-danger-600",
};

export function ProcessingStatus({
  status,
  result,
  error,
  hasSelectedFile,
  onRetry,
}: ProcessingStatusProps) {
  return (
    <section
      aria-labelledby="status-heading"
      className="rounded-xl border border-line bg-white shadow-card"
    >
      <div className="flex items-center justify-between gap-3 px-5 py-4 sm:px-6">
        <h2 id="status-heading" className="text-base font-semibold text-ink-950">
          Status
        </h2>
        <span className={`text-sm font-medium ${STATUS_TEXT_CLASSES[status]}`}>
          {STATUS_LABELS[status]}
        </span>
      </div>

      <div className="border-t border-line-soft p-5 sm:p-6">
        <div className="flex items-start gap-4">
          {/*
            The same icon well stays anchored across every status so the
            loading ring, success check, and error mark share one position.
          */}
          <div
            aria-hidden="true"
            className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${STATUS_ICON_WELL_CLASSES[status]}`}
          >
            {status === "idle" && <FileText className="h-5 w-5" />}

            {status === "processing" && (
              <LoaderCircle className="h-5 w-5 animate-spin motion-reduce:animate-none" />
            )}

            {status === "complete" && (
              <>
                <span className="status-success-ring" />
                <CircleCheck className="status-pop h-5 w-5" />
              </>
            )}

            {status === "failed" && <CircleAlert className="status-pop h-5 w-5" />}
          </div>

          <div
            key={status}
            className={`min-w-0 flex-1 ${
              status === "idle" ? "" : "status-swap"
            }`}
          >
            {status === "idle" && (
              <>
                <p className="text-[15px] font-medium text-ink-950">
                  {hasSelectedFile
                    ? "Ready to process"
                    : "Waiting for a document"}
                </p>
                <p className="mt-1 text-sm text-ink-600">
                  {hasSelectedFile
                    ? "Choose Process Document to begin."
                    : "Select a PDF above to get started."}
                </p>
              </>
            )}

            {status === "processing" && (
              <div role="status">
                <p className="text-[15px] font-medium text-ink-950">
                  Processing...
                </p>
                <p className="mt-1 text-sm text-ink-600">
                  This usually takes a few seconds.
                </p>
              </div>
            )}

            {status === "complete" && result !== null && (
              <div role="status">
                <p className="text-[15px] font-semibold text-success-800">
                  Processing complete
                </p>
                <p className="mt-1 text-sm text-ink-600">
                  Your document has been processed.
                </p>
                <DocumentResult result={result} />
              </div>
            )}

            {status === "failed" && (
              <div role="alert">
                <p className="text-[15px] font-semibold text-danger-900">
                  Processing failed
                </p>
                <p className="mt-1 break-words text-sm text-danger-800">
                  {error ?? UNEXPECTED_PROCESSING_ERROR_MESSAGE}
                </p>
                <button
                  type="button"
                  onClick={onRetry}
                  className="mt-4 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:w-auto"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Try Again
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
