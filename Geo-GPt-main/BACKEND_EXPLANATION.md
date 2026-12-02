# Backend Code Explanation (Deep Dive)
**File**: `backend/main.py`

This document provides a line-by-line and section-by-section explanation of the GeoGPT backend. The backend is built using **FastAPI**, a modern, fast (high-performance) web framework for building APIs with Python 3.6+.

---

## 1. Imports and Dependencies

The code begins by importing necessary libraries. Each serves a specific purpose in the GIS and Web ecosystem.

*   **System & IO**: `os`, `io`, `json`, `base64`, `zipfile`, `tempfile`, `shutil`, `pathlib`.
    *   Used for file handling, creating temporary files for uploads, and encoding images to strings so they can be sent over JSON.
*   **Data Science**: `numpy` (numerical operations), `pandas` (dataframes).
*   **Visualization**: `matplotlib`, `seaborn`.
    *   `matplotlib.use('Agg')`: **Crucial**. This tells Matplotlib to use a non-interactive backend. Since this is running on a server, we cannot pop up windows. We only want to generate image files/buffers.
*   **GIS (Geospatial)**:
    *   `rasterio`: The standard library for reading Raster data (GeoTIFFs).
    *   `geopandas`: The standard library for reading Vector data (Shapefiles, GeoJSON).
    *   `xml.etree.ElementTree`: Used to parse QGIS project files (`.qgs`), which are XML-based.
*   **Web Framework**: `fastapi`, `pydantic` (data validation), `uvicorn` (server).
*   **AI**: `openai` (official client for GPT-4).

---

## 2. App Configuration & CORS

```python
app = FastAPI(...)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    ...
)
```

*   **FastAPI App**: Initializes the application server.
*   **CORS (Cross-Origin Resource Sharing)**: This is security configuration. It allows the Frontend (running on `localhost:3000`) to talk to this Backend (running on `localhost:8000`). Without this, the browser would block the requests.

---

## 3. Data Models (Pydantic)

FastAPI uses Pydantic to validate data coming in and going out. This ensures we don't get crashes due to missing fields.

*   **`ChatRequest`**: Defines what the frontend sends when asking a question.
    *   `message`: The user's question.
    *   `api_key`: The OpenAI key (passed from frontend for security).
    *   `file_id`: The ID of the file they are talking about.
    *   `history`: Previous chat messages (for context).
*   **`ChatResponse`**: Defines what we send back.
    *   `response`: The text from GPT-4.
    *   `charts`: A list of generated charts (base64 images).
*   **`UploadResponse`**: Returns the `file_id` and extracted metadata after a file is uploaded.

---

## 4. Helper Functions

### `fig_to_base64(fig)`
This is a utility function used by all visualization tools.
1.  Takes a Matplotlib `Figure` object.
2.  Saves it to an in-memory bytes buffer (`io.BytesIO`) instead of a file on disk.
3.  Encodes those bytes into a Base64 string.
4.  **Why?** This allows us to send the image directly inside the JSON response to the frontend, avoiding the need to host static image files and manage URLs.

---

## 5. Core Analysis Logic

This is the "Brain" of the GIS processing.

### `parse_qgis_project(file_path)`
*   **Input**: Path to a `.qgz` (zipped) or `.qgs` (xml) file.
*   **Logic**:
    *   If it's `.qgz`, it unzips it to find the `.qgs` file.
    *   It uses `ElementTree` to walk through the XML structure.
    *   It looks for tags like `<maplayer>`, `<layername>`, `<extent>`, and `<crs>`.
*   **Output**: A dictionary containing the project name, a list of layers, and the map extent.

### `analyze_geotiff(file_path)`
*   **Input**: Path to a `.tif` file.
*   **Logic**:
    *   Uses `rasterio.open()`.
    *   Reads metadata: Width, Height, CRS, Number of Bands.
    *   **Statistics**: It loops through every band (layer of the image) and calculates Min, Max, Mean, and Std Dev.
    *   *Optimization*: It uses `np.nanmean` to ignore "No Data" values (common in satellite imagery).
*   **Output**: Detailed statistical metadata about the raster.

### `analyze_vector(file_path)`
*   **Input**: Path to `.shp`, `.geojson`, etc.
*   **Logic**:
    *   Uses `geopandas.read_file()`.
    *   Extracts the Coordinate Reference System (CRS).
    *   Counts features (rows).
    *   Determines Geometry Type (Point, Line, Polygon).
    *   **Sample Data**: Extracts the first 5 rows of the attribute table so the AI can see what the data looks like.
*   **Output**: Metadata and a data sample.

---

## 6. Visualization Engine

These functions (`create_histogram`, `create_heatmap`, `create_bar_chart`, etc.) wrap Matplotlib.
*   They take raw data (lists or dictionaries).
*   They create a plot using `seaborn` (for better aesthetics).
*   They return the Base64 string using the helper function.
*   **Design Choice**: These are "stateless". They don't know about the file, they just plot the data given to them.

---

## 7. AI Logic (`generate_ai_response`)

This function orchestrates the conversation with OpenAI.
1.  **Context Building**: It takes the `metadata` extracted earlier (e.g., "This is a raster with 3 bands...").
2.  **System Prompt**: It constructs a prompt that tells GPT-4: "You are GeoGPT... Here is the metadata...".
    *   *Crucial*: This is how the AI answers questions about the file without seeing the file itself.
3.  **API Call**: Sends the messages to OpenAI.
4.  **Return**: Returns the text response.

---

## 8. API Endpoints

### `POST /api/upload`
1.  **Validation**: Checks if the file extension is supported.
2.  **Temp Storage**: Writes the uploaded file stream to a temporary file on the server's disk.
3.  **Switch Case**:
    *   If `.qgz` -> call `parse_qgis_project`
    *   If `.tif` -> call `analyze_geotiff`
    *   If `.shp` -> call `analyze_vector`
4.  **In-Memory Store**: Saves the metadata and file path into the `file_storage` dictionary, keyed by a random `file_id`.
5.  **Response**: Returns the `file_id` to the frontend.

### `POST /api/chat`
This is the most complex endpoint.
1.  **Context Retrieval**: Uses the `file_id` from the request to look up the file path and metadata in `file_storage`.
2.  **AI Generation**: Calls `generate_ai_response` to get the text answer.
3.  **Intent Detection & Charting**:
    *   It looks at the user's message for keywords (e.g., "histogram", "pie chart").
    *   It checks the `file_type`.
    *   **Example Logic**:
        *   If file is **Vector** AND user asks for **"Bar Chart"**:
            *   It looks for a categorical column in the data.
            *   It calculates value counts.
            *   It calls `create_bar_chart`.
            *   It appends the result to the response.
4.  **Response**: Returns a JSON object containing the AI text and any generated chart images.

---

## Summary of Flow
1.  **User** uploads file -> **Backend** saves to temp & analyzes metadata -> returns ID.
2.  **User** asks question -> **Backend** retrieves metadata -> sends to **AI**.
3.  **Backend** checks if user wants a chart -> generates chart from temp file -> sends **Text + Chart** back.
