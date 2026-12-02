'use client';
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PromptBox } from "./chatgpt-prompt-input";
import { motion, useMotionValue, useSpring } from 'framer-motion';
import {
  Globe,
  Map,
  Layers,
  ChartBar,
  Cpu,
  CloudUpload,
  PieChart,
  Database,
  FileSpreadsheet
} from 'lucide-react';

// Inline Button Component
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "ghost" | "gradient";
  size?: "default" | "sm" | "lg";
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "default", size = "default", className = "", children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

    const variants = {
      default: "bg-black text-white hover:bg-gray-800",
      secondary: "bg-gray-800 text-white hover:bg-gray-700",
      ghost: "hover:bg-gray-800/50 text-black",
      gradient: "bg-gradient-to-b from-black via-black/95 to-black/60 text-white hover:scale-105 active:scale-95"
    };

    const sizes = {
      default: "h-10 px-4 py-2 text-sm",
      sm: "h-10 px-5 text-sm",
      lg: "h-12 px-8 text-base"
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

// Icons
const ArrowRight = ({ className = "", size = 16 }: { className?: string; size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

// Floating Icon Component
const FloatingIcon = ({
  mouseX,
  mouseY,
  icon: Icon,
  index,
  className,
  id,
  isMobile = false
}: {
  mouseX: React.MutableRefObject<number>;
  mouseY: React.MutableRefObject<number>;
  icon: React.ElementType;
  index: number;
  className: string;
  id: number;
  isMobile?: boolean;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  useEffect(() => {
    // Don't add mouse interaction on mobile for better performance
    if (isMobile) return;

    const handleMouseMove = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const distance = Math.sqrt(
          Math.pow(mouseX.current - (rect.left + rect.width / 2), 2) +
          Math.pow(mouseY.current - (rect.top + rect.height / 2), 2)
        );

        // If the cursor is close enough, repel the icon
        if (distance < 150) {
          const angle = Math.atan2(
            mouseY.current - (rect.top + rect.height / 2),
            mouseX.current - (rect.left + rect.width / 2)
          );
          const force = (1 - distance / 150) * 50;
          x.set(-Math.cos(angle) * force);
          y.set(-Math.sin(angle) * force);
        } else {
          x.set(0);
          y.set(0);
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [x, y, mouseX, mouseY, isMobile]);

  return (
    <motion.div
      ref={ref}
      key={id}
      style={{
        x: springX,
        y: springY,
      }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        delay: index * 0.08,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`absolute ${className}`}
    >
      <motion.div
        className={`flex items-center justify-center p-3 rounded-2xl shadow-lg bg-white/90 backdrop-blur-sm border border-gray-200/20 ${isMobile ? 'w-12 h-12' : 'w-14 h-14 md:w-16 md:h-16'
          }`}
        animate={{
          y: [0, -6, 0, 6, 0],
          x: [0, 4, 0, -4, 0],
          rotate: [0, 3, 0, -3, 0],
        }}
        transition={{
          duration: 5 + Math.random() * 5,
          repeat: Infinity,
          repeatType: 'mirror',
          ease: 'easeInOut',
        }}
      >
        <Icon className={isMobile ? 'w-5 h-5' : 'w-7 h-7 md:w-8 md:h-8 text-gray-700'} />
      </motion.div>
    </motion.div>
  );
};

// Floating Icons Component
const FloatingIcons = () => {
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Desktop: 8 icons
  const desktopIcons = [
    { id: 1, icon: Globe, className: 'top-[20%] left-[10%]' },
    { id: 2, icon: Map, className: 'top-[15%] right-[15%]' },
    { id: 3, icon: Layers, className: 'top-[40%] left-[5%]' },
    { id: 4, icon: ChartBar, className: 'top-[35%] right-[5%]' },
    { id: 5, icon: Cpu, className: 'top-[70%] left-[15%]' },
    { id: 6, icon: CloudUpload, className: 'top-[65%] right-[15%]' },
    { id: 7, icon: PieChart, className: 'top-[85%] left-[25%]' },
    { id: 8, icon: Database, className: 'top-[90%] right-[20%]' },
  ];

  // Mobile: 4 icons (reduced for better performance and less clutter)
  const mobileIcons = [
    { id: 1, icon: Globe, className: 'top-[20%] left-[10%]' },
    { id: 2, icon: ChartBar, className: 'top-[15%] right-[10%]' },
    { id: 3, icon: Cpu, className: 'top-[75%] left-[15%]' },
    { id: 4, icon: CloudUpload, className: 'top-[80%] right-[15%]' },
  ];

  const icons = isMobile ? mobileIcons : desktopIcons;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!isMobile) {
      mouseX.current = event.clientX;
      mouseY.current = event.clientY;
    }
  };

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      onMouseMove={handleMouseMove}
    >
      {icons.map((iconData, index) => (
        <FloatingIcon
          key={iconData.id}
          mouseX={mouseX}
          mouseY={mouseY}
          icon={iconData.icon}
          index={index}
          className={iconData.className}
          id={iconData.id}
          isMobile={isMobile}
        />
      ))}
    </div>
  );
};

// Simple CSS Earth Component - Simplified on mobile
const SimpleEarth = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-10">
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${isMobile ? 'w-[300px] h-[300px]' : 'w-[500px] h-[500px] md:w-[600px] md:h-[600px]'
        }`}>
        <div className="relative w-full h-full animate-spin-slow">
          {/* Earth sphere */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-gray-800 via-gray-600 to-gray-800 shadow-2xl">
            {/* Grid lines */}
            <div className="absolute inset-0 rounded-full border border-gray-500/30"></div>
            <div className="absolute inset-0 rounded-full border border-gray-500/30 rotate-45"></div>
            <div className="absolute inset-0 rounded-full border border-gray-500/30 rotate-90"></div>
            <div className="absolute inset-0 rounded-full border border-gray-500/30 rotate-135"></div>
          </div>

          {/* Orbiting ring - Hide on mobile for better performance */}
          {!isMobile && (
            <div className="absolute -inset-16 rounded-full border border-gray-400/30 animate-spin-reverse-slower">
              {/* Floating dots on ring */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-gray-400 rounded-full"></div>
              <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-gray-400 rounded-full"></div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-gray-400 rounded-full"></div>
              <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-gray-400 rounded-full"></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Hero Component
const Hero = React.memo(() => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-start px-6 py-20 md:py-24 pt-24 bg-white overflow-hidden"
      style={{
        animation: "fadeIn 0.6s ease-out"
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
        
        * {
          font-family: 'Poppins', sans-serif;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        @keyframes spin-reverse-slower {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(-360deg);
          }
        }
        
        .animate-spin-slow {
          animation: spin-slow 40s linear infinite;
        }
        
        .animate-spin-reverse-slower {
          animation: spin-reverse-slower 60s linear infinite;
        }
        
        /* Reduce animations on mobile for better performance */
        @media (prefers-reduced-motion: reduce) {
          .animate-spin-slow,
          .animate-spin-reverse-slower {
            animation: none;
          }
        }
        
        /* Custom styles for medium prompt box */
        .prompt-box-container {
          width: 100%;
          max-width: 900px;
        }
        
        .prompt-box-medium .prompt-input {
          min-height: 100px;
          font-size: 16px;
          padding: 16px 20px;
          border-radius: 14px;
          width: 100%;
        }
        
        .prompt-box-medium .prompt-button {
          height: 50px;
          font-size: 16px;
          padding: 0 28px;
          border-radius: 12px;
          margin-top: 12px;
        }
        
        .prompt-box-medium {
          width: 100%;
          max-width: 900px;
          margin: 0 auto;
        }
        
        @media (max-width: 768px) {
          .prompt-box-medium .prompt-input {
            min-height: 90px;
            font-size: 15px;
            padding: 14px 18px;
            border-radius: 12px;
          }
          
          .prompt-box-medium .prompt-button {
            height: 46px;
            font-size: 15px;
            padding: 0 24px;
          }
          
          .prompt-box-container {
            max-width: 100%;
            padding: 0 16px;
          }
        }
      `}</style>

      {/* Simple Earth Background */}
      <SimpleEarth />

      {/* Floating Icons with mobile responsiveness */}
      {mounted && <FloatingIcons />}

      <aside className="mb-8 flex flex-wrap items-center justify-center gap-3 px-4 py-2 rounded-full border border-gray-300 bg-gray-100 backdrop-blur-sm max-w-full relative z-20">
        <span className="text-xs text-center whitespace-nowrap text-gray-600">
          GIS AI Analysis Platform
        </span>
        <div className="w-px h-3 bg-gray-300" />
        <Link
          href="/#use-cases"
          className="flex items-center gap-1 text-xs font-medium text-emerald-600 hover:text-emerald-700 transition-all active:scale-95 whitespace-nowrap"
        >
          Research & Academic Use Cases
          <ArrowRight size={12} />
        </Link>
      </aside>

      <div className="relative w-full flex justify-center items-center mb-6 z-20">
        <h1
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-center max-w-3xl px-6 leading-tight text-black relative"
        >
          Understand your GIS Data instantly with AI
        </h1>
      </div>

      <div className="relative z-20">
        <p className="text-sm md:text-base text-center max-w-2xl px-6 mb-10 text-gray-600">
          Upload QGIS project or GeoTiff files and get instant analysis, charts, and AI explanations
        </p>
      </div>

      <div className="flex flex-col items-center gap-8 relative z-20 mb-16 w-full">
        <div className="w-full prompt-box-container">
          <div className="prompt-box-medium">
            <PromptBox />
          </div>
        </div>
      </div>

      <div className="w-full max-w-5xl relative pb-20 z-20">
        <div
          className="absolute left-1/2 w-[90%] pointer-events-none"
          style={{
            top: "-23%",
            transform: "translateX(-50%)"
          }}
          aria-hidden="true"
        >
          {/* Optional glow effect */}
        </div>

        <div className="relative">
          {/* Dashboard preview placeholder */}
        </div>
      </div>
    </section>
  );
});

Hero.displayName = "Hero";

// Main Component
export default function HeroSection() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Hero />
    </main>
  );
}