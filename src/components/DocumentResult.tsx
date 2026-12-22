import { CircleCheck } from "lucide-react";
import type { ProcessResult } from "../services/mockApi";

interface DocumentResultProps {
  result: ProcessResult;
}

export function DocumentResult({ result }: DocumentResultProps) {
  return (
    <div role="status" aria-labelledby="result-heading">
      <h3
        id="result-heading"
        className="flex items-center gap-2 text-[15px] font-semibold text-success-800"
      >
        <CircleCheck className="h-4 w-4 shrink-0 text-success-700" aria-hidden="true" />
        Processing complete
      </h3>

      <dl className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-ink-500">Document ID</dt>
          <dd className="mt-1 break-all text-base font-semibold tabular-nums text-ink-950">
            {result.documentId}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-ink-500">Total pages</dt>
          <dd className="mt-1 text-base font-semibold tabular-nums text-ink-950">
            {result.pages} {result.pages === 1 ? "page" : "pages"}
          </dd>
        </div>
      </dl>
    </div>
  );
}
