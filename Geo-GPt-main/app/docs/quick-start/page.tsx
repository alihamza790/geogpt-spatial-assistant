import React from 'react';

export default function QuickStartPage() {
    return (
        <div className="space-y-8">
            <section>
                <h1 className="text-4xl font-bold text-zinc-900 mb-4">Quick Start</h1>
                <p className="text-xl text-zinc-600 leading-relaxed">
                    Get started with GeoGPT in seconds. This guide will show you how to upload your first
                    spatial dataset and start an AI-powered conversation.
                </p>
            </section>

            <section className="space-y-6">
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-zinc-900">1. Open the Application</h2>
                    <p className="text-zinc-600">
                        Navigate to the <a href="/geogpt" className="text-black underline font-medium">GeoGPT App</a>.
                        You'll see the main chat interface and the interactive map viewer.
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-zinc-900">2. Upload your GIS Data</h2>
                    <p className="text-zinc-600">
                        Click the <strong>Upload</strong> button (paperclip icon) in the chat input area.
                        Select a supported file from your computer:
                    </p>
                    <ul className="list-disc list-inside text-zinc-600 ml-4 space-y-1">
                        <li>QGIS Projects (.qgz, .qgs)</li>
                        <li>GeoTIFF Rasters (.tif, .tiff)</li>
                        <li>Shapefiles (.shp, .zip)</li>
                        <li>GeoJSON / KML</li>
                    </ul>
                </div>

                <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-zinc-900">3. Start Chatting</h2>
                    <p className="text-zinc-600">
                        Once uploaded, the AI will provide a summary of your data. You can then ask questions
                        directly or use the <strong>Tools</strong> menu to generate visualizations:
                    </p>
                    <div className="bg-zinc-900 text-zinc-100 p-4 rounded-lg font-mono text-sm space-y-2">
                        <p className="text-zinc-400"># Example Query</p>
                        <p>"Create a bar chart of the population column"</p>
                    </div>
                </div>
            </section>

            <section className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                <h3 className="text-blue-900 font-semibold mb-2">Interactive Map</h3>
                <p className="text-blue-800 text-sm">
                    As you chat, the map on the right will automatically update to show the spatial extent
                    and layers of your data. You can toggle layer visibility in the sidebar.
                </p>
            </section>
        </div>
    );
}
