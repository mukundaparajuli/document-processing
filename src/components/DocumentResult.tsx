import type { ProcessResult } from "../types";

interface DocumentResultProps {
  result: ProcessResult;
}

export function DocumentResult({ result }: DocumentResultProps) {
  return (
    <dl
      aria-label="Processing result"
      className="status-details mt-4 grid gap-3 rounded-lg border border-success-200/80 bg-success-50/60 p-4 sm:grid-cols-2"
    >
      <div className="status-detail-item">
        <dt className="text-xs text-ink-500">Document ID</dt>
        <dd className="mt-1 break-all text-base font-semibold tabular-nums text-ink-950">
          {result.documentId}
        </dd>
      </div>

      <div className="status-detail-item">
        <dt className="text-xs text-ink-500">Total pages</dt>
        <dd className="mt-1 text-base font-semibold tabular-nums text-ink-950">
          {result.pages} {result.pages === 1 ? "page" : "pages"}
        </dd>
      </div>
    </dl>
  );
}
