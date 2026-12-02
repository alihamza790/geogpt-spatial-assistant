'use client';

import { useState, useEffect } from 'react';
import { X, Save, AlertTriangle, DollarSign, Key, Trash2 } from 'lucide-react';
import { useGeoGPTStore } from '@/lib/geogpt-store';
import { useToastStore } from '@/lib/toast-store';

export default function SettingsModal() {
    const {
        isSettingsOpen,
        setSettingsOpen,
        apiKey,
        setApiKey,
        costLimit,
        setCostLimit,
        usageStats,
        resetUsageStats
    } = useGeoGPTStore();

    const [tempKey, setTempKey] = useState(apiKey);
    const [tempLimit, setTempLimit] = useState(costLimit.toString());
    const [showKey, setShowKey] = useState(false);

    useEffect(() => {
        if (isSettingsOpen) {
            setTempKey(apiKey);
            setTempLimit(costLimit.toString());
        }
    }, [isSettingsOpen, apiKey, costLimit]);

    if (!isSettingsOpen) return null;

    const handleSave = () => {
        setApiKey(tempKey);
        const limit = parseFloat(tempLimit);
        setCostLimit(isNaN(limit) ? 0 : limit);
        setSettingsOpen(false);
        useToastStore.getState().addToast('success', 'Settings saved successfully');
    };

    const usagePercentage = costLimit > 0 ? Math.min((usageStats.estimatedCost / costLimit) * 100, 100) : 0;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden animate-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
                    <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Settings</h2>
                    <button
                        onClick={() => setSettingsOpen(false)}
                        className="p-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-white rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* API Key Section */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
                            <Key size={16} /> OpenAI API Key
                        </label>
                        <div className="relative">
                            <input
                                type={showKey ? "text" : "password"}
                                value={tempKey}
                                onChange={(e) => setTempKey(e.target.value)}
                                placeholder="sk-..."
                                className="w-full p-2.5 pr-10 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                            />
                            <button
                                type="button"
                                onClick={() => setShowKey(!showKey)}
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white px-2 py-1 rounded"
                            >
                                {showKey ? "Hide" : "Show"}
                            </button>
                        </div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            Your key is stored locally in your browser.
                        </p>
                    </div>

                    <div className="h-px bg-zinc-200 dark:bg-zinc-800" />

                    {/* Usage Limit Section */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
                                <DollarSign size={16} /> Monthly Budget Limit
                            </label>
                            <div className="flex items-center gap-2">
                                <span className="text-xs text-zinc-500">Current Usage:</span>
                                <span className="text-sm font-bold text-zinc-900 dark:text-white">
                                    ${usageStats.estimatedCost.toFixed(4)}
                                </span>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">$</div>
                            <input
                                type="number"
                                value={tempLimit}
                                onChange={(e) => setTempLimit(e.target.value)}
                                min="0"
                                step="0.01"
                                placeholder="0.00 (Unlimited)"
                                className="w-full p-2.5 pl-8 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                            />
                        </div>

                        {costLimit > 0 && (
                            <div className="space-y-1">
                                <div className="flex justify-between text-xs text-zinc-500">
                                    <span>{usagePercentage.toFixed(1)}% used</span>
                                    <span>${costLimit.toFixed(2)} limit</span>
                                </div>
                                <div className="h-2 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full transition-all duration-500 ${usagePercentage >= 100 ? 'bg-red-500' :
                                            usagePercentage >= 80 ? 'bg-amber-500' :
                                                'bg-emerald-500'
                                            }`}
                                        style={{ width: `${usagePercentage}%` }}
                                    />
                                </div>
                                {usagePercentage >= 100 && (
                                    <p className="text-xs text-red-500 flex items-center gap-1 mt-1">
                                        <AlertTriangle size={12} /> Limit reached. Requests will be paused.
                                    </p>
                                )}
                            </div>
                        )}

                        <button
                            onClick={resetUsageStats}
                            className="text-xs text-red-500 hover:text-red-600 flex items-center gap-1 transition-colors"
                        >
                            <Trash2 size={12} /> Reset Usage Statistics
                        </button>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 flex justify-end gap-2">
                    <button
                        onClick={() => setSettingsOpen(false)}
                        className="px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className="px-4 py-2 text-sm font-medium text-white bg-zinc-900 dark:bg-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 rounded-lg transition-colors flex items-center gap-2"
                    >
                        <Save size={16} /> Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}
