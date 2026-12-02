import React from 'react';

export default function APIEndpointsPage() {
    return (
        <div className="space-y-8">
            <section>
                <h1 className="text-4xl font-bold text-zinc-900 mb-4">API Endpoints</h1>
                <p className="text-xl text-zinc-600 leading-relaxed">
                    The GeoGPT frontend communicates with a FastAPI backend. Below are the
                    primary endpoints used for chat and data management.
                </p>
            </section>

            <section className="space-y-8">
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded uppercase">Post</span>
                        <h2 className="text-xl font-mono font-bold text-zinc-900">/api/chat</h2>
                    </div>
                    <p className="text-zinc-600">
                        Sends a message to the AI assistant along with the current file context and conversation history.
                    </p>
                    <div className="bg-zinc-900 text-zinc-100 p-4 rounded-lg font-mono text-sm">
                        {`{
  "message": "Show me the histogram",
  "api_key": "optional_key",
  "file_id": "current_file_id",
  "history": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ]
}`}
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded uppercase">Post</span>
                        <h2 className="text-xl font-mono font-bold text-zinc-900">/api/upload</h2>
                    </div>
                    <p className="text-zinc-600">
                        Uploads a spatial file. Returns a unique <code className="bg-zinc-100 px-1 rounded">file_id</code>,
                        metadata, and a summary of the data.
                    </p>
                    <p className="text-sm text-zinc-500 italic">Content-Type: multipart/form-data</p>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded uppercase">Get</span>
                        <h2 className="text-xl font-mono font-bold text-zinc-900">/api/stats</h2>
                    </div>
                    <p className="text-zinc-600">
                        Retrieves current usage statistics and token counts for the session.
                    </p>
                </div>
            </section>
        </div>
    );
}
