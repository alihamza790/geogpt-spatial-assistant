'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Share2, FileCheck, Users } from 'lucide-react';

const principles = [
    {
        title: "OGC Standards",
        description: "Full compliance with Open Geospatial Consortium standards for seamless interoperability.",
        icon: Shield,
    },
    {
        title: "Reproducible Research",
        description: "Deterministic analysis ensures that every research result can be verified and reproduced.",
        icon: FileCheck,
    },
    {
        title: "Open Science",
        description: "Designed to support the global movement for transparent and accessible scientific knowledge.",
        icon: Share2,
    },
    {
        title: "Collaborative GIS",
        description: "Built to bridge the gap between researchers, students, and professional GIS workflows.",
        icon: Users,
    }
];

export default function OpenScience() {
    return (
        <section className="py-16 bg-zinc-900 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {principles.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex flex-col items-center text-center group"
                        >
                            <div className="mb-4 text-zinc-500 group-hover:text-white transition-colors duration-300">
                                <item.icon size={32} strokeWidth={1.5} />
                            </div>
                            <h3 className="text-white font-medium mb-2">{item.title}</h3>
                            <p className="text-zinc-500 text-xs leading-relaxed max-w-[200px]">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
