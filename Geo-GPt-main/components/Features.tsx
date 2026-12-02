import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  BrainCircuit,
  Layers,
  BarChart3,
  ShieldCheck,
  FileJson,
  Zap,
  Globe2,
  Database
} from 'lucide-react';

// Define the icon type.
type IconType = React.ElementType;

export interface FeatureItem {
  id: string;
  icon: IconType;
  title: string;
  description: string;
  tag?: string;
}

const yourFeatures: FeatureItem[] = [
  {
    id: "ai-analysis",
    icon: BrainCircuit,
    title: "AI Spatial Intelligence",
    description: "Interact with your geospatial data using natural language. Ask complex questions about terrain, vegetation, or urban layouts and get instant expert answers.",
    tag: "Core AI"
  },
  {
    id: "multi-format",
    icon: Layers,
    title: "Open GIS Standards",
    description: "Built on OGC standards for full compatibility with QGIS workflows. Seamlessly ingest GeoTIFF, Shapefiles, and GeoJSON with zero vendor lock-in.",
    tag: "OGC Compliant"
  },
  {
    id: "auto-viz",
    icon: BarChart3,
    title: "Reproducible Research",
    description: "Designed for open science. Every analysis and visualization is deterministic, ensuring your research results are reproducible and verifiable.",
    tag: "Open Science"
  },
  {
    id: "privacy",
    icon: ShieldCheck,
    title: "Privacy-First Design",
    description: "Your raw data stays on your server. We only extract essential metadata for AI processing, ensuring total security for sensitive spatial assets.",
    tag: "Secure"
  },
  {
    id: "metadata",
    icon: FileJson,
    title: "Deep Metadata Extraction",
    description: "Automatically calculate band statistics, coordinate bounds, and attribute summaries. Understand the 'what' and 'where' of your data in seconds.",
    tag: "Automated"
  },
  {
    id: "performance",
    icon: Zap,
    title: "High-Performance Processing",
    description: "Built on FastAPI and optimized Python GIS libraries, GeoGPT handles large-scale datasets with minimal latency and maximum reliability.",
    tag: "Fast"
  }
];

export default function FeaturesSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden z-0 opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-gray-100 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-gray-50 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-semibold tracking-wider uppercase text-gray-500 mb-3">
            Powerful Capabilities
          </h2>
          <h3 className="text-4xl md:text-5xl font-medium tracking-tight text-black mb-6">
            Everything you need for <span className="text-gray-400 italic">Modern GIS</span>
          </h3>
          <p className="text-lg text-gray-600 leading-relaxed">
            GeoGPT combines the power of Large Language Models with industry-standard spatial libraries
            to provide a seamless analysis experience.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {yourFeatures.map((feature) => (
            <Card
              key={feature.id}
              className="group relative bg-white border-gray-200 hover:border-black transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden"
            >
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 rounded-xl bg-gray-50 text-black group-hover:bg-black group-hover:text-white transition-colors duration-500 border border-gray-100">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  {feature.tag && (
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 bg-gray-50 px-2 py-1 rounded-md border border-gray-100">
                      {feature.tag}
                    </span>
                  )}
                </div>
                <CardTitle className="text-xl font-medium text-black group-hover:translate-x-1 transition-transform duration-500">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed text-gray-600 group-hover:text-gray-900 transition-colors duration-500">
                  {feature.description}
                </CardDescription>
              </CardContent>

              {/* Subtle hover line */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-black transition-all duration-700 group-hover:w-full" />
            </Card>
          ))}
        </div>

        {/* Bottom CTA or Note */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 border border-gray-100 text-sm text-gray-500">
            <Globe2 className="w-4 h-4" />
            <span>Supporting global spatial standards and open-source GIS formats</span>
          </div>
        </div>
      </div>
    </section>
  );
}

