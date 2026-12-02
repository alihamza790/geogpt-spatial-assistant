"use client"

import * as React from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Globe2,
  Mail,
  Github,
  Twitter,
  Linkedin,
  Send,
  Map as MapIcon,
  Cpu,
  Shield
} from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function FooterSection() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative border-t bg-white text-black overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none z-0 opacity-20">
        <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-gray-100 blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid gap-12 lg:grid-cols-4 md:grid-cols-2">

          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="relative w-10 h-10 overflow-hidden rounded-lg border border-gray-100 shadow-sm">
                <Image
                  src="/logo.png"
                  alt="GeoGPT Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-xl font-medium tracking-tight">GeoGPT</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              Empowering researchers and developers with AI-driven spatial intelligence.
              Analyze complex GIS data with natural language.
            </p>
            <div className="flex gap-4">
              <TooltipProvider>
                {[
                  { icon: Github, label: "GitHub", href: "#" },
                  { icon: Twitter, label: "Twitter", href: "#" },
                  { icon: Linkedin, label: "LinkedIn", href: "#" }
                ].map((social) => (
                  <Tooltip key={social.label}>
                    <TooltipTrigger asChild>
                      <Button variant="outline" size="icon" className="rounded-full hover:bg-black hover:text-white transition-all duration-300">
                        <social.icon className="h-4 w-4" />
                        <span className="sr-only">{social.label}</span>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Follow us on {social.label}</p>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </TooltipProvider>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-widest text-gray-400">Capabilities</h3>
            <nav className="flex flex-col gap-4 text-sm">
              <a href="#" className="text-gray-600 hover:text-black transition-colors flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5" /> Raster Analysis
              </a>
              <a href="#" className="text-gray-600 hover:text-black transition-colors flex items-center gap-2">
                <MapIcon className="w-3.5 h-3.5" /> Vector Processing
              </a>
              <a href="#" className="text-gray-600 hover:text-black transition-colors flex items-center gap-2">
                <Shield className="w-3.5 h-3.5" /> Privacy-First AI
              </a>
              <a href="#" className="text-gray-600 hover:text-black transition-colors">QGIS Integration</a>
            </nav>
          </div>

          {/* Project Links */}
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-widest text-gray-400">Links</h3>
            <nav className="flex flex-col gap-4 text-sm">
              <a href="/docs" className="text-gray-600 hover:text-black transition-colors">Documentation</a>
              <a href="/#use-cases" className="text-gray-600 hover:text-black transition-colors">Use Cases</a>
              <a href="/#students" className="text-gray-600 hover:text-black transition-colors">For Students</a>
              <a href="/#methodology" className="text-gray-600 hover:text-black transition-colors">Methodology</a>

            </nav>
          </div>

          {/* Newsletter */}
          <div className="relative">
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-widest text-gray-400">Stay Updated</h3>
            <p className="mb-6 text-sm text-gray-500">
              Get the latest updates on GeoGPT and GIS AI trends.
            </p>
            <form className="relative group">
              <Input
                type="email"
                placeholder="Email address"
                className="pr-12 bg-gray-50 border-gray-200 focus:border-black transition-all duration-300"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1 top-1 h-8 w-8 rounded-md bg-black text-white hover:scale-105 transition-transform"
              >
                <Send className="h-4 w-4" />
                <span className="sr-only">Subscribe</span>
              </Button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-sm text-gray-400">
            © {currentYear} GeoGPT.
          </div>
          <nav className="flex gap-8 text-sm">
            <a href="/privacy" className="text-gray-500 hover:text-black transition-colors">Privacy Policy</a>
            <a href="/terms" className="text-gray-500 hover:text-black transition-colors">Terms of Service</a>

          </nav>
        </div>
      </div>
    </footer>
  )
}