/**
 * Single source of truth for document upload constraints.
 * Change these values here rather than hard-coding them in components or
 * validation helpers.
 */
export const DOCUMENT_RULES = {
  acceptedMimeType: "application/pdf",
  acceptedExtensionPattern: /\.pdf$/i,
  extensionLabel: ".pdf",
  formatLabel: "PDF",
  maxFileSizeMb: 10,
} as const;

export const MAX_FILE_SIZE_BYTES =
  DOCUMENT_RULES.maxFileSizeMb * 1024 * 1024;
export const MAX_FILE_SIZE_LABEL = `${DOCUMENT_RULES.maxFileSizeMb} MB`;
