import React from 'react';

export default function AIModelsPage() {
    return (
        <div className="space-y-8">
            <section>
                <h1 className="text-4xl font-bold text-zinc-900 mb-4">AI Models</h1>
                <p className="text-xl text-zinc-600 leading-relaxed">
                    GeoGPT integrates state-of-the-art Large Language Models with a custom
                    spatial reasoning engine to interpret and analyze your GIS data.
                </p>
            </section>

            <section className="space-y-6">
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-zinc-900">Language Interpretation</h2>
                    <p className="text-zinc-600">
                        The system uses advanced LLMs to parse natural language queries. It understands
                        GIS terminology like "Coordinate Reference System", "Attribute Table", and "Raster Bands",
                        mapping your requests to specific backend analysis functions.
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-zinc-900">Spatial Reasoning Engine</h2>
                    <p className="text-zinc-600">
                        Our backend engine translates AI-generated plans into executable GDAL/Python code.
                        This allows for precise calculations that LLMs alone cannot perform, such as:
                    </p>
                    <ul className="list-disc list-inside text-zinc-600 ml-4 space-y-1">
                        <li>Exact coordinate transformations</li>
                        <li>Raster pixel value aggregation</li>
                        <li>Geometry intersection and buffering</li>
                    </ul>
                </div>

                <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-zinc-900">Voice Integration</h2>
                    <p className="text-zinc-600">
                        GeoGPT features built-in speech recognition, allowing you to dictate your
                        spatial queries. This is powered by the Web Speech API for low-latency,
                        hands-free interaction.
                    </p>
                </div>
            </section>

            <section className="p-6 bg-zinc-900 text-zinc-100 rounded-2xl">
                <h3 className="text-lg font-semibold mb-2">Privacy & Security</h3>
                <p className="text-zinc-400 text-sm">
                    Your data is processed on secure servers. AI models only receive the necessary
                    metadata and attribute samples required to answer your specific queries,
                    ensuring your raw spatial data remains protected.
                </p>
            </section>
        </div>
    );
}
