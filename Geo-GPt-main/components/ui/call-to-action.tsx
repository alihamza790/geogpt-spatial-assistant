'use client';

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from 'framer-motion';
import { LucideCloudLightning } from "lucide-react";

interface GradientBarsProps {
  bars?: number;
  colors?: string[];
}

export const GradientBars = ({
  bars = 20,
  colors = ['#000000', 'transparent'],
}: GradientBarsProps) => {
  const gradientStyle = `linear-gradient(to top, ${colors.join(', ')})`;
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <div className="flex h-full w-full">
        {Array.from({ length: bars }).map((_, index) => {
          const position = index / (bars - 1);
          const center = 0.5;
          const distance = Math.abs(position - center);
          const scale = 0.3 + 0.7 * Math.pow(distance * 2, 1.2);

          return (
            <motion.div
              key={`bg-bar-${index}`}
              className="flex-1 origin-bottom"
              style={{ background: gradientStyle }}
              animate={{
                scaleY: [scale, scale + 0.1, scale],
                opacity: [1, 0.95, 1],
              }}
              transition={{
                duration: 3,
                ease: 'easeInOut',
                repeat: Infinity,
                repeatType: 'mirror',
                delay: index * 0.5,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

function CTA() {
  return (
    <div className="w-full py-20 lg:py-40 relative">
      <GradientBars />
      <div className="container mx-auto relative z-10 px-4">
        <div className="flex flex-col text-center rounded-md p-8 lg:p-14 gap-8 items-center bg-[#11111198] backdrop-blur-sm">
          <div>
            <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">
              <LucideCloudLightning/>  Limited Time Offer
            </Badge>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl md:text-5xl tracking-tighter max-w-3xl font-semibold text-white">
              Stop Creating. Start Posting. Start Selling.
            </h2>
            <p className="text-lg leading-relaxed tracking-tight text-amber-50 max-w-2xl">
              Join hundreds of dropshippers who ditched the camera and started winning with proven viral content. 
              Find your next bestseller in minutes, not hours.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild className="bg-white text-black hover:bg-gray-100 text-lg px-8 py-6 rounded-xl font-semibold shadow-lg">
              <Link href="/signup">
                Get Started Free - No Credit Card
              </Link>
            </Button>
            <Button asChild variant="outline" className="border-white/30 text-white hover:bg-white/10 text-lg px-8 py-6 rounded-xl font-semibold">
              <Link href="/demo">
                Watch Demo
              </Link>
            </Button>
          </div>
          
          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-6 mt-4 text-sm text-white/80">
            <div className="flex items-center gap-2">
              <span className="text-green-400">✓</span>
              <span>7-Day Free Trial</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-400">✓</span>
              <span>Cancel Anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-400">✓</span>
              <span>2M+ Videos Daily</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-400">✓</span>
              <span>Setup in 2 Minutes</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { CTA };