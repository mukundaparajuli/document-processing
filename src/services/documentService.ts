import type { ProcessResult } from "../types";
import { processDocument as processDocumentMock } from "./mockApi";

/**
 * Contract the UI depends on. Swap the implementation below for a real HTTP
 * client without touching components or state logic.
 */
export interface DocumentProcessingService {
  processDocument(file: File): Promise<ProcessResult>;
}

export const documentService: DocumentProcessingService = {
  processDocument: (file) => processDocumentMock(file),
};
