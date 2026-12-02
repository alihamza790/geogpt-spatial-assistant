# Frontend Code Explanation (Deep Dive)
**Framework**: Next.js (React)
**Language**: TypeScript
**Styling**: Tailwind CSS

This document provides a detailed breakdown of the GeoGPT frontend architecture, component structure, and state management.

---

## 1. Project Structure

The frontend is organized following modern Next.js 13+ App Router conventions.

```
components/
├── geogpt/
│   ├── ChatInterface.tsx    # Main container for the chat application
│   ├── MessageList.tsx      # Renders the scrollable list of messages
│   ├── MessageItem.tsx      # Individual message bubble (User vs AI)
│   └── FileUpload.tsx       # Drag-and-drop zone for files
├── ui/                      # Reusable UI atoms (Buttons, Inputs, Cards)
└── chatgpt-prompt-input.tsx # The input box component
```

---

## 2. Core Components

### 2.1 `ChatInterface.tsx` (The Controller)
This is the main "Smart Component" that orchestrates the entire application state.

*   **State Management**:
    *   `messages`: Array of message objects `{ role: 'user' | 'assistant', content: '...' }`.
    *   `fileId`: Stores the ID returned by the backend after a successful upload.
    *   `isLoading`: Boolean flag to show spinners while waiting for AI/Uploads.
*   **Logic**:
    *   **`handleUpload`**: Receives the file from the `FileUpload` component, creates a `FormData` object, and POSTs it to `http://localhost:8000/api/upload`. On success, it saves the `file_id`.
    *   **`handleSendMessage`**:
        1.  Updates UI immediately with the user's message (Optimistic UI).
        2.  Sends the message + `fileId` + `history` to `http://localhost:8000/api/chat`.
        3.  Receives the response (Text + Charts).
        4.  Appends the AI's response to the message list.

### 2.2 `MessageItem.tsx` (The Renderer)
This component is responsible for displaying a single message. It handles the complexity of mixed content (Text, Markdown, Charts, Tables).

*   **Markdown Rendering**: Uses `react-markdown` to convert the AI's raw text response (which may include bolding, lists, code blocks) into HTML.
*   **Chart Rendering**:
    *   It checks if the message object contains a `charts` array.
    *   If yes, it maps through the array and renders an `<img>` tag for each chart.
    *   `src={`data:image/png;base64,${chart.data}`}`: This is how the Base64 string from the backend becomes a visible image.
*   **Styling**:
    *   **User Message**: Aligned right, blue/primary background.
    *   **AI Message**: Aligned left, gray/neutral background.

### 2.3 `FileUpload.tsx` (The Input)
*   **Functionality**: A drag-and-drop zone.
*   **Feedback**: Shows the selected filename and a "Uploading..." spinner during the HTTP request.
*   **Interaction**: Once a file is uploaded, it triggers a callback to the parent (`ChatInterface`) to update the global state.

---

## 3. Key Technologies & Libraries

### 3.1 React Hooks
*   **`useState`**: Used for local state (input text, loading status).
*   **`useEffect`**: Used to scroll the chat window to the bottom whenever a new message arrives (`messagesEndRef`).
*   **`useRef`**: Used to access DOM elements directly (e.g., for auto-scrolling).

### 3.2 Tailwind CSS
We use utility classes for rapid styling.
*   **Layout**: `flex`, `flex-col`, `h-screen` (Full height chat window).
*   **Spacing**: `p-4`, `m-2`, `gap-4`.
*   **Typography**: `text-sm`, `font-bold`, `text-gray-500`.
*   **Responsiveness**: `md:w-1/2` (Width changes on mobile vs desktop).

### 3.3 Axios / Fetch
Used for making HTTP requests to the FastAPI backend. We use `FormData` for file uploads to handle the `multipart/form-data` encoding required for binary files.

---

## 4. Data Flow (Frontend Perspective)

1.  **Initialization**: User opens the page. `ChatInterface` loads. `messages` is empty.
2.  **Action: Upload**:
    *   User drops `map.tif`.
    *   `FileUpload` calls API -> Backend returns `{ file_id: "123" }`.
    *   `ChatInterface` sets `fileId = "123"`.
    *   System adds a system message: *"File uploaded successfully. Ask me anything!"*
3.  **Action: Chat**:
    *   User types "Show histogram".
    *   `ChatInterface` adds user message to list.
    *   API call to `/chat` with payload `{ message: "Show histogram", file_id: "123" }`.
    *   **Wait**: `isLoading = true`.
4.  **Action: Response**:
    *   Backend returns `{ response: "Here is the chart...", charts: [{ type: "histogram", data: "base64..." }] }`.
    *   `ChatInterface` adds this object to `messages`.
    *   `MessageItem` detects the chart data and renders the image.

---

## 5. Future Frontend Improvements (To Add to Report)

If you are asked what could be improved in the frontend:

1.  **Streaming Text**: Currently, we wait for the *entire* AI response before showing it. Implementing **Server-Sent Events (SSE)** would allow the text to "type out" in real-time like ChatGPT.
2.  **Interactive Maps**: Replace the static PNG images with **Leaflet.js** or **Mapbox GL JS** components. This would allow users to zoom, pan, and click on features.
3.  **Code Highlighting**: Add `react-syntax-highlighter` to better format Python/SQL code snippets provided by the AI.
4.  **Voice Input**: Using the Web Speech API to allow users to speak their queries instead of typing.
