export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

const BYTES_PER_MEGABYTE = 1024 * 1024;
const PDF_MIME_TYPE = "application/pdf";
const PDF_EXTENSION_PATTERN = /\.pdf$/i;

/**
 * Formats a byte count as megabytes with exactly one decimal place.
 */
export function formatFileSize(bytes: number): string {
  return `${(bytes / BYTES_PER_MEGABYTE).toFixed(1)} MB`;
}

/**
 * Validates that a file is a PDF (by MIME type and extension) and is no
 * larger than 10 MB. Returns a descriptive error message, or null when valid.
 */
export function validatePdfFile(file: File): string | null {
  const errors: string[] = [];
  const hasPdfMimeType = file.type.toLowerCase() === PDF_MIME_TYPE;
  const hasPdfExtension = PDF_EXTENSION_PATTERN.test(file.name);

  if (!hasPdfMimeType && !hasPdfExtension) {
    errors.push(
      `"${file.name}" is not a PDF file. Select a file with a .pdf extension and the application/pdf file type.`,
    );
  } else if (!hasPdfMimeType) {
    errors.push(
      `"${file.name}" has a .pdf extension, but its file type is not application/pdf. Select a valid PDF file.`,
    );
  } else if (!hasPdfExtension) {
    errors.push(`"${file.name}" must have a .pdf file extension.`);
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    errors.push(
      `"${file.name}" exceeds the 10 MB size limit. Select a file that is 10 MB or smaller.`,
    );
  }

  return errors.length > 0 ? errors.join(" ") : null;
}
