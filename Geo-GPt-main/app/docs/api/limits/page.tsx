import React from 'react';

export default function APILimitsPage() {
    return (
        <div className="space-y-8">
            <section>
                <h1 className="text-4xl font-bold text-zinc-900 mb-4">Usage & Limits</h1>
                <p className="text-xl text-zinc-600 leading-relaxed">
                    GeoGPT includes built-in cost tracking and usage limits to help you manage
                    your AI resource consumption.
                </p>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-zinc-900">Cost Tracking</h2>
                <p className="text-zinc-600">
                    The application tracks token usage for every request. You can view your real-time
                    stats in the <strong>Usage</strong> section of the sidebar:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-6 bg-zinc-50 rounded-xl border border-zinc-100 text-center">
                        <div className="text-sm text-zinc-500 uppercase tracking-wider mb-1">Tokens</div>
                        <div className="text-2xl font-bold text-zinc-900">Real-time</div>
                    </div>
                    <div className="p-6 bg-zinc-50 rounded-xl border border-zinc-100 text-center">
                        <div className="text-sm text-zinc-500 uppercase tracking-wider mb-1">Estimated Cost</div>
                        <div className="text-2xl font-bold text-zinc-900">USD ($)</div>
                    </div>
                    <div className="p-6 bg-zinc-50 rounded-xl border border-zinc-100 text-center">
                        <div className="text-sm text-zinc-500 uppercase tracking-wider mb-1">Requests</div>
                        <div className="text-2xl font-bold text-zinc-900">Count</div>
                    </div>
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-2xl font-bold text-zinc-900">Setting a Budget</h2>
                <p className="text-zinc-600">
                    You can set a maximum cost limit in the <strong>Settings</strong> modal.
                    Once this limit is reached, the AI will stop responding to prevent further charges
                    until the limit is increased.
                </p>
            </section>

            <section className="p-6 border border-zinc-200 rounded-2xl bg-zinc-50">
                <h3 className="text-lg font-semibold mb-2">Rate Limiting</h3>
                <p className="text-zinc-600 text-sm">
                    The backend implements rate limiting to ensure service stability. If you
                    receive a "Too Many Requests" error, please wait a few moments before
                    sending another query.
                </p>
            </section>
        </div>
    );
}
