import React from 'react';

export default function APIAuthPage() {
    return (
        <div className="space-y-8">
            <section>
                <h1 className="text-4xl font-bold text-zinc-900 mb-4">Authentication</h1>
                <p className="text-xl text-zinc-600 leading-relaxed">
                    GeoGPT allows you to use your own AI provider keys for processing queries.
                    This ensures you have full control over your usage and costs.
                </p>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-zinc-900">Configuring your API Key</h2>
                <p className="text-zinc-600">
                    You can set your API key directly within the application. This key is stored
                    locally in your browser and is never shared with anyone except the AI provider
                    during processing.
                </p>

                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-zinc-900">Steps to Configure:</h3>
                    <ol className="list-decimal list-inside text-zinc-600 space-y-2 ml-4">
                        <li>Open the <strong>Settings</strong> modal from the sidebar.</li>
                        <li>Enter your provider API key (e.g., OpenAI or Anthropic).</li>
                        <li>Click <strong>Save</strong>.</li>
                    </ol>
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-2xl font-bold text-zinc-900">Security</h2>
                <p className="text-zinc-600">
                    Your keys are encrypted and stored in your browser's <code className="bg-zinc-100 px-1 rounded">localStorage</code>.
                    They are sent to the backend only when you perform a chat query, where they are
                    used as a bearer token to communicate with the AI models.
                </p>
            </section>

            <section className="p-6 bg-amber-50 rounded-xl border border-amber-100">
                <h3 className="text-amber-900 font-semibold mb-2">Important Note</h3>
                <p className="text-amber-800 text-sm">
                    If you do not provide an API key, the system may use a default trial key
                    with limited capacity and lower rate limits.
                </p>
            </section>
        </div>
    );
}
