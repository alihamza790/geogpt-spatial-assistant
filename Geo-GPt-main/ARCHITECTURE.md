# System Architecture

## Overview
GeoGPT is a web-based GIS (Geographic Information System) analysis tool that leverages Artificial Intelligence to assist users in analyzing spatial data. The system is built using a modern decoupled architecture with a Next.js frontend and a FastAPI backend.

## High-Level Architecture

```mermaid
graph TD
    User[User] -->|Interacts| Frontend[Next.js Frontend]
    Frontend -->|HTTP Requests| Backend[FastAPI Backend]
    Backend -->|OpenAI API| AI[OpenAI GPT-4o]
    Backend -->|File Processing| Data[Spatial Data Processing]
    Data -->|Raster| Rasterio[Rasterio]
    Data -->|Vector| Geopandas[Geopandas]
    Data -->|QGIS| XML[XML Parser]
```

### 1. Frontend (Client-Side)
- **Framework**: Next.js (React)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Responsibilities**:
  - User Interface for chat and file uploads.
  - Rendering charts and maps.
  - State management for chat history and file context.
  - Communication with the backend via REST API.

### 2. Backend (Server-Side)
- **Framework**: FastAPI
- **Language**: Python 3.x
- **Runtime**: Uvicorn
- **Responsibilities**:
  - Handling API requests (Uploads, Chat).
  - Processing spatial data files (GeoTIFF, Shapefiles, QGIS).
  - Generating visualizations (Matplotlib, Seaborn).
  - Orchestrating AI interactions.
  - Managing temporary file storage.

### 3. External Services
- **OpenAI API**: Used for natural language processing and generating GIS-specific insights (`gpt-4o` model).
- **Render**: Cloud platform for deployment (inferred from configuration).

### 4. Data Storage
- **In-Memory**: Currently, uploaded file metadata and paths are stored in an in-memory dictionary (`file_storage`).
- **Temporary Files**: Uploaded files are stored in the system's temporary directory during processing.

---

# FastAPI Architecture

The backend is built as a monolithic FastAPI application contained primarily within `backend/main.py`. It follows a functional structure where logic is grouped by capability.

## Core Components

### 1. Application Entry Point
- **Instance**: `app = FastAPI(...)`
- **Configuration**: Includes CORS middleware to allow requests from the frontend.

### 2. Pydantic Models (Data Validation)
Strict typing is enforced using Pydantic models for request and response bodies:
- **`ChatRequest`**: Validates user messages, API keys, and history.
- **`ChatResponse`**: Structured response containing text, charts, tables, and images.
- **`UploadResponse`**: Returns file metadata and session IDs.
- **`ChartData` / `TableData`**: Standardized formats for frontend rendering.

### 3. API Endpoints
- **`GET /`**: Health check endpoint.
- **`POST /api/upload`**:
  - Handles multipart/form-data uploads.
  - Supports `.qgz`, `.tif`, `.shp`, `.geojson`, `.kml`, `.zip`.
  - Routes files to specific analyzers based on extension.
- **`POST /api/chat`**:
  - Main interaction hub.
  - Integrates context from uploaded files.
  - Calls OpenAI for text responses.
  - Contains logic for deterministic chart generation based on user intent (e.g., "show histogram").

### 4. Logic Modules

#### Data Analysis
- **`analyze_geotiff`**: Uses `rasterio` to extract bands, CRS, bounds, and statistics.
- **`analyze_vector`**: Uses `geopandas` to read attributes, geometry types, and coordinate systems.
- **`parse_qgis_project`**: Parses XML content of QGIS project files to list layers and extents.

#### Visualization Engine
- Uses `matplotlib` (Agg backend) and `seaborn` to generate static images.
- Images are converted to Base64 strings for direct embedding in JSON responses.
- Supported types: Histograms, Heatmaps, Bar Charts, Pie Charts, Line Charts.

#### AI Integration
- **`generate_ai_response`**: Constructs a system prompt enriched with file metadata.
- Maintains conversation context using a sliding window of history.

## Directory Structure
```
backend/
├── main.py           # Core application logic
├── Procfile          # Deployment command
├── requirements.txt  # Python dependencies
└── .python-version   # Python version specification
```
