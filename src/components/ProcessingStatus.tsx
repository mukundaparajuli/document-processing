import { CircleAlert, LoaderCircle, RotateCcw } from "lucide-react";
import type { ProcessResult } from "../services/mockApi";
import type { UploadStatus } from "../types";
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

const FALLBACK_ERROR_MESSAGE =
  "An unexpected error occurred while processing the document. Please try again.";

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
        {status === "idle" && (
          <div role="status">
            <p className="text-[15px] font-medium text-ink-950">
              {hasSelectedFile ? "Ready to process" : "Waiting for a document"}
            </p>
            <p className="mt-1 text-sm text-ink-600">
              {hasSelectedFile
                ? "Choose Process Document to begin."
                : "Select a PDF above to get started."}
            </p>
          </div>
        )}

        {status === "processing" && (
          <div role="status">
            <p className="flex items-center gap-2 text-[15px] font-medium text-ink-950">
              <LoaderCircle
                className="h-4 w-4 animate-spin text-brand-600 motion-reduce:animate-none"
                aria-hidden="true"
              />
              Processing...
            </p>
            <p className="mt-1 text-sm text-ink-600">
              This usually takes a few seconds.
            </p>
          </div>
        )}

        {status === "complete" && result !== null && (
          <DocumentResult result={result} />
        )}

        {status === "failed" && (
          <div role="alert">
            <div className="flex items-start gap-2">
              <CircleAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-danger-600"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-[15px] font-semibold text-danger-900">
                  Processing failed
                </p>
                <p className="mt-1 break-words text-sm text-danger-800">
                  {error ?? FALLBACK_ERROR_MESSAGE}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:w-auto"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Try Again
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
