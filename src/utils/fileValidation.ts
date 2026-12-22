import {
  DOCUMENT_RULES,
  MAX_FILE_SIZE_BYTES,
  MAX_FILE_SIZE_LABEL,
} from "../config/documentRules";

const BYTES_PER_MEGABYTE = 1024 * 1024;

/**
 * Formats a byte count as megabytes with exactly one decimal place.
 */
export function formatFileSize(bytes: number): string {
  return `${(bytes / BYTES_PER_MEGABYTE).toFixed(1)} MB`;
}

/**
 * Validates that a file matches the accepted document rules (MIME type and
 * extension) and does not exceed the maximum size. Returns a descriptive
 * error message, or null when valid.
 */
export function validatePdfFile(file: File): string | null {
  const errors: string[] = [];
  const {
    acceptedExtensionPattern,
    acceptedMimeType,
    extensionLabel,
    formatLabel,
  } = DOCUMENT_RULES;
  const hasPdfMimeType = file.type.toLowerCase() === acceptedMimeType;
  const hasPdfExtension = acceptedExtensionPattern.test(file.name);

  if (!hasPdfMimeType && !hasPdfExtension) {
    errors.push(
      `"${file.name}" is not a ${formatLabel} file. Select a file with a ${extensionLabel} extension and the ${acceptedMimeType} file type.`,
    );
  } else if (!hasPdfMimeType) {
    errors.push(
      `"${file.name}" has a ${extensionLabel} extension, but its file type is not ${acceptedMimeType}. Select a valid ${formatLabel} file.`,
    );
  } else if (!hasPdfExtension) {
    errors.push(`"${file.name}" must have a ${extensionLabel} file extension.`);
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    errors.push(
      `"${file.name}" exceeds the ${MAX_FILE_SIZE_LABEL} size limit. Select a file that is ${MAX_FILE_SIZE_LABEL} or smaller.`,
    );
  }

  return errors.length > 0 ? errors.join(" ") : null;
}
