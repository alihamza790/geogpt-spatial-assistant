'use client';

import { useState } from 'react';
import {
    MessageSquare,
    Map,
    Settings,
    FileText,
    Plus,
    Trash2,
    ChevronLeft,
    ChevronRight,
    Key,
    History,
    Layers
} from 'lucide-react';
import { useGeoGPTStore, formatFileSize } from '@/lib/geogpt-store';

export default function Sidebar() {
    const {
        conversations,
        currentConversationId,
        setCurrentConversation,
        createConversation,
        deleteConversation,
        files,
        currentFileId,
        setCurrentFile,
        sidebarOpen,
        setSidebarOpen,
        apiKey,
        setApiKey,
        isMapVisible,
        setMapVisible,
        setSettingsOpen
    } = useGeoGPTStore();

    const [activeTab, setActiveTab] = useState<'chats' | 'files'>('chats');
    const [showKeyInput, setShowKeyInput] = useState(false);

    if (!sidebarOpen) {
        return (
            <div className="w-12 border-r border-zinc-200 dark:border-zinc-800 flex flex-col items-center py-4 bg-zinc-50 dark:bg-zinc-950">
                <button
                    onClick={() => setSidebarOpen(true)}
                    className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg mb-4"
                >
                    <ChevronRight size={20} />
                </button>
                <div className="flex flex-col gap-4">
                    <button className="p-2 bg-emerald-500/10 text-emerald-600 rounded-lg">
                        <MessageSquare size={20} />
                    </button>
                    <button className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg text-zinc-500">
                        <Layers size={20} />
                    </button>
                    <button
                        onClick={() => setMapVisible(!isMapVisible)}
                        className={`p-2 rounded-lg ${isMapVisible ? 'bg-emerald-500/10 text-emerald-600' : 'hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-500'}`}
                        title={isMapVisible ? "Hide Map" : "Show Map"}
                    >
                        <Map size={20} />
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="w-72 border-r border-zinc-200 dark:border-zinc-800 flex flex-col bg-zinc-50 dark:bg-zinc-950 h-full">
            {/* Header */}
            <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-lg text-zinc-800 dark:text-white">
                    <div className="w-8 h-8 flex items-center justify-center">
                        <img src="/logo.png" alt="GeoGPT Logo" className="w-full h-full object-contain" />
                    </div>
                    GeoGPT
                </div>
                <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-1 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded text-zinc-500"
                >
                    <ChevronLeft size={18} />
                </button>
            </div>

            {/* API Key Warning */}
            {!apiKey && (
                <div className="p-4 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-2">
                        OpenAI API Key required for AI features.
                    </p>
                    {showKeyInput ? (
                        <div className="flex gap-2">
                            <input
                                type="password"
                                placeholder="sk-..."
                                className="flex-1 text-xs p-1 rounded border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        setApiKey(e.currentTarget.value);
                                        setShowKeyInput(false);
                                    }
                                }}
                            />
                        </div>
                    ) : (
                        <button
                            onClick={() => setShowKeyInput(true)}
                            className="text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:underline flex items-center gap-1"
                        >
                            <Key size={12} /> Enter Key
                        </button>
                    )}
                </div>
            )}

            {/* Tabs */}
            <div className="flex p-2 gap-1 border-b border-zinc-200 dark:border-zinc-800">
                <button
                    onClick={() => setActiveTab('chats')}
                    className={`flex-1 py-1.5 text-sm font-medium rounded-md flex items-center justify-center gap-2 transition-colors ${activeTab === 'chats'
                        ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-sm'
                        : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300'
                        }`}
                >
                    <MessageSquare size={14} /> Chats
                </button>
                <button
                    onClick={() => setActiveTab('files')}
                    className={`flex-1 py-1.5 text-sm font-medium rounded-md flex items-center justify-center gap-2 transition-colors ${activeTab === 'files'
                        ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-sm'
                        : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300'
                        }`}
                >
                    <Layers size={14} /> Files
                </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {activeTab === 'chats' ? (
                    <>
                        <button
                            onClick={() => createConversation()}
                            className="w-full flex items-center gap-2 p-2 text-sm font-medium text-zinc-900 dark:text-zinc-100 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-lg mb-2 transition-colors border border-zinc-200 dark:border-zinc-700"
                        >
                            <Plus size={16} /> New Chat
                        </button>

                        {conversations.map(chat => (
                            <div
                                key={chat.id}
                                className={`group flex items-center gap-2 p-2 rounded-lg cursor-pointer text-sm transition-colors ${currentConversationId === chat.id
                                    ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-white'
                                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                                    }`}
                                onClick={() => setCurrentConversation(chat.id)}
                            >
                                <MessageSquare size={14} className="flex-shrink-0" />
                                <span className="truncate flex-1">{chat.title}</span>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        deleteConversation(chat.id);
                                    }}
                                    className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-500 transition-opacity"
                                >
                                    <Trash2 size={12} />
                                </button>
                            </div>
                        ))}
                    </>
                ) : (
                    <>
                        <div className="px-2 py-1 text-xs font-medium text-zinc-400 uppercase tracking-wider">
                            Uploaded Files
                        </div>
                        {files.length === 0 ? (
                            <div className="text-center py-8 text-zinc-400 text-sm">
                                No files uploaded yet.
                            </div>
                        ) : (
                            files.map(file => (
                                <div
                                    key={file.id}
                                    className={`group flex items-center gap-2 p-2 rounded-lg cursor-pointer text-sm transition-colors ${currentFileId === file.id
                                        ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-white border border-zinc-300 dark:border-zinc-700'
                                        : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-transparent'
                                        }`}
                                    onClick={() => setCurrentFile(file.id)}
                                >
                                    <FileText size={14} className="flex-shrink-0" />
                                    <div className="flex-1 min-w-0">
                                        <p className="truncate font-medium">{file.name}</p>
                                        <p className="text-[10px] opacity-70">{file.size} • {file.type}</p>
                                    </div>
                                    {file.status === 'uploading' && (
                                        <div className="w-2 h-2 bg-zinc-500 rounded-full animate-pulse" />
                                    )}
                                </div>
                            ))
                        )}
                    </>
                )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
                <button
                    onClick={() => setMapVisible(!isMapVisible)}
                    className={`flex items-center gap-2 text-sm transition-colors w-full mb-2 ${isMapVisible
                        ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                        : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                        }`}
                >
                    <Map size={16} />
                    <span>{isMapVisible ? 'Hide Map' : 'Show Map'}</span>
                </button>
                <button
                    onClick={() => setSettingsOpen(true)}
                    className="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors w-full"
                >
                    <Settings size={16} />
                    <span>Settings</span>
                </button>
            </div>
        </div>
    );
}
