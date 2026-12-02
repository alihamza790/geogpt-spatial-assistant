'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    Layers,
    BarChart3,
    FileSearch,
    Map as MapIcon,
    FileText,
    ArrowRight
} from 'lucide-react';

const useCases = [
    {
        title: "QGIS Project Exploration",
        description: "Deep-dive into complex QGIS projects. Query layer properties, visibility, and feature counts using natural language for rapid research auditing.",
        icon: Layers,
    },
    {
        title: "Raster Band Analysis",
        description: "Analyze GeoTIFF satellite imagery. Calculate band statistics, mean values, and zonal distributions for environmental and climate monitoring.",
        icon: MapIcon,
    },
    {
        title: "Vector Attribute Mining",
        description: "Extract insights from Shapefiles and GeoJSON. Automatically generate charts and summaries from attribute tables for urban and social studies.",
        icon: BarChart3,
    },
    {
        title: "Spatial Metadata Auditing",
        description: "Instantly verify Coordinate Reference Systems (CRS), spatial extents, and data quality to ensure scientific integrity in academic workflows.",
        icon: FileSearch,
    },
    {
        title: "Automated Research Reporting",
        description: "Convert spatial analysis conversations into professional PDF reports, complete with AI explanations and generated visualizations for submissions.",
        icon: FileText,
    }
];

export default function UseCases() {
    return (
        <section className="py-24 bg-white overflow-hidden" id="use-cases">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-medium text-black mb-4 tracking-tight"
                    >
                        Academic & Research Applications
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-zinc-500 text-lg"
                    >
                        Grounded in real GIS operations, GeoGPT bridges the gap between raw spatial data
                        and academic insights through AI-driven analysis.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {useCases.map((useCase, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group p-8 rounded-2xl border border-zinc-100 bg-white hover:border-zinc-200 hover:shadow-sm transition-all duration-300"
                        >
                            <div className="w-12 h-12 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition-all duration-300">
                                <useCase.icon size={22} strokeWidth={1.5} />
                            </div>
                            <h3 className="text-lg font-semibold text-zinc-900 mb-3">
                                {useCase.title}
                            </h3>
                            <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                                {useCase.description}
                            </p>
                            <div className="flex items-center text-xs font-medium text-zinc-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                Explore capability <ArrowRight size={14} className="ml-1" />
                            </div>
                        </motion.div>
                    ))}

                    {/* Call to action card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="group p-8 rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/50 flex flex-col items-center justify-center text-center transition-all duration-300"
                    >
                        <h3 className="text-lg font-semibold text-zinc-900 mb-2">Ready to analyze?</h3>
                        <p className="text-zinc-500 text-sm mb-6">Start your research session now.</p>
                        <a
                            href="/geogpt"
                            className="px-6 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-zinc-800 transition-colors"
                        >
                            Launch GeoGPT
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
