# Document Processing Portal

A simple, responsive document upload and processing interface built for the Arovia Health Full-Stack Developer Intern Practical Assessment. Users can select or drag and drop a PDF, validate it, send it to a mock processing API, and see a clear success or failure result.

## Technology Stack

- React 19
- TypeScript (strict mode)
- Vite
- Tailwind CSS v4
- Lucide React
- IBM Plex Sans (self-hosted via `@fontsource-variable/ibm-plex-sans`)

## Installation

Prerequisites: Node.js `20.19+` or `22.12+` (required by Vite 8) and npm.

```bash
git clone https://github.com/mukundaparajuli/document-processing.git
cd document-processing
npm install
```

## Development

```bash
npm run dev
```

Vite prints the local development URL (by default, `http://localhost:5173`).

## Build

```bash
npm run build
```

This runs the TypeScript type checker and creates a production build in `dist/`. To preview the production build locally:

```bash
npm run preview
```

You can also run the type checker on its own with `npm run typecheck`.

## How It Works

1. **Select a document.** Use the **Browse Files** button or drag and drop a file onto the upload area.
2. **Validate the file.** The file must have the `application/pdf` MIME type, a `.pdf` extension, and be no larger than 10 MB (`10 * 1024 * 1024` bytes). Both the MIME type and extension are checked, so a renamed non-PDF file is rejected. Validation problems appear inline with a descriptive message; browser alerts are never used.
3. **Review the selection.** A valid file is stored in React state and shown with its filename and size in MB to one decimal place. Selecting a new file, valid or invalid, clears the previous result and any previous error. An invalid file is never kept as the selected file. The rose-red **Remove** button opens a confirmation dialog; the file and status are only cleared after choosing **Remove document**. Canceling via **Cancel**, the close button, `Escape`, or clicking outside the dialog keeps the file in place.
4. **Process.** **Process Document** is disabled until a valid file is selected and remains disabled while processing, which also prevents duplicate submissions. The status panel shows a loading indicator and **Processing...** while the API call is in flight.
5. **View the result.** On success, the status changes to **Complete** and displays the returned document ID and total page count. On failure, it changes to **Failed**, displays the API error message, and offers **Try Again**, which reprocesses the same selected file without requiring another upload.

### Mock API

The processing request is handled by `src/services/mockApi.ts`, which is included exactly as provided in the assessment. It waits two seconds and then randomly fails approximately **30% of the time** with the message `Processing failed. Please try again.`; otherwise it returns a generated document ID and page count based on the file size. There is no backend or database, so results are not persisted and a page refresh resets the application.

The UI talks to the API only through `src/services/documentService.ts`. To connect a real backend, replace the implementation there without changing components or state logic.

### Configuration

Upload constraints (accepted MIME type, extension, format label, and maximum size) live in `src/config/documentRules.ts`. Validation messages and the upload hint are generated from those values, so the limit only needs to be changed in one place.

## Project Structure

```text
.
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ConfirmRemoveDialog.tsx
│   │   ├── DocumentResult.tsx
│   │   ├── FileUpload.tsx
│   │   └── ProcessingStatus.tsx
│   ├── config/
│   │   └── documentRules.ts
│   ├── hooks/
│   │   └── useDocumentProcessor.ts
│   ├── services/
│   │   ├── documentService.ts
│   │   └── mockApi.ts
│   ├── utils/
│   │   ├── errors.ts
│   │   └── fileValidation.ts
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   ├── types.ts
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Deployment

The app is a static Vite site and can be deployed to Vercel or Netlify without a backend. Use:

- **Build command:** `npm run build`
- **Output directory:** `dist`
