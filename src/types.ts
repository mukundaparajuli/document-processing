export type UploadStatus = "idle" | "processing" | "complete" | "failed";

export interface ProcessResult {
  documentId: string;
  pages: number;
}
