export type ProcessResult = { documentId: string; pages: number };

export function processDocument(file: File): Promise<ProcessResult> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.3) {
        reject(new Error("Processing failed. Please try again."));
      } else {
        resolve({
          documentId: "DOC-" + Math.floor(Math.random() * 100000),
          pages: Math.max(1, Math.round(file.size / 50000)),
        });
      }
    }, 2000);
  });
}
