'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Upload, Mic, StopCircle, Loader2, Globe, User, Bot, Paperclip, X, Wrench, BarChart3, LineChart, PieChart, Activity, ScatterChart, Grid, Calculator, FileText } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useGeoGPTStore, Message, PROMPT_TEMPLATES } from '@/lib/geogpt-store';
import { useToastStore } from '@/lib/toast-store';
import ChartRenderer from './ChartRenderer';
import 'regenerator-runtime/runtime';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function ChatInterface() {
    const {
        conversations,
        currentConversationId,
        addMessage,
        apiKey,
        currentFileId,
        getCurrentFile,
        addFile,
        updateFile,
        usageStats,
        costLimit
    } = useGeoGPTStore();

    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showTools, setShowTools] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Voice Recognition
    const {
        transcript,
        listening,
        resetTranscript,
        browserSupportsSpeechRecognition
    } = useSpeechRecognition();

    useEffect(() => {
        if (transcript) {
            setInputValue(transcript);
        }
    }, [transcript]);

    const currentConversation = conversations.find(c => c.id === currentConversationId);
    const messages = currentConversation?.messages || [];
    const currentFile = getCurrentFile();

    // Auto-scroll
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    const handleSend = async () => {
        if (!inputValue.trim() || isLoading) return;

        // Check Cost Limit
        if (costLimit > 0 && usageStats.estimatedCost >= costLimit) {
            addMessage({
                id: Date.now().toString(),
                role: 'assistant',
                content: `⚠️ **Usage Limit Reached**\n\nYou have reached your monthly budget limit of $${costLimit.toFixed(2)}. Please increase the limit in Settings to continue using GeoGPT.`,
                timestamp: new Date()
            });
            return;
        }

        const userMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: inputValue,
            timestamp: new Date()
        };

        addMessage(userMsg);
        setInputValue('');
        resetTranscript();
        setIsLoading(true);

        try {
            const response = await fetch(`${API_URL}/api/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: userMsg.content,
                    api_key: apiKey,
                    file_id: currentFileId,
                    history: messages.slice(-5).map(m => ({ role: m.role, content: m.content }))
                })
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ detail: 'Failed to get response' }));
                throw new Error(errorData.detail || 'Failed to get response');
            }

            const data = await response.json();

            const aiMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: data.response,
                timestamp: new Date(),
                charts: data.charts,
                tables: data.tables,
                images: data.images
            };

            addMessage(aiMsg);
        } catch (error: any) {
            console.error("Chat Error:", error);
            addMessage({
                id: Date.now().toString(),
                role: 'assistant',
                content: `❌ **Error:** ${error.message || 'Could not connect to GeoGPT backend.'}`,
                timestamp: new Date()
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const tempId = Date.now().toString();
        addFile({
            id: tempId,
            name: file.name,
            type: 'geotiff', // Default, updated by backend
            size: (file.size / 1024).toFixed(1) + ' KB',
            status: 'uploading',
            uploadedAt: new Date()
        });

        const formData = new FormData();
        formData.append('file', file);

        try {
            const res = await fetch(`${API_URL}/api/upload`, {
                method: 'POST',
                body: formData
            });

            if (!res.ok) throw new Error('Upload failed');

            const data = await res.json();

            updateFile(tempId, {
                id: data.file_id,
                type: data.file_type,
                status: 'ready',
                metadata: data.metadata,
                // Simple bounds estimation if available
                bounds: data.metadata.bounds ? {
                    north: data.metadata.bounds.top || 0,
                    south: data.metadata.bounds.bottom || 0,
                    east: data.metadata.bounds.right || 0,
                    west: data.metadata.bounds.left || 0
                } : undefined
            });

            addMessage({
                id: Date.now().toString(),
                role: 'assistant',
                content: `✅ **File Uploaded:** ${file.name}\n\n${data.summary}`,
                timestamp: new Date()
            });

            useToastStore.getState().addToast('success', `File uploaded: ${file.name}`);

        } catch (error) {
            updateFile(tempId, { status: 'error' });
            addMessage({
                id: Date.now().toString(),
                role: 'assistant',
                content: `❌ **Upload Error:** Failed to upload ${file.name}.`,
                timestamp: new Date()
            });
            useToastStore.getState().addToast('error', `Failed to upload ${file.name}`);
        }
    };

    return (
        <div className="flex flex-col h-full bg-white dark:bg-zinc-950">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto">
                <div className="max-w-3xl mx-auto w-full min-h-full p-4 space-y-6 flex flex-col">
                    {messages.length === 0 ? (
                        <div className="flex-1 flex flex-col items-center justify-center text-center p-8 opacity-60">
                            <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                                <img src="/logo.png" alt="GeoGPT" className="w-10 h-10 object-contain opacity-50" />
                            </div>
                            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">GeoGPT AI</h2>
                            <p className="text-zinc-500 max-w-md">
                                Upload GIS data (QGIS, GeoTiff, Shapefiles) and ask questions to analyze, visualize, and explore your spatial data.
                            </p>

                            <div className="grid grid-cols-2 gap-2 mt-8 w-full max-w-lg">
                                {PROMPT_TEMPLATES.slice(0, 4).map((t, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setInputValue(t.prompt)}
                                        className="p-3 text-sm text-left rounded-xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
                                    >
                                        {t.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        messages.map((msg) => (
                            <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                <div className={`
                                    w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border border-zinc-200 dark:border-zinc-700
                                    ${msg.role === 'user' ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900' : 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white'}
                                `}>
                                    {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                                </div>

                                <div className={`flex flex-col gap-2 max-w-[85%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                                    <div className={`
                                        px-4 py-3 rounded-2xl
                                        ${msg.role === 'user'
                                            ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 rounded-tr-sm'
                                            : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 rounded-tl-sm border border-zinc-200 dark:border-zinc-800'}
                                    `}>
                                        <div className="prose dark:prose-invert prose-sm max-w-none">
                                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                                {msg.content}
                                            </ReactMarkdown>
                                        </div>
                                    </div>

                                    {/* Charts */}
                                    {msg.charts && (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                                            {msg.charts.map((chart, idx) => (
                                                <ChartRenderer key={idx} chart={chart} />
                                            ))}
                                        </div>
                                    )}

                                    {/* Images */}
                                    {msg.images && (
                                        <div className="grid grid-cols-2 gap-2">
                                            {msg.images.map((img, idx) => (
                                                <img key={idx} src={img} alt="Result" className="rounded-lg border border-zinc-200 dark:border-zinc-700" />
                                            ))}
                                        </div>
                                    )}

                                    <span className="text-[10px] text-zinc-400 opacity-60">
                                        {new Date(msg.timestamp).toLocaleTimeString()}
                                    </span>
                                </div>
                            </div>
                        ))
                    )}
                    {isLoading && (
                        <div className="flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center">
                                <Bot size={16} className="text-zinc-900 dark:text-white" />
                            </div>
                            <div className="px-4 py-3 rounded-2xl rounded-tl-sm bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center gap-2">
                                <Loader2 className="w-4 h-4 animate-spin text-zinc-500" />
                                <span className="text-sm text-zinc-500">Analyzing data...</span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input Area */}
            <div className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
                <div className="max-w-3xl mx-auto w-full p-4">
                    <div className="flex flex-col rounded-[28px] p-2 shadow-sm transition-colors bg-white border border-zinc-200 dark:bg-[#303030] dark:border-transparent">
                        {currentFile && (
                            <div className="flex items-center gap-2 mb-1 px-2">
                                <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded-md flex items-center gap-1 border border-zinc-200 dark:border-zinc-700">
                                    <Paperclip size={12} />
                                    {currentFile.name}
                                </span>
                            </div>
                        )}

                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            onChange={handleFileUpload}
                            accept=".qgz,.qgs,.tif,.tiff,.shp,.geojson,.json,.kml,.zip"
                        />

                        <textarea
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSend();
                                }
                            }}
                            placeholder="Ask about your map data..."
                            className="custom-scrollbar w-full resize-none border-0 bg-transparent p-3 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-400 focus:ring-0 focus-visible:outline-none min-h-12 max-h-32"
                            rows={1}
                        />

                        <div className="mt-0.5 p-1 pt-0 flex items-center gap-2">
                            {/* Left Actions */}
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors hover:bg-zinc-100 dark:hover:bg-[#515151] focus-visible:outline-none"
                                title="Upload File"
                            >
                                <Upload size={20} />
                            </button>

                            <div className="relative">
                                <button
                                    onClick={() => setShowTools(!showTools)}
                                    className={`flex h-8 items-center gap-2 rounded-full px-3 py-1 text-sm transition-colors focus-visible:outline-none ${showTools
                                        ? 'bg-zinc-100 dark:bg-[#515151] text-zinc-900 dark:text-white'
                                        : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-[#515151]'
                                        }`}
                                    title="Analysis Tools"
                                >
                                    <Wrench size={16} />
                                    <span className="font-medium">Tools</span>
                                </button>

                                {showTools && (
                                    <div className="absolute bottom-12 left-0 w-56 bg-white dark:bg-[#303030] rounded-xl shadow-xl border border-zinc-200 dark:border-zinc-700 p-1 z-50 animate-in fade-in slide-in-from-bottom-2">
                                        <div className="text-xs font-semibold text-zinc-500 px-2 py-1.5 mb-1 uppercase tracking-wider">Charts</div>
                                        {[
                                            { label: 'Bar Chart', icon: BarChart3, prompt: 'Create a bar chart of [column]' },
                                            { label: 'Line Chart', icon: LineChart, prompt: 'Create a line chart of [column]' },
                                            { label: 'Pie Chart', icon: PieChart, prompt: 'Create a pie chart of [column]' },
                                            { label: 'Histogram', icon: Activity, prompt: 'Show histogram of [column]' },
                                            { label: 'Scatter Plot', icon: ScatterChart, prompt: 'Scatter plot of [col1] vs [col2]' },
                                            { label: 'Heatmap', icon: Grid, prompt: 'Generate a spatial heatmap' },
                                        ].map((tool) => (
                                            <button
                                                key={tool.label}
                                                onClick={() => {
                                                    setInputValue(tool.prompt);
                                                    setShowTools(false);
                                                    const textarea = document.querySelector('textarea');
                                                    if (textarea) textarea.focus();
                                                }}
                                                className="w-full flex items-center gap-2 px-2 py-1.5 text-sm text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-[#515151] rounded-lg transition-colors text-left"
                                            >
                                                <tool.icon size={14} className="text-zinc-500 dark:text-zinc-400" />
                                                {tool.label}
                                            </button>
                                        ))}

                                        <div className="h-px bg-zinc-100 dark:bg-zinc-700 my-1" />
                                        <div className="text-xs font-semibold text-zinc-500 px-2 py-1.5 mb-1 uppercase tracking-wider">Analysis</div>
                                        {[
                                            { label: 'Statistics', icon: Calculator, prompt: 'Show statistics for this file' },
                                            { label: 'Summary', icon: FileText, prompt: 'Create a summary report' },
                                        ].map((tool) => (
                                            <button
                                                key={tool.label}
                                                onClick={() => {
                                                    setInputValue(tool.prompt);
                                                    setShowTools(false);
                                                }}
                                                className="w-full flex items-center gap-2 px-2 py-1.5 text-sm text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-[#515151] rounded-lg transition-colors text-left"
                                            >
                                                <tool.icon size={14} className="text-zinc-500 dark:text-zinc-400" />
                                                {tool.label}
                                            </button>
                                        ))}

                                        <div className="h-px bg-zinc-100 dark:bg-zinc-700 my-1" />
                                        <button
                                            onClick={() => {
                                                import('@/lib/pdf-utils').then(({ generatePDF }) => {
                                                    generatePDF(messages);
                                                    useToastStore.getState().addToast('success', 'PDF Report downloaded');
                                                });
                                                setShowTools(false);
                                            }}
                                            className="w-full flex items-center gap-2 px-2 py-1.5 text-sm text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg transition-colors text-left font-medium"
                                        >
                                            <FileText size={14} />
                                            Export PDF Report
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Right Actions */}
                            <div className="ml-auto flex items-center gap-2">
                                {browserSupportsSpeechRecognition && (
                                    <button
                                        onClick={listening ? SpeechRecognition.stopListening : () => SpeechRecognition.startListening()}
                                        className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors focus-visible:outline-none ${listening
                                            ? 'text-red-500 bg-red-50 dark:bg-red-500/10 animate-pulse'
                                            : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-[#515151]'
                                            }`}
                                    >
                                        {listening ? <StopCircle size={20} /> : <Mic size={20} />}
                                    </button>
                                )}

                                <button
                                    onClick={handleSend}
                                    disabled={!inputValue.trim() || isLoading}
                                    className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 disabled:opacity-50 disabled:bg-zinc-900/50 dark:disabled:bg-white/50"
                                >
                                    {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                                </button>
                            </div>
                        </div>
                    </div>
                    <p className="text-[10px] text-center text-zinc-400 mt-2">
                        GeoGPT can make mistakes. Verify important information.
                    </p>
                </div>
            </div>
        </div>
    );
}
