'use client';

import dynamic from 'next/dynamic';
import Sidebar from '@/components/geogpt/Sidebar';
import ChatInterface from '@/components/geogpt/ChatInterface';
import SettingsModal from '@/components/geogpt/SettingsModal';
import ToastContainer from '@/components/ui/ToastContainer';
import { useGeoGPTStore } from '@/lib/geogpt-store';
import { useState, useEffect } from 'react';

// Dynamically import MapViewer to avoid SSR issues with Leaflet
const MapViewer = dynamic(() => import('@/components/geogpt/MapViewer'), {
    ssr: false,
    loading: () => (
        <div className="h-full w-full flex items-center justify-center bg-zinc-100 dark:bg-zinc-900 text-zinc-400">
            <p>Loading Map...</p>
        </div>
    )
});

export default function GeoGPTPage() {
    const { sidebarOpen, setSidebarOpen, isMapVisible } = useGeoGPTStore();
    const [isMounted, setIsMounted] = useState(false);
    const [mobileTab, setMobileTab] = useState<'chat' | 'map'>('chat');

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return null;

    return (
        <div className="flex h-screen w-full bg-white dark:bg-zinc-950 overflow-hidden font-sans text-zinc-900 dark:text-zinc-100 relative">
            <SettingsModal />
            <ToastContainer />

            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div className={`
                fixed lg:relative z-50 h-full transition-all duration-300 ease-in-out bg-zinc-50 dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800
                ${sidebarOpen ? 'translate-x-0 w-72' : '-translate-x-full lg:translate-x-0 lg:w-12'}
            `}>
                <Sidebar />
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 relative h-full">
                {/* Mobile Header / Tab Switcher */}
                <div className="lg:hidden flex items-center justify-between p-2 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
                    </button>

                    <div className="flex bg-zinc-100 dark:bg-zinc-800 rounded-lg p-1">
                        <button
                            onClick={() => setMobileTab('chat')}
                            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${mobileTab === 'chat'
                                ? 'bg-white dark:bg-zinc-700 shadow-sm text-zinc-900 dark:text-white'
                                : 'text-zinc-500 dark:text-zinc-400'
                                }`}
                        >
                            Chat
                        </button>
                        <button
                            onClick={() => setMobileTab('map')}
                            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${mobileTab === 'map'
                                ? 'bg-white dark:bg-zinc-700 shadow-sm text-zinc-900 dark:text-white'
                                : 'text-zinc-500 dark:text-zinc-400'
                                }`}
                        >
                            Map
                        </button>
                    </div>

                    <div className="w-10" /> {/* Spacer for balance */}
                </div>

                <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
                    {/* Map View */}
                    <div className={`
                        absolute inset-0 lg:relative lg:flex-1 lg:block
                        ${mobileTab === 'map' ? 'z-10 block' : 'hidden'}
                        ${!isMapVisible && 'lg:hidden'} 
                    `}>
                        <div className="h-full w-full border-r border-zinc-200 dark:border-zinc-800">
                            <MapViewer />
                        </div>
                    </div>

                    {/* Chat Interface */}
                    <div className={`
                        absolute inset-0 lg:relative lg:flex lg:flex-col z-20 lg:z-auto bg-white dark:bg-zinc-950
                        ${mobileTab === 'chat' ? 'flex flex-col' : 'hidden'}
                        ${isMapVisible ? 'lg:w-[450px] xl:w-[500px]' : 'lg:w-full lg:flex-1'}
                        border-l border-zinc-200 dark:border-zinc-800 transition-all duration-300
                    `}>
                        <ChatInterface />
                    </div>
                </div>
            </div>
        </div>
    );
}
