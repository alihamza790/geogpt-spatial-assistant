/**
 * GeoGPT State Management Store
 * Handles all state for conversation history, file management, and settings
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Types
export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
    charts?: ChartData[];
    tables?: TableData[];
    images?: string[];
    isStreaming?: boolean;
}

export interface ChartData {
    type: 'bar' | 'pie' | 'line' | 'histogram' | 'heatmap';
    title: string;
    data: string;
}

export interface TableData {
    title: string;
    headers: string[];
    rows: string[][];
}

export interface FileInfo {
    id: string;
    name: string;
    type: 'qgis' | 'geotiff' | 'shapefile' | 'geojson' | 'kml';
    size: string;
    status: 'uploading' | 'processing' | 'ready' | 'error';
    uploadedAt: Date;
    metadata?: Record<string, any>;
    bounds?: {
        north: number;
        south: number;
        east: number;
        west: number;
    };
    layers?: LayerInfo[];
}

export interface LayerInfo {
    id: string;
    name: string;
    type: string;
    visible: boolean;
    geometry?: string;
    featureCount?: number;
}

export interface Conversation {
    id: string;
    title: string;
    messages: Message[];
    createdAt: Date;
    updatedAt: Date;
    files: string[]; // File IDs
}

export interface UsageStats {
    totalTokensUsed: number;
    promptTokens: number;
    completionTokens: number;
    estimatedCost: number;
    requestCount: number;
    lastRequestAt?: Date;
}

export interface MapState {
    center: [number, number];
    zoom: number;
    selectedCoordinate?: [number, number];
    showExtent: boolean;
    activeLayers: string[];
}

interface GeoGPTStore {
    // API Key
    apiKey: string;
    setApiKey: (key: string) => void;

    // Conversations
    conversations: Conversation[];
    currentConversationId: string | null;
    createConversation: () => string;
    deleteConversation: (id: string) => void;
    setCurrentConversation: (id: string) => void;
    getCurrentConversation: () => Conversation | null;
    addMessage: (message: Message) => void;
    updateMessage: (id: string, updates: Partial<Message>) => void;

    // Files
    files: FileInfo[];
    currentFileId: string | null;
    addFile: (file: FileInfo) => void;
    updateFile: (id: string, updates: Partial<FileInfo>) => void;
    removeFile: (id: string) => void;
    setCurrentFile: (id: string | null) => void;
    getCurrentFile: () => FileInfo | null;

    // Map State
    mapState: MapState;
    setMapCenter: (center: [number, number]) => void;
    setMapZoom: (zoom: number) => void;
    setSelectedCoordinate: (coord: [number, number] | undefined) => void;
    toggleLayerVisibility: (layerId: string) => void;
    setShowExtent: (show: boolean) => void;

    // Usage Stats
    usageStats: UsageStats;
    updateUsageStats: (stats: Partial<UsageStats>) => void;
    resetUsageStats: () => void;

    // UI State
    sidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
    isMapVisible: boolean;
    setMapVisible: (visible: boolean) => void;
    comparisonMode: boolean;
    setComparisonMode: (mode: boolean) => void;
    comparisonFiles: [string | null, string | null];
    setComparisonFiles: (files: [string | null, string | null]) => void;

    // Rate Limiting
    rateLimitInfo: {
        isLimited: boolean;
        resetAt?: Date;
        remainingRequests?: number;
    };
    // Settings
    costLimit: number; // Daily/Monthly limit in USD, 0 = unlimited
    setCostLimit: (limit: number) => void;
    isSettingsOpen: boolean;
    setSettingsOpen: (open: boolean) => void;
}

export const useGeoGPTStore = create<GeoGPTStore>()(
    persist(
        (set, get) => ({
            // API Key
            apiKey: '',
            setApiKey: (key) => set({ apiKey: key }),

            // Conversations
            conversations: [],
            currentConversationId: null,
            createConversation: () => {
                const id = `conv_${Date.now()}`;
                const newConversation: Conversation = {
                    id,
                    title: 'New Conversation',
                    messages: [],
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    files: [],
                };
                set((state) => ({
                    conversations: [newConversation, ...state.conversations],
                    currentConversationId: id,
                }));
                return id;
            },
            deleteConversation: (id) =>
                set((state) => ({
                    conversations: state.conversations.filter((c) => c.id !== id),
                    currentConversationId:
                        state.currentConversationId === id
                            ? state.conversations[0]?.id || null
                            : state.currentConversationId,
                })),
            setCurrentConversation: (id) => set({ currentConversationId: id }),
            getCurrentConversation: () => {
                const state = get();
                return state.conversations.find((c) => c.id === state.currentConversationId) || null;
            },
            addMessage: (message) =>
                set((state) => {
                    const convIndex = state.conversations.findIndex(
                        (c) => c.id === state.currentConversationId
                    );
                    if (convIndex === -1) return state;

                    const updatedConversations = [...state.conversations];
                    updatedConversations[convIndex] = {
                        ...updatedConversations[convIndex],
                        messages: [...updatedConversations[convIndex].messages, message],
                        updatedAt: new Date(),
                        title:
                            updatedConversations[convIndex].messages.length === 0 && message.role === 'user'
                                ? message.content.slice(0, 50) + (message.content.length > 50 ? '...' : '')
                                : updatedConversations[convIndex].title,
                    };
                    return { conversations: updatedConversations };
                }),
            updateMessage: (id, updates) =>
                set((state) => {
                    const convIndex = state.conversations.findIndex(
                        (c) => c.id === state.currentConversationId
                    );
                    if (convIndex === -1) return state;

                    const updatedConversations = [...state.conversations];
                    const msgIndex = updatedConversations[convIndex].messages.findIndex(
                        (m) => m.id === id
                    );
                    if (msgIndex === -1) return state;

                    updatedConversations[convIndex].messages[msgIndex] = {
                        ...updatedConversations[convIndex].messages[msgIndex],
                        ...updates,
                    };
                    return { conversations: updatedConversations };
                }),

            // Files
            files: [],
            currentFileId: null,
            addFile: (file) =>
                set((state) => ({
                    files: [file, ...state.files],
                    currentFileId: file.id,
                })),
            updateFile: (id, updates) =>
                set((state) => ({
                    files: state.files.map((f) => (f.id === id ? { ...f, ...updates } : f)),
                })),
            removeFile: (id) =>
                set((state) => ({
                    files: state.files.filter((f) => f.id !== id),
                    currentFileId: state.currentFileId === id ? null : state.currentFileId,
                })),
            setCurrentFile: (id) => set({ currentFileId: id }),
            getCurrentFile: () => {
                const state = get();
                return state.files.find((f) => f.id === state.currentFileId) || null;
            },

            // Map State
            mapState: {
                center: [0, 0],
                zoom: 2,
                showExtent: true,
                activeLayers: [],
            },
            setMapCenter: (center) =>
                set((state) => ({ mapState: { ...state.mapState, center } })),
            setMapZoom: (zoom) =>
                set((state) => ({ mapState: { ...state.mapState, zoom } })),
            setSelectedCoordinate: (coord) =>
                set((state) => ({ mapState: { ...state.mapState, selectedCoordinate: coord } })),
            toggleLayerVisibility: (layerId) =>
                set((state) => ({
                    mapState: {
                        ...state.mapState,
                        activeLayers: state.mapState.activeLayers.includes(layerId)
                            ? state.mapState.activeLayers.filter((l) => l !== layerId)
                            : [...state.mapState.activeLayers, layerId],
                    },
                })),
            setShowExtent: (show) =>
                set((state) => ({ mapState: { ...state.mapState, showExtent: show } })),

            // Usage Stats
            usageStats: {
                totalTokensUsed: 0,
                promptTokens: 0,
                completionTokens: 0,
                estimatedCost: 0,
                requestCount: 0,
            },
            updateUsageStats: (stats) =>
                set((state) => ({
                    usageStats: { ...state.usageStats, ...stats },
                })),
            resetUsageStats: () =>
                set({
                    usageStats: {
                        totalTokensUsed: 0,
                        promptTokens: 0,
                        completionTokens: 0,
                        estimatedCost: 0,
                        requestCount: 0,
                    },
                }),

            // UI State
            sidebarOpen: true,
            setSidebarOpen: (open) => set({ sidebarOpen: open }),
            isMapVisible: true,
            setMapVisible: (visible) => set({ isMapVisible: visible }),
            comparisonMode: false,
            setComparisonMode: (mode) => set({ comparisonMode: mode }),
            comparisonFiles: [null, null],
            setComparisonFiles: (files) => set({ comparisonFiles: files }),

            // Rate Limiting
            rateLimitInfo: { isLimited: false },
            setRateLimitInfo: (info: { isLimited: boolean; resetAt?: Date; remainingRequests?: number }) => set({ rateLimitInfo: info }),

            // Settings
            costLimit: 0,
            setCostLimit: (limit) => set({ costLimit: limit }),
            isSettingsOpen: false,
            setSettingsOpen: (open) => set({ isSettingsOpen: open }),
        }),
        {
            name: 'geogpt-storage',
            partialize: (state) => ({
                apiKey: state.apiKey,
                conversations: state.conversations,
                files: state.files.map((f) => ({ ...f, status: f.status === 'uploading' || f.status === 'processing' ? 'error' : f.status })),
                usageStats: state.usageStats,
                costLimit: state.costLimit,
            }),
        }
    )
);

// Helper functions
export function formatFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

export function generateId(): string {
    return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function getFileType(filename: string): FileInfo['type'] {
    const ext = filename.toLowerCase().split('.').pop();
    switch (ext) {
        case 'qgz':
        case 'qgs':
            return 'qgis';
        case 'tif':
        case 'tiff':
            return 'geotiff';
        case 'shp':
            return 'shapefile';
        case 'geojson':
        case 'json':
            return 'geojson';
        case 'kml':
            return 'kml';
        default:
            return 'geotiff';
    }
}

// Prompt templates
export const PROMPT_TEMPLATES = [
    { label: 'Show Statistics', prompt: 'Show me the statistics for this file' },
    { label: 'List Layers', prompt: 'List all layers in this project' },
    { label: 'Export Summary', prompt: 'Create a summary report of this data' },
    { label: 'Analyze CRS', prompt: 'What coordinate reference system is used?' },
    { label: 'Band Info', prompt: 'Show me information about each raster band' },
    { label: 'Spatial Extent', prompt: 'What is the spatial extent of this data?' },
    { label: 'Create Chart', prompt: 'Create a visualization chart of the data' },
    { label: 'Data Quality', prompt: 'Analyze the data quality and any issues' },
];
