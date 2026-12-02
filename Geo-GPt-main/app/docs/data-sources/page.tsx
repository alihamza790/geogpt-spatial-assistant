import React from 'react';

export default function DataSourcesPage() {
    return (
        <div className="space-y-8">
            <section>
                <h1 className="text-4xl font-bold text-zinc-900 mb-4">Data Sources</h1>
                <p className="text-xl text-zinc-600 leading-relaxed">
                    GeoGPT supports a wide range of industry-standard GIS formats. All files are
                    processed on the backend using GDAL and specialized spatial libraries.
                </p>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-zinc-900">Supported Formats</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-zinc-200">
                                <th className="py-3 font-semibold text-zinc-900">Type</th>
                                <th className="py-3 font-semibold text-zinc-900">Extensions</th>
                                <th className="py-3 font-semibold text-zinc-900">Description</th>
                            </tr>
                        </thead>
                        <tbody className="text-zinc-600">
                            <tr className="border-b border-zinc-100">
                                <td className="py-3 font-medium text-zinc-900">QGIS</td>
                                <td className="py-3 font-mono text-xs">.qgz, .qgs</td>
                                <td className="py-3">Full QGIS project files including layer styling.</td>
                            </tr>
                            <tr className="border-b border-zinc-100">
                                <td className="py-3 font-medium text-zinc-900">Raster</td>
                                <td className="py-3 font-mono text-xs">.tif, .tiff</td>
                                <td className="py-3">GeoTIFF satellite imagery or elevation models.</td>
                            </tr>
                            <tr className="border-b border-zinc-100">
                                <td className="py-3 font-medium text-zinc-900">Vector</td>
                                <td className="py-3 font-mono text-xs">.shp, .zip</td>
                                <td className="py-3">ESRI Shapefiles (upload as .zip for all components).</td>
                            </tr>
                            <tr className="border-b border-zinc-100">
                                <td className="py-3 font-medium text-zinc-900">Web Formats</td>
                                <td className="py-3 font-mono text-xs">.geojson, .json, .kml</td>
                                <td className="py-3">Standard web-based spatial data formats.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="bg-zinc-50 p-6 rounded-xl border border-zinc-100">
                <h2 className="text-xl font-bold text-zinc-900 mb-4">File Management</h2>
                <p className="text-zinc-600 mb-4">
                    Uploaded files are stored in your session. You can manage them via the
                    <strong> Files</strong> tab in the sidebar:
                </p>
                <ul className="list-disc list-inside space-y-2 text-zinc-600">
                    <li>Toggle layer visibility on the map</li>
                    <li>View detailed metadata and CRS info</li>
                    <li>Delete files from the current session</li>
                    <li>Switch between multiple active datasets</li>
                </ul>
            </section>
        </div>
    );
}
