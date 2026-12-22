import { useRef, useState } from "react";
import { documentService } from "../services/documentService";
import type { ProcessResult, UploadStatus } from "../types";
import { getErrorMessage } from "../utils/errors";
import { validatePdfFile } from "../utils/fileValidation";

export interface DocumentProcessor {
  selectedFile: File | null;
  status: UploadStatus;
  result: ProcessResult | null;
  validationError: string | null;
  processingError: string | null;
  isProcessing: boolean;
  isRemoveDialogOpen: boolean;
  selectFile: (file: File) => void;
  requestRemove: () => void;
  cancelRemove: () => void;
  confirmRemove: () => void;
  processSelectedFile: () => void;
}

/**
 * Owns the document-processing state machine so the page component stays
 * presentational and the logic can be reused or tested independently.
 */
export function useDocumentProcessor(): DocumentProcessor {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [status, setStatus] = useState<UploadStatus>("idle");
  const [result, setResult] = useState<ProcessResult | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [processingError, setProcessingError] = useState<string | null>(null);
  const [isRemoveDialogOpen, setIsRemoveDialogOpen] = useState(false);
  const processingRef = useRef(false);

  const isProcessing = status === "processing";

  const resetProcessingState = (): void => {
    setStatus("idle");
    setResult(null);
    setProcessingError(null);
  };

  const selectFile = (file: File): void => {
    if (processingRef.current) {
      return;
    }

    const error = validatePdfFile(file);

    // Any new selection attempt clears the previous file, result, and error.
    // An invalid file therefore leaves no valid file selected for processing.
    setIsRemoveDialogOpen(false);
    setSelectedFile(error ? null : file);
    setValidationError(error);
    resetProcessingState();
  };

  const requestRemove = (): void => {
    if (processingRef.current || !selectedFile) {
      return;
    }

    setIsRemoveDialogOpen(true);
  };

  const cancelRemove = (): void => {
    setIsRemoveDialogOpen(false);
  };

  const confirmRemove = (): void => {
    if (processingRef.current) {
      setIsRemoveDialogOpen(false);
      return;
    }

    setIsRemoveDialogOpen(false);
    setSelectedFile(null);
    setValidationError(null);
    resetProcessingState();
  };

  const runProcessing = async (file: File): Promise<void> => {
    // The ref guard prevents duplicate submissions even before React re-renders.
    if (processingRef.current) {
      return;
    }

    processingRef.current = true;
    setIsRemoveDialogOpen(false);
    setStatus("processing");
    setResult(null);
    setProcessingError(null);

    try {
      const processedResult = await documentService.processDocument(file);
      setResult(processedResult);
      setStatus("complete");
    } catch (error: unknown) {
      setResult(null);
      setProcessingError(getErrorMessage(error));
      setStatus("failed");
    } finally {
      processingRef.current = false;
    }
  };

  const processSelectedFile = (): void => {
    if (!selectedFile) {
      return;
    }

    void runProcessing(selectedFile);
  };

  return {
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
  };
}
