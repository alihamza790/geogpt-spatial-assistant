'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    CloudUpload,
    Settings2,
    BrainCircuit,
    LineChart,
    ArrowRight,
    Database,
    Cpu,
    Globe
} from 'lucide-react';

const steps = [
    {
        title: "Data Ingestion",
        description: "Upload industry-standard formats like GeoTIFF, Shapefile, or QGIS projects. Our system securely handles the raw spatial data.",
        icon: CloudUpload,
    },
    {
        title: "Preprocessing",
        description: "Automated extraction of metadata, CRS verification, and spatial indexing using high-performance GIS libraries.",
        icon: Settings2,
    },
    {
        title: "AI Spatial Analysis",
        description: "Large Language Models interpret your natural language queries and map them to precise spatial algorithms.",
        icon: BrainCircuit,
    },
    {
        title: "Visualization",
        description: "Instant generation of interactive maps, statistical charts, and professional reports for your research.",
        icon: LineChart,
    }
];

export default function Methodology() {
    return (
        <section className="py-24 bg-white relative overflow-hidden" id="methodology">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-medium text-black mb-4 tracking-tight"
                    >
                        Methodology & Architecture
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-zinc-500 text-lg"
                    >
                        A transparent, four-stage workflow designed for scientific accuracy and research integrity.
                    </motion.p>
                </div>

                {/* Visual Architecture Diagram */}
                <div className="relative mb-24 hidden lg:block">
                    <div className="absolute top-1/2 left-0 w-full h-px bg-zinc-100 -translate-y-1/2 z-0" />
                    <div className="flex justify-between relative z-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex flex-col items-center text-center max-w-[200px]"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-white border border-zinc-200 flex items-center justify-center mb-6 shadow-sm group hover:border-black transition-colors duration-300">
                                    <step.icon size={28} className="text-zinc-900" />
                                </div>
                                <h3 className="text-sm font-semibold text-zinc-900 mb-2">{step.title}</h3>
                                {index < steps.length - 1 && (
                                    <div className="absolute top-8 left-[calc(50%+40px)] w-[calc(100%-80px)] pointer-events-none">
                                        <ArrowRight size={16} className="text-zinc-200" />
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Mobile/Detail Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-8 rounded-2xl border border-zinc-100 bg-zinc-50/30 hover:bg-white hover:border-zinc-200 transition-all duration-300"
                        >
                            <div className="text-zinc-300 font-mono text-4xl mb-6">0{index + 1}</div>
                            <h3 className="text-lg font-semibold text-zinc-900 mb-3">
                                {step.title}
                            </h3>
                            <p className="text-zinc-500 text-sm leading-relaxed">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Technical Stack Summary */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20 p-8 rounded-3xl border border-zinc-100 bg-zinc-900 text-white flex flex-col md:flex-row items-center justify-between gap-8"
                >
                    <div className="flex items-center gap-6">
                        <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center">
                            <Cpu size={24} className="text-zinc-400" />
                        </div>
                        <div>
                            <h4 className="text-lg font-medium">Encouraging Open Science</h4>
                            <p className="text-zinc-400 text-sm">Designed for reproducible research and OGC compliance</p>
                        </div>
                    </div>
                    <div className="flex gap-8">
                        <div className="flex items-center gap-2">
                            <Database size={18} className="text-zinc-500" />
                            <span className="text-sm font-medium">Open Standards</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Globe size={18} className="text-zinc-500" />
                            <span className="text-sm font-medium">Reproducible Results</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
