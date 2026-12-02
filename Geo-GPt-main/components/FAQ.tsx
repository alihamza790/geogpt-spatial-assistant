"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  ChevronDown,
  MessageCircle,
  Mail,
  Globe2,
  ShieldCheck,
  Zap,
  Database,
  Layers,
  Cpu,
  HelpCircle
} from "lucide-react";

type FAQItem = {
  id: string;
  question: string;
  answer: string;
  category: string;
  icon: any;
};

const FAQItemComponent = ({
  item,
  isOpen,
  onClick
}: {
  item: FAQItem;
  isOpen: boolean;
  onClick: () => void;
}) => {
  return (
    <div className="group">
      <button
        onClick={onClick}
        className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 ${isOpen
          ? "bg-white border-black shadow-[0_10px_40px_rgba(0,0,0,0.04)]"
          : "bg-gray-50/50 border-gray-100 hover:border-gray-200 hover:bg-white"
          }`}
      >
        <div className="flex items-start gap-4">
          <div className={`p-2.5 rounded-xl transition-colors duration-300 ${isOpen ? "bg-black text-white" : "bg-white text-gray-400 border border-gray-100 group-hover:text-black"
            }`}>
            <item.icon className="h-5 w-5" />
          </div>
          <div className="flex-1 pt-1">
            <div className="flex items-center justify-between gap-4">
              <h3 className={`text-lg font-medium transition-colors duration-300 ${isOpen ? "text-black" : "text-gray-700"
                }`}>
                {item.question}
              </h3>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                className="flex-shrink-0"
              >
                <ChevronDown className={`h-5 w-5 ${isOpen ? "text-black" : "text-gray-400"}`} />
              </motion.div>
            </div>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0, marginTop: 0 }}
                  animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                  exit={{ height: 0, opacity: 0, marginTop: 0 }}
                  transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                  className="overflow-hidden"
                >
                  <p className="text-gray-600 leading-relaxed text-[15px]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </button>
    </div>
  );
};

const CategoryTab = ({
  category,
  isSelected,
  onClick
}: {
  category: string;
  isSelected: boolean;
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${isSelected
      ? "bg-black text-white shadow-lg shadow-black/10"
      : "text-gray-500 hover:text-black hover:bg-gray-100"
      }`}
  >
    {category.charAt(0).toUpperCase() + category.slice(1)}
  </button>
);

export default function FAQSection() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [openItem, setOpenItem] = useState<string | null>("1");

  const faqData: FAQItem[] = [
    {
      id: "1",
      question: "What exactly is GeoGPT?",
      answer: "GeoGPT is a specialized AI platform designed for spatial intelligence. It allows researchers, urban planners, and GIS professionals to analyze complex geospatial data—like satellite imagery and vector maps—using natural language queries instead of complex SQL or specialized software scripts.",
      category: "general",
      icon: Globe2
    },
    {
      id: "2",
      question: "Which GIS file formats are supported?",
      answer: "We support a wide range of industry-standard formats including GeoTIFF (raster), Shapefiles, GeoJSON, and KML. Additionally, GeoGPT can ingest full QGIS project files (.qgz) to maintain layer hierarchies and symbology during analysis.",
      category: "technical",
      icon: Layers
    },
    {
      id: "3",
      question: "How does GeoGPT handle data privacy?",
      answer: "Privacy is our core priority. Your raw spatial data is processed locally or on your private cloud. GeoGPT only extracts anonymized metadata and statistical summaries to feed the AI engine, ensuring your sensitive geographic assets never leave your secure environment.",
      category: "security",
      icon: ShieldCheck
    },
    {
      id: "4",
      question: "Can I use GeoGPT as a QGIS plugin?",
      answer: "Yes! We offer a dedicated QGIS plugin that brings GeoGPT's natural language capabilities directly into your desktop GIS workflow. You can ask questions about your active layers and see visualizations generated in real-time within the QGIS canvas.",
      category: "general",
      icon: Cpu
    },
    {
      id: "5",
      question: "Is there a limit to the file size I can upload?",
      answer: "Our cloud-hosted version supports files up to 2GB. For enterprise users with larger datasets (e.g., multi-terabyte satellite mosaics), we recommend our on-premise deployment which leverages your local compute power for unlimited processing.",
      category: "technical",
      icon: Database
    },
    {
      id: "6",
      question: "How fast are the AI-driven analyses?",
      answer: "Most metadata extractions and simple queries (like 'find the average elevation') take less than 5 seconds. Complex spatial joins or multi-band raster calculations are optimized using our proprietary deterministic engine, typically completing in under 30 seconds.",
      category: "technical",
      icon: Zap
    }
  ];

  const categories = ["all", "general", "technical", "security"];

  const filteredFAQs = selectedCategory === "all"
    ? faqData
    : faqData.filter(item => item.category === selectedCategory);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-gray-50 blur-[120px]" />
        <div className="absolute bottom-[-5%] left-[-5%] w-[25%] h-[25%] rounded-full bg-gray-50 blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 border border-gray-200 text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-6">
              <HelpCircle className="w-3 h-3" />
              Support Center
            </div>
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-black mb-6">
              Common <span className="text-gray-400 italic">Questions</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Everything you need to know about GeoGPT. Can't find what you're looking for?
              Our spatial experts are just a message away.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <CategoryTab
                key={cat}
                category={cat}
                isSelected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
              />
            ))}
          </div>

          {/* FAQ List */}
          <div className="space-y-4 mb-20">
            <AnimatePresence mode="popLayout">
              {filteredFAQs.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <FAQItemComponent
                    item={item}
                    isOpen={openItem === item.id}
                    onClick={() => setOpenItem(openItem === item.id ? null : item.id)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Contact Card */}

        </div>
      </div>
    </section>
  );
}