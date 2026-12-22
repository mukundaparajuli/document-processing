export const UNEXPECTED_PROCESSING_ERROR_MESSAGE =
  "An unexpected error occurred while processing the document. Please try again.";

/**
 * Normalizes anything thrown by a service into a user-facing message.
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return UNEXPECTED_PROCESSING_ERROR_MESSAGE;
}
