'use client';

import { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents, Rectangle, LayersControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useGeoGPTStore } from '@/lib/geogpt-store';
import { Layers, Maximize, Map as MapIcon, Satellite, Check, ZoomIn, ZoomOut, Crosshair } from 'lucide-react';

// Fix Leaflet icon issue
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component to handle map clicks
const MapEvents = () => {
    const setSelectedCoordinate = useGeoGPTStore((state) => state.setSelectedCoordinate);

    useMapEvents({
        click(e) {
            setSelectedCoordinate([e.latlng.lat, e.latlng.lng]);
        },
    });
    return null;
};

// Component to update map view
const MapUpdater = () => {
    const map = useMap();
    const mapState = useGeoGPTStore((state) => state.mapState);

    useEffect(() => {
        map.setView(mapState.center, mapState.zoom);
    }, [mapState.center, mapState.zoom, map]);

    return null;
};

// Component to handle Zoom to Extent
const ZoomToExtentControl = ({ bounds }: { bounds?: { north: number, south: number, east: number, west: number } }) => {
    const map = useMap();

    const handleZoom = () => {
        if (bounds) {
            map.fitBounds([
                [bounds.south, bounds.west],
                [bounds.north, bounds.east]
            ]);
        }
    };

    if (!bounds) return null;

    return (
        <button
            onClick={handleZoom}
            className="bg-white dark:bg-zinc-900 p-2 rounded-lg shadow-md border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
            title="Zoom to Layer Extent"
        >
            <Maximize size={18} />
        </button>
    );
};

export default function MapViewer() {
    const {
        mapState,
        getCurrentFile,
        setShowExtent,
        toggleLayerVisibility
    } = useGeoGPTStore();
    const currentFile = getCurrentFile();

    const [activeBaseLayer, setActiveBaseLayer] = useState<'osm' | 'satellite'>('osm');
    const [showLayerPanel, setShowLayerPanel] = useState(false);

    // Default center (World)
    const position: [number, number] = [20, 0];

    return (
        <div className="h-full w-full relative z-0 group">
            <MapContainer
                center={position}
                zoom={2}
                style={{ height: '100%', width: '100%' }}
                zoomControl={false}
            >
                {activeBaseLayer === 'osm' ? (
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                ) : (
                    <TileLayer
                        attribution='Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
                        url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                    />
                )}

                <MapEvents />
                <MapUpdater />

                {/* Selected Coordinate Marker */}
                {mapState.selectedCoordinate && (
                    <Marker position={mapState.selectedCoordinate}>
                        <Popup className="custom-popup">
                            <div className="p-1">
                                <div className="flex items-center gap-2 mb-2 text-zinc-900 dark:text-white font-semibold">
                                    <Crosshair size={14} />
                                    <span>Selected Location</span>
                                </div>
                                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-zinc-600">
                                    <span className="font-medium">Latitude:</span>
                                    <span className="font-mono">{mapState.selectedCoordinate[0].toFixed(5)}</span>
                                    <span className="font-medium">Longitude:</span>
                                    <span className="font-mono">{mapState.selectedCoordinate[1].toFixed(5)}</span>
                                </div>
                            </div>
                        </Popup>
                    </Marker>
                )}

                {/* File Extent (if available) */}
                {currentFile && currentFile.bounds && mapState.showExtent && (
                    <Rectangle
                        bounds={[
                            [currentFile.bounds.south, currentFile.bounds.west],
                            [currentFile.bounds.north, currentFile.bounds.east]
                        ]}
                        pathOptions={{
                            color: '#52525b', // zinc-600
                            weight: 2,
                            fillOpacity: 0.1,
                            dashArray: '5, 10'
                        }}
                    >
                        <Popup>
                            <div className="text-xs font-semibold">{currentFile.name} Extent</div>
                        </Popup>
                    </Rectangle>
                )}

                {/* Zoom Control Component inside MapContainer context */}
                <div className="absolute top-4 right-4 z-[400] flex flex-col gap-2">
                    <ZoomToExtentControl bounds={currentFile?.bounds} />
                </div>
            </MapContainer>

            {/* Floating Controls */}
            <div className="absolute top-4 right-4 z-[400] flex flex-col gap-2 pointer-events-none">
                {/* Spacer for ZoomToExtentControl which is inside MapContainer */}
                {currentFile?.bounds && <div className="h-9 w-9" />}

                <div className="pointer-events-auto flex flex-col gap-2">
                    {/* Layer Control Toggle */}
                    <button
                        onClick={() => setShowLayerPanel(!showLayerPanel)}
                        className={`p-2 rounded-lg shadow-md border transition-all ${showLayerPanel
                            ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-zinc-900 dark:border-white'
                            : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50'
                            }`}
                        title="Layers"
                    >
                        <Layers size={18} />
                    </button>

                    {/* Layer Panel */}
                    {showLayerPanel && (
                        <div className="bg-white dark:bg-zinc-900 p-3 rounded-xl shadow-xl border border-zinc-200 dark:border-zinc-800 w-64 animate-in slide-in-from-right-2 duration-200">
                            <div className="mb-4">
                                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Base Map</h3>
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        onClick={() => setActiveBaseLayer('osm')}
                                        className={`flex flex-col items-center gap-1 p-2 rounded-lg border text-xs transition-all ${activeBaseLayer === 'osm'
                                            ? 'border-zinc-900 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white'
                                            : 'border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                                            }`}
                                    >
                                        <MapIcon size={16} />
                                        <span>Standard</span>
                                    </button>
                                    <button
                                        onClick={() => setActiveBaseLayer('satellite')}
                                        className={`flex flex-col items-center gap-1 p-2 rounded-lg border text-xs transition-all ${activeBaseLayer === 'satellite'
                                            ? 'border-zinc-900 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white'
                                            : 'border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                                            }`}
                                    >
                                        <Satellite size={16} />
                                        <span>Satellite</span>
                                    </button>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Overlays</h3>
                                <div className="space-y-1">
                                    <label className="flex items-center justify-between p-2 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 cursor-pointer transition-colors">
                                        <div className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                                            <div className={`w-4 h-4 rounded border flex items-center justify-center ${mapState.showExtent
                                                ? 'bg-zinc-900 border-zinc-900 text-white dark:bg-white dark:border-white dark:text-zinc-900'
                                                : 'border-zinc-300 dark:border-zinc-600'
                                                }`}>
                                                {mapState.showExtent && <Check size={10} />}
                                            </div>
                                            <span>File Extents</span>
                                        </div>
                                        <input
                                            type="checkbox"
                                            checked={mapState.showExtent}
                                            onChange={(e) => setShowExtent(e.target.checked)}
                                            className="hidden"
                                        />
                                    </label>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
