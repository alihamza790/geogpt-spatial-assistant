"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Globe2,
  Zap,
  ShieldCheck,
  Sparkles,
  Map as MapIcon
} from "lucide-react";
import Link from "next/link";

export function CTADemo() {
  return (
    <section className="py-24 relative overflow-hidden bg-white">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03]"
          style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gray-100 rounded-full blur-[120px] opacity-50" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gray-50 rounded-full blur-[120px] opacity-50" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-[2.5rem] border border-gray-100 bg-white p-8 md:p-16 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.05)] overflow-hidden group">
            {/* Animated Gradient Border Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-transparent to-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div>
                  <Badge className="mb-6 bg-black text-white hover:bg-black/90 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] border-none">
                    <Sparkles className="w-3 h-3 mr-2" />
                    Ready to scale?
                  </Badge>
                  <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-black leading-[1.1]">
                    Transform your <span className="text-gray-400 italic">Spatial Workflow</span> today.
                  </h2>
                  <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                    Join the next generation of GIS professionals using AI to unlock
                    deeper insights from geographic data in record time.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-black text-white hover:bg-gray-800 rounded-full px-8 h-14 text-base font-medium transition-all hover:scale-[1.02] active:scale-[0.98]">
                    <Link href="/geogpt" className="flex items-center gap-2">
                      Get Started for Free
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>

                </div>

                <div className="flex flex-wrap gap-6 pt-4">
                  {[
                    { icon: ShieldCheck, text: "Privacy First" },
                    { icon: Zap, text: "Instant Analysis" },
                    { icon: Globe2, text: "Global Support" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-400">
                      <item.icon className="w-4 h-4" />
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative hidden lg:block">
                <div className="relative aspect-square w-full max-w-[400px] mx-auto">
                  {/* Decorative Abstract Map Elements */}
                  <div className="absolute inset-0 bg-gray-50 rounded-3xl rotate-3 border border-gray-100" />
                  <div className="absolute inset-0 bg-white rounded-3xl -rotate-3 border border-gray-100 shadow-xl flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 opacity-[0.05]"
                      style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                    <motion.div
                      animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, 0]
                      }}
                      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                      className="relative z-10"
                    >
                      <div className="w-24 h-24 rounded-2xl bg-black flex items-center justify-center shadow-2xl">
                        <MapIcon className="w-12 h-12 text-white" />
                      </div>
                    </motion.div>

                    {/* Floating UI Elements */}
                    <div className="absolute top-8 right-8 p-3 bg-white rounded-xl shadow-lg border border-gray-50 animate-bounce" style={{ animationDuration: '3s' }}>
                      <div className="w-8 h-1.5 bg-gray-200 rounded-full mb-1.5" />
                      <div className="w-12 h-1.5 bg-gray-100 rounded-full" />
                    </div>
                    <div className="absolute bottom-12 left-8 p-3 bg-white rounded-xl shadow-lg border border-gray-50 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                      <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-green-400" />
                        <div className="w-8 h-2 bg-gray-100 rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}