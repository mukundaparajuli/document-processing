import { FileCheck2, FileText, LoaderCircle } from "lucide-react";
import { ConfirmRemoveDialog } from "./components/ConfirmRemoveDialog";
import { FileUpload } from "./components/FileUpload";
import { ProcessingStatus } from "./components/ProcessingStatus";
import { useDocumentProcessor } from "./hooks/useDocumentProcessor";

export default function App() {
  const {
    selectedFile,
    status,
    result,
    validationError,
    processingError,
    isProcessing,
    isRemoveDialogOpen,
    selectFile,
    requestRemove,
    cancelRemove,
    confirmRemove,
    processSelectedFile,
  } = useDocumentProcessor();

  return (
    <div className="flex min-h-screen flex-col text-ink-800">
      <header className="border-b border-line bg-white">
        <div className="mx-auto w-full max-w-2xl px-4 py-5 sm:px-6 sm:py-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-700 text-white">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </span>
            <h1 className="text-xl font-semibold tracking-[-0.02em] text-ink-950 sm:text-2xl">
              Document Processing Portal
            </h1>
          </div>
          <p className="mt-2 text-sm text-ink-600">
            Secure document upload and processing.
          </p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-14 pt-6 sm:px-6 sm:pb-16 sm:pt-8">
        <div className="space-y-5">
          <section
            aria-labelledby="upload-heading"
            className="rounded-xl border border-line bg-white shadow-card"
          >
            <div className="px-5 py-4 sm:px-6">
              <h2
                id="upload-heading"
                className="text-base font-semibold text-ink-950"
              >
                Upload document
              </h2>
            </div>

            <div className="border-t border-line-soft p-5 sm:p-6">
              <FileUpload
                selectedFile={selectedFile}
                validationError={validationError}
                disabled={isProcessing}
                onFileSelected={selectFile}
                onRequestRemove={requestRemove}
              />

              <button
                type="button"
                onClick={processSelectedFile}
                disabled={!selectedFile || isProcessing}
                aria-busy={isProcessing}
                className="mt-5 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:bg-canvas-soft disabled:text-ink-500 sm:w-auto"
              >
                {isProcessing ? (
                  <LoaderCircle
                    className="h-4 w-4 animate-spin motion-reduce:animate-none"
                    aria-hidden="true"
                  />
                ) : (
                  <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                )}
                Process Document
              </button>
            </div>
          </section>

          <ProcessingStatus
            status={status}
            result={result}
            error={processingError}
            hasSelectedFile={selectedFile !== null}
            onRetry={processSelectedFile}
          />
        </div>
      </main>

      <ConfirmRemoveDialog
        open={isRemoveDialogOpen && selectedFile !== null}
        fileName={selectedFile?.name ?? ""}
        onCancel={cancelRemove}
        onConfirm={confirmRemove}
      />
    </div>
  );
}
