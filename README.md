# GeoGPT

GeoGPT is an AI-assisted geospatial exploration interface. It combines a conversational workspace with an interactive map so users can ask questions about GIS datasets, request visual summaries, and inspect spatial context.

> **Repository scope:** This repository contains the Next.js frontend only. The chat and upload experience expects a separate GeoGPT-compatible API service. No `backend/` directory or backend implementation is included here, so upload and AI chat require that service to be available.

---

## Contents

- [Product overview](#product-overview)
- [Features](#features)
- [Technology stack](#technology-stack)
- [Architecture and data flow](#architecture-and-data-flow)
- [Requirements](#requirements)
- [Getting started](#getting-started)
- [Configuration](#configuration)
- [Using GeoGPT](#using-geogpt)
- [Backend integration contract](#backend-integration-contract)
- [Project structure](#project-structure)
- [Available commands](#available-commands)
- [Deployment](#deployment)
- [Security and data handling](#security-and-data-handling)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## Product overview

GeoGPT aims to make GIS data easier to explore through natural-language interaction. The frontend provides:

- A responsive landing site and in-app documentation.
- A chat workspace with conversation history and GIS file selection.
- An interactive Leaflet map with standard and satellite basemaps.
- Client-side preferences for the API endpoint, OpenAI key, and a user-defined cost limit.
- Chat rendering for Markdown, charts, and images returned by the API.

The frontend is an interface and orchestration layer; the geospatial processing and AI response generation are expected to be provided by the separately deployed backend.

## Features

### Geospatial workspace

- Upload control for QGIS project files, GeoTIFFs, vector data, and zipped shapefiles.
- Map view with OpenStreetMap and Esri World Imagery basemaps.
- Map click coordinate selection and a bounds/extent overlay when bounds are returned by the API.
- Responsive chat/map layout with mobile view switching.

The file picker accepts `.qgz`, `.qgs`, `.tif`, `.tiff`, `.shp`, `.geojson`, `.json`, `.kml`, and `.zip`. A file being selectable in the browser does **not** guarantee the backend can parse it. For shapefiles, include all associated files in a ZIP archive and confirm that the backend supports the archive format.

### AI chat and reporting

- Natural-language prompts and starter prompt templates.
- Optional voice input where supported by the browser's Web Speech implementation.
- Markdown and GitHub-Flavored Markdown rendering.
- Chart and image display for supported API responses.
- PDF export of the conversation.
- Local usage display and an optional client-side cost threshold.

Backend capabilities, supported models, GIS operations, upload limits, and usage accounting depend on the API service connected to the frontend.

## Technology stack

| Area | Technologies |
| --- | --- |
| Web framework | Next.js 16 (App Router) |
| UI runtime | React 19, React DOM 19 |
| Language | TypeScript 5, strict TypeScript configuration |
| Styling | Tailwind CSS 4, PostCSS, `tw-animate-css` |
| UI primitives | Radix UI components, custom reusable components, `class-variance-authority`, `clsx`, `tailwind-merge` |
| Icons and motion | Lucide React, Framer Motion / Motion |
| Application state | Zustand with browser persistence |
| Mapping | Leaflet and React Leaflet |
| Data visualization | Recharts and custom chart rendering |
| Chat content | `react-markdown`, `remark-gfm`, `rehype-highlight` |
| Browser speech input | `react-speech-recognition` |
| PDF export | jsPDF, html2canvas, FileSaver |
| Linting | ESLint 9 with the Next.js ESLint configuration |
| Optional API integrations | Supabase client packages and OpenAI SDK are present in dependencies; the frontend's active chat flow calls the configured GeoGPT HTTP API |

Dependency versions and scripts are defined in [`package.json`](./package.json) and locked in [`package-lock.json`](./package-lock.json).

## Architecture and data flow

```mermaid
flowchart LR
    U[User] --> F[GeoGPT Next.js frontend]
    F -->|POST /api/upload| B[GeoGPT-compatible backend]
    F -->|POST /api/chat| B
    F --> M[Leaflet map and external map tiles]
    B --> G[GIS processing and AI provider]
    B -->|Response, metadata, charts and images| F
```

### Frontend responsibilities

- Routes and page composition use the Next.js App Router under `app/`.
- The geospatial application is assembled in `app/geogpt/page.tsx`.
- Chat, map, settings, and navigation are implemented as React components.
- Zustand stores client-side conversations, selected file metadata, settings, usage display values, and UI state.
- The API base URL is read from `NEXT_PUBLIC_API_URL`; if unset, the chat client uses `http://localhost:8000`.

### Backend boundary

The frontend makes HTTP requests to `/api/upload` and `/api/chat`. This repository does not include the backend implementation, its Python dependency files, or its deployment runtime. Any statements about actual analysis results, AI-provider support, persistence, authentication, rate limiting, or server-side security must therefore be verified against the backend deployment.

### Client-side persistence

Zustand persistence stores selected application state in browser `localStorage` under `geogpt-storage`. The persisted state includes the API key, conversations, file metadata, usage statistics, and cost limit. The actual uploaded file contents are sent to the backend and are not stored in the frontend's Zustand file list.

## Requirements

- Node.js 20.9 or later (Node.js 20 LTS is recommended).
- npm.
- A compatible GeoGPT backend for file upload and AI chat functionality.
- A modern browser. Voice input requires browser support for speech recognition.

## Getting started

### 1. Clone and install

```bash
git clone <repository-url>
cd Geo-GPt-main
npm ci
```

If you do not have a lockfile-compatible npm installation, use `npm install` instead of `npm ci`.

### 2. Configure the API endpoint

Create `.env.local` in the project root:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Replace the value with the base URL of your backend when it is running elsewhere. The value is a public frontend configuration value, not a secret.

### 3. Start the frontend

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The marketing site and documentation can be viewed without the backend; the upload and chat workflows need the backend to be running and reachable.

### 4. Configure an AI key in the app

Open the GeoGPT workspace at `/geogpt`, open **Settings**, and enter the OpenAI API key expected by your configured backend. The frontend persists this value in browser `localStorage` and includes it in chat requests. Confirm the backend's provider and key-handling behavior before use.

## Configuration

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | No | `http://localhost:8000` | Base URL used by the browser for GeoGPT API requests. Set this before building/deploying the frontend. |

Do not put private credentials in `NEXT_PUBLIC_*` variables. Next.js exposes these values to client-side code.

## Using GeoGPT

1. Start the frontend and connect it to a compatible backend.
2. Visit `/geogpt` and upload a dataset supported by that backend.
3. Wait for the backend's upload response and summary.
4. Ask a question in the chat or choose a prompt from the Tools menu.
5. Inspect text, charts, and images returned by the API; use the map controls to switch basemaps, select coordinates, or inspect a returned spatial extent.
6. Optionally export the conversation as a PDF.

Example prompts:

- “Show me the statistics for this file.”
- “What coordinate reference system is used?”
- “Create a histogram of the elevation column.”
- “Summarize the layers in this project.”

The exact answer and available analyses depend on the connected backend and the contents of the uploaded dataset.

## Backend integration contract

The current frontend expects the following HTTP interface. These are client expectations, not proof that a backend implementation or endpoint is included in this repository.

### `POST /api/upload`

- Request: `multipart/form-data` with a `file` field.
- Expected response fields used by the client: `file_id`, `file_type`, `metadata`, and `summary`.
- When available, `metadata.bounds` can contain `top`, `bottom`, `left`, and `right` values for the map extent.

### `POST /api/chat`

- Request: JSON.

```json
{
  "message": "Show a summary of the uploaded dataset",
  "api_key": "user-provided-provider-key",
  "file_id": "backend-file-id",
  "history": [
    { "role": "user", "content": "Earlier question" },
    { "role": "assistant", "content": "Earlier answer" }
  ]
}
```

- Expected response: JSON containing at least a `response` string. The frontend can also display supported `charts` and `images` fields when returned.
- The client sends up to the five latest existing messages as conversation history.

Use the configured API base URL without a trailing path such as `/api`; the frontend appends `/api/chat` and `/api/upload`.

## Project structure

```text
app/
  docs/                  In-app product and API documentation pages
  geogpt/                Main geospatial chat workspace route
  privacy/               Privacy information page
  terms/                 Terms page
  globals.css            Global styles and Tailwind theme
  layout.tsx             Root application layout
  page.tsx               Marketing home page
components/
  geogpt/                Chat, map, sidebar, chart, and settings UI
  ui/                    Reusable UI primitives and feedback components
  *.tsx                  Landing page sections
hooks/                   Shared React hooks
lib/
  geogpt-store.ts        Zustand state and persistence
  pdf-utils.ts           PDF report generation
  toast-store.ts         Toast notification state
  utils.ts               Shared utilities
public/                  Static assets
```

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server with Turbopack. |
| `npm run build` | Create a production build with Turbopack. |
| `npm run start` | Serve the production build; run `npm run build` first. |
| `npm run lint` | Run ESLint. |

There is no test script defined in the current `package.json`.

## Deployment

Deploy the frontend as a Next.js application and deploy the API service separately. Configure `NEXT_PUBLIC_API_URL` to the public backend base URL **at build time**, then build and start the frontend with:

```bash
npm ci
npm run build
npm run start
```

The repository includes a [`render.yaml`](./render.yaml) blueprint that references a `backend/` directory. That directory is not present in this checkout, so the blueprint cannot deploy the backend from this repository as-is. Update the blueprint or connect the backend source before using it.

For production, configure the backend's allowed origins to include the deployed frontend origin and ensure its upload, API-key, and data-retention policies are appropriate for the datasets being processed.

## Security and data handling

- The frontend stores the OpenAI API key in browser `localStorage`; it is not encrypted by the frontend. Anyone or any script with access to that browser profile may be able to read it.
- The key is included in each chat request to the configured backend. Protect the backend connection with HTTPS and review how that service handles, logs, and forwards credentials.
- Uploaded file contents are sent to the configured backend. This repository does not define backend storage, retention, deletion, or provider-sharing behavior.
- `NEXT_PUBLIC_API_URL` is public and must never contain a secret.
- The displayed cost limit is a client-side guard, not an authoritative billing or quota enforcement mechanism.
- Leaflet basemap tiles are loaded from third-party tile services (OpenStreetMap or Esri), which may receive network requests from users' browsers.
- The frontend repository does not implement user sign-in or server-side authorization for these API calls.

Do not use the application with confidential or regulated data until the complete frontend/backend deployment and its data-handling controls have been reviewed.

## Troubleshooting

| Symptom | Things to check |
| --- | --- |
| Chat or upload reports a connection error | Confirm the backend is running, `NEXT_PUBLIC_API_URL` is correct, and the backend allows requests from the frontend origin. Restart/rebuild the frontend after changing the environment variable. |
| Upload is rejected | Confirm that the backend supports the selected file format, archive structure, and file size. The frontend file picker does not validate backend capabilities. |
| Map is blank or basemap tiles fail | Check browser network access to the selected tile provider and inspect the browser console for tile or attribution errors. |
| Microphone control is unavailable | Use a browser that supports the Web Speech API and grant microphone permissions. |
| Production page still calls localhost | Set `NEXT_PUBLIC_API_URL` in the deployment environment before building the frontend, then create a fresh build. |

## Contributing

1. Create a focused branch for your change.
2. Keep changes consistent with the existing App Router, TypeScript, and component patterns.
3. Run the relevant checks before opening a pull request:

   ```bash
   npm run lint
   npm run build
   ```

4. Include a clear summary, validation results, and any backend or environment requirements.

## License

No license file is included in this repository. Add a `LICENSE` file before redistributing this project or declaring its licensing terms.
