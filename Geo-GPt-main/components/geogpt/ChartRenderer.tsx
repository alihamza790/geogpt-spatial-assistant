'use client';

import { ChartData } from '@/lib/geogpt-store';
import { BarChart3, PieChart, LineChart, Activity, Grid, Download, Copy, Maximize2, Check } from 'lucide-react';
import { useState } from 'react';

export default function ChartRenderer({ chart }: { chart: ChartData }) {
    const [copied, setCopied] = useState(false);

    const iconMap = {
        bar: BarChart3,
        pie: PieChart,
        line: LineChart,
        histogram: Activity,
        heatmap: Grid
    };
    const Icon = iconMap[chart.type] || BarChart3;

    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = `data:image/png;base64,${chart.data}`;
        link.download = `${chart.title.toLowerCase().replace(/\s+/g, '-')}.png`;
        link.click();
    };

    const handleCopy = async () => {
        try {
            const res = await fetch(`data:image/png;base64,${chart.data}`);
            const blob = await res.blob();
            await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    return (
        <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-sm transition-all hover:shadow-md group">
            <div className="flex items-center justify-between px-4 py-3 bg-zinc-50 dark:bg-zinc-800/50 border-b border-zinc-200 dark:border-zinc-700">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                        <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">{chart.title}</span>
                </div>
            </div>

            <div className="p-4 bg-white dark:bg-zinc-900 relative flex justify-center">
                <img
                    src={`data:image/png;base64,${chart.data}`}
                    alt={chart.title}
                    className="w-full rounded-lg object-contain max-h-[400px]"
                />
            </div>

            <div className="px-4 py-2 bg-zinc-50 dark:bg-zinc-800/30 border-t border-zinc-200 dark:border-zinc-700 flex justify-end gap-2">
                <button
                    onClick={handleCopy}
                    className="p-1.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-md transition-colors"
                    title="Copy to Clipboard"
                >
                    {copied ? <Check className="w-4 h-4 text-zinc-900 dark:text-white" /> : <Copy className="w-4 h-4" />}
                </button>
                <button
                    onClick={handleDownload}
                    className="p-1.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-md transition-colors"
                    title="Download Chart"
                >
                    <Download className="w-4 h-4" />
                </button>
                <button
                    onClick={() => window.open(`data:image/png;base64,${chart.data}`, '_blank')}
                    className="p-1.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-md transition-colors"
                    title="Open Full Size"
                >
                    <Maximize2 className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}
