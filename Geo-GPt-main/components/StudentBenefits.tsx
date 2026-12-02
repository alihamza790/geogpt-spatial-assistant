'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    GraduationCap,
    Zap,
    BookOpen,
    MousePointer2,
    Code2,
    Heart
} from 'lucide-react';

const benefits = [
    {
        title: "Accelerated Data Understanding",
        description: "Skip the steep learning curve. Get instant explanations of complex spatial datasets and metadata in plain language.",
        icon: Zap,
    },
    {
        title: "Software Independence",
        description: "Analyze QGIS projects and GeoTIFFs directly in your browser. No need for high-end hardware or expensive software licenses.",
        icon: MousePointer2,
    },
    {
        title: "Your Personal AI GIS Tutor",
        description: "Not sure what a CRS is or how to interpret a histogram? Ask GeoGPT. It's like having a GIS professor available 24/7.",
        icon: GraduationCap,
    },
    {
        title: "Master Industry Standards",
        description: "Get hands-on experience with real-world formats like Shapefiles and Rasters, preparing you for professional GIS workflows.",
        icon: BookOpen,
    }
];

export default function StudentBenefits() {
    return (
        <section className="py-24 bg-zinc-50 relative overflow-hidden" id="students">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-zinc-200/50 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    <div className="lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black text-white text-xs font-medium mb-6"
                        >
                            <Heart size={12} className="fill-current" />
                            Built by a student, for students
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-medium text-black mb-6 tracking-tight"
                        >
                            How GeoGPT helps <span className="text-zinc-400">GIS Students</span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-zinc-600 text-lg mb-8 leading-relaxed"
                        >
                            As a student, I know how overwhelming GIS can be. GeoGPT was built to bridge the gap
                            between complex spatial theory and practical data exploration, making GIS accessible
                            to everyone, regardless of their technical background.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="flex flex-wrap gap-4"
                        >
                            <div className="flex items-center gap-2 text-sm text-zinc-500">
                                <div className="w-1.5 h-1.5 rounded-full bg-zinc-300" />
                                Erasmus Supported
                            </div>
                            <div className="flex items-center gap-2 text-sm text-zinc-500">
                                <div className="w-1.5 h-1.5 rounded-full bg-zinc-300" />
                                Open Source Spirit
                            </div>
                            <div className="flex items-center gap-2 text-sm text-zinc-500">
                                <div className="w-1.5 h-1.5 rounded-full bg-zinc-300" />
                                Research Focused
                            </div>
                        </motion.div>
                    </div>

                    <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="p-6 rounded-2xl bg-white border border-zinc-200 hover:border-black transition-all duration-300 shadow-sm hover:shadow-md"
                            >
                                <div className="w-10 h-10 rounded-lg bg-zinc-50 flex items-center justify-center mb-4 border border-zinc-100">
                                    <benefit.icon size={20} className="text-zinc-900" />
                                </div>
                                <h3 className="text-base font-semibold text-zinc-900 mb-2">
                                    {benefit.title}
                                </h3>
                                <p className="text-zinc-500 text-xs leading-relaxed">
                                    {benefit.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
