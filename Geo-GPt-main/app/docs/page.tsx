import React from 'react';

export default function DocsPage() {
    return (
        <div className="space-y-8">
            <section>
                <h1 className="text-4xl font-bold text-zinc-900 mb-4">Introduction</h1>
                <p className="text-xl text-zinc-600 leading-relaxed">
                    GeoGPT is an AI-powered spatial intelligence platform that allows you to analyze,
                    visualize, and explore GIS data using natural language. By combining Large Language Models
                    with professional GIS tools, GeoGPT makes complex spatial analysis accessible to everyone.
                </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 border border-zinc-200 rounded-xl hover:border-zinc-300 transition-colors">
                    <h3 className="text-lg font-semibold mb-2">Natural Language GIS</h3>
                    <p className="text-zinc-600 text-sm">
                        Ask questions like "What is the average elevation?" or "Show me a heatmap of population density"
                        and get instant results.
                    </p>
                </div>
                <div className="p-6 border border-zinc-200 rounded-xl hover:border-zinc-300 transition-colors">
                    <h3 className="text-lg font-semibold mb-2">Multi-Format Support</h3>
                    <p className="text-zinc-600 text-sm">
                        Native support for QGIS projects, GeoTIFF rasters, Shapefiles, GeoJSON, and KML files.
                    </p>
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-2xl font-bold text-zinc-900">Core Capabilities</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <ul className="list-disc list-inside space-y-2 text-zinc-600">
                        <li>Automated Chart Generation (Bar, Pie, Line, etc.)</li>
                        <li>Spatial Heatmaps and Statistics</li>
                        <li>QGIS Project Exploration</li>
                    </ul>
                    <ul className="list-disc list-inside space-y-2 text-zinc-600">
                        <li>Interactive Leaflet Map Viewer</li>
                        <li>Voice-to-Query Support</li>
                        <li>PDF Report Exporting</li>
                    </ul>
                </div>
            </section>

            <section className="bg-zinc-50 p-8 rounded-2xl border border-zinc-100">
                <h2 className="text-2xl font-bold text-zinc-900 mb-4">Getting Started</h2>
                <p className="text-zinc-600 mb-6">
                    Ready to dive in? Follow our quick start guide to upload your first file and start chatting with your data.
                </p>
                <div className="flex gap-4">
                    <a href="/docs/quick-start" className="px-6 py-2 bg-black text-white rounded-lg font-medium hover:bg-zinc-800 transition-colors">
                        Quick Start Guide
                    </a>
                    <a href="/geogpt" className="px-6 py-2 border border-zinc-200 rounded-lg font-medium hover:bg-zinc-50 transition-colors">
                        Launch App
                    </a>
                </div>
            </section>
        </div>
    );
}
