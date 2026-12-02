import React from 'react';

export default function InstallationPage() {
    return (
        <div className="space-y-8">
            <section>
                <h1 className="text-4xl font-bold text-zinc-900 mb-4">Installation</h1>
                <p className="text-xl text-zinc-600 leading-relaxed">
                    GeoGPT consists of a Next.js frontend and a FastAPI backend. Follow these steps
                    to set up the project for local development.
                </p>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-zinc-900">Prerequisites</h2>
                <ul className="list-disc list-inside text-zinc-600 space-y-2">
                    <li>Node.js 18+ and npm</li>
                    <li>Python 3.9+</li>
                    <li>GDAL/OGR libraries (for spatial data processing)</li>
                </ul>

                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-zinc-900">1. Frontend Setup</h3>
                    <p className="text-zinc-600">Install dependencies and start the development server:</p>
                    <div className="bg-zinc-900 text-zinc-100 p-4 rounded-lg font-mono text-sm">
                        npm install<br />
                        npm run dev
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-zinc-900">2. Backend Setup</h3>
                    <p className="text-zinc-600">Navigate to the backend directory, install requirements, and run the FastAPI server:</p>
                    <div className="bg-zinc-900 text-zinc-100 p-4 rounded-lg font-mono text-sm">
                        pip install -r requirements.txt<br />
                        uvicorn main:app --reload
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-zinc-900">3. Environment Variables</h3>
                    <p className="text-zinc-600">Create a <code className="bg-zinc-100 px-1 rounded">.env.local</code> file in the root directory:</p>
                    <div className="bg-zinc-900 text-zinc-100 p-4 rounded-lg font-mono text-sm">
                        NEXT_PUBLIC_API_URL=http://localhost:8000
                    </div>
                </div>
            </section>

            <section className="border-t pt-8">
                <h2 className="text-2xl font-bold text-zinc-900 mb-4">Production Deployment</h2>
                <p className="text-zinc-600 mb-4">
                    The application is designed to be deployed on platforms like Vercel (frontend)
                    and Render/Heroku (backend). Ensure the <code className="bg-zinc-100 px-1 rounded">NEXT_PUBLIC_API_URL</code>
                    is updated to your production backend URL.
                </p>
            </section>
        </div>
    );
}
