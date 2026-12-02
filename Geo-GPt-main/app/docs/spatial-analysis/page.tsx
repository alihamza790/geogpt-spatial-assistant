import React from 'react';

export default function SpatialAnalysisPage() {
    return (
        <div className="space-y-8">
            <section>
                <h1 className="text-4xl font-bold text-zinc-900 mb-4">Spatial Analysis</h1>
                <p className="text-xl text-zinc-600 leading-relaxed">
                    GeoGPT provides a suite of analysis tools that can be triggered via natural language
                    or through the interactive UI tools.
                </p>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-zinc-900">Visual Analytics</h2>
                <p className="text-zinc-600">
                    The system can automatically generate charts and visualizations based on your data's
                    attribute table:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 border border-zinc-200 rounded-lg">
                        <h3 className="font-semibold mb-2">Statistical Charts</h3>
                        <p className="text-sm text-zinc-600">Generate Bar, Pie, and Line charts for any numerical or categorical column.</p>
                    </div>
                    <div className="p-4 border border-zinc-200 rounded-lg">
                        <h3 className="font-semibold mb-2">Distribution Analysis</h3>
                        <p className="text-sm text-zinc-600">Create Histograms and Scatter plots to understand data correlations.</p>
                    </div>
                    <div className="p-4 border border-zinc-200 rounded-lg">
                        <h3 className="font-semibold mb-2">Spatial Heatmaps</h3>
                        <p className="text-sm text-zinc-600">Visualize point density or value intensity across a geographic area.</p>
                    </div>
                    <div className="p-4 border border-zinc-200 rounded-lg">
                        <h3 className="font-semibold mb-2">Zonal Statistics</h3>
                        <p className="text-sm text-zinc-600">Calculate mean, min, max, and standard deviation for raster bands.</p>
                    </div>
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-2xl font-bold text-zinc-900">Automated Reporting</h2>
                <p className="text-zinc-600">
                    Use the <strong>Export PDF Report</strong> tool to generate a comprehensive document
                    containing your conversation history, generated charts, and data summaries.
                </p>
            </section>

            <section className="p-6 bg-zinc-50 rounded-xl border border-zinc-100">
                <h3 className="text-zinc-900 font-semibold mb-2">Metadata Extraction</h3>
                <p className="text-zinc-600 text-sm">
                    GeoGPT automatically extracts Coordinate Reference Systems (CRS), spatial extents,
                    layer counts, and feature attributes upon upload.
                </p>
            </section>
        </div>
    );
}
