import React from 'react';
import Navbar from '@/components/NavigationBar';
import { FooterSection } from '@/components/footer-section';
import Link from 'next/link';

const docsNavigation = [
    {
        title: 'Getting Started',
        links: [
            { title: 'Introduction', href: '/docs' },
            { title: 'Quick Start', href: '/docs/quick-start' },
            { title: 'Installation', href: '/docs/installation' },
        ],
    },
    {
        title: 'Core Concepts',
        links: [
            { title: 'Spatial Analysis', href: '/docs/spatial-analysis' },
            { title: 'Data Sources', href: '/docs/data-sources' },
            { title: 'AI Models', href: '/docs/ai-models' },
        ],
    },
    {
        title: 'API Reference',
        links: [
            { title: 'Authentication', href: '/docs/api/auth' },
            { title: 'Endpoints', href: '/docs/api/endpoints' },
            { title: 'Rate Limits', href: '/docs/api/limits' },
        ],
    },
];

export default function DocsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Navbar />
            <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-32 pb-16">
                <div className="mb-8">
                    <Link
                        href="/"
                        className="text-sm text-zinc-500 hover:text-black flex items-center gap-2 transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                        Back to Home
                    </Link>
                </div>
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Sidebar */}
                    <aside className="lg:w-64 flex-shrink-0">
                        <nav className="sticky top-24 space-y-8">
                            {docsNavigation.map((section) => (
                                <div key={section.title}>
                                    <h5 className="text-sm font-semibold text-zinc-900 mb-4 uppercase tracking-wider">
                                        {section.title}
                                    </h5>
                                    <ul className="space-y-3">
                                        {section.links.map((link) => (
                                            <li key={link.href}>
                                                <Link
                                                    href={link.href}
                                                    className="text-zinc-600 hover:text-black transition-colors text-sm"
                                                >
                                                    {link.title}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </nav>
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1 min-w-0">
                        <div className="max-w-none">
                            {children}
                        </div>
                    </main>
                </div>
            </div>
            <FooterSection />
        </div>
    );
}
