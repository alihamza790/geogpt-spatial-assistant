"use client";

import { FooterSection } from "@/components/footer-section";
import Navbar from "@/components/NavigationBar";
import { motion } from "framer-motion";
import { ShieldCheck, Globe2, EyeOff, Lock } from "lucide-react";
import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-white py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          {/* Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-3 mb-6">
                <ShieldCheck className="w-8 h-8 text-black" />
                <h1 className="text-4xl font-medium tracking-tight">Privacy Policy</h1>
              </div>
              <p className="text-xl text-gray-600 mt-4 max-w-2xl mx-auto">
                No data collection. No tracking. No database. Just free spatial AI tools.
              </p>
            </motion.div>
          </div>

          <div className="space-y-12">
            {/* Core Principles Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-3xl border border-gray-100 bg-white p-8 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.05)]"
            >
              <h2 className="text-2xl font-medium mb-6 flex items-center gap-3">
                <Lock className="w-6 h-6" />
                Our Core Privacy Principles
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    icon: EyeOff,
                    title: "No Data Collection",
                    description: "We don't collect, store, or process any personal information. Your spatial analyses stay entirely on your device."
                  },
                  {
                    icon: Lock,
                    title: "Zero Database",
                    description: "We operate without any database infrastructure. Nothing is stored, logged, or transmitted to servers."
                  },
                  {
                    icon: Globe2,
                    title: "Local Processing",
                    description: "All AI computations happen locally in your browser. No data leaves your computer."
                  },
                  {
                    icon: ShieldCheck,
                    title: "Transparent Operations",
                    description: "Open-source principles with full transparency about how our tools work."
                  }
                ].map((item, index) => (
                  <div key={index} className="p-6 rounded-2xl border border-gray-100 bg-gray-50/50">
                    <item.icon className="w-8 h-8 mb-4 text-black" />
                    <h3 className="font-medium text-lg mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Detailed Policy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              {[
                {
                  title: "1. No Personal Information Collection",
                  content: "We do not collect, store, or have access to any personal information. You can use our spatial AI tools completely anonymously. No registration, no email collection, no tracking of any kind."
                },
                {
                  title: "2. No Usage Analytics or Tracking",
                  content: "We do not use cookies, tracking pixels, or any analytics services. Your browsing activity remains private. We cannot see how you use our tools, what files you process, or when you access the platform."
                },
                {
                  title: "3. Local Browser Processing Only",
                  content: "All geographic data processing occurs directly in your web browser. Files you upload for spatial analysis are never transmitted to any server. They remain on your device throughout the entire analysis process and are automatically cleared when you close the browser tab."
                },
                {
                  title: "4. No Third-Party Sharing",
                  content: "Since we don't collect any data, there is absolutely nothing to share with third parties. We have no advertising partners, no data brokers, and no analytics platforms."
                },
                {
                  title: "5. Complete Anonymity Guaranteed",
                  content: "You don't need to create an account, provide an email, or reveal any identity to use our tools. Every session is completely isolated and anonymous."
                },
                {
                  title: "6. Open Source Commitment",
                  content: "Our codebase is open for inspection. You can verify our privacy claims by examining the source code. We believe in transparency and welcome community audits of our privacy practices."
                },
                {
                  title: "7. No Data Retention",
                  content: "We have zero data retention because we have zero data collection. There are no logs, no backups, and no archives of user activity because no such data exists."
                }
              ].map((section, index) => (
                <div key={index} className="p-6 rounded-2xl border border-gray-100 bg-white">
                  <h3 className="text-xl font-medium mb-3">{section.title}</h3>
                  <p className="text-gray-600">{section.content}</p>
                </div>
              ))}
            </motion.div>

            {/* Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center p-8 rounded-3xl border border-gray-100 bg-gray-50/50"
            >
              <h3 className="text-2xl font-medium mb-4">Questions About Privacy?</h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Since we collect no data, our privacy policy is simple. But if you have questions about how our tools work or want to verify our claims, we're happy to help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-black text-white hover:bg-gray-800 transition-all"
                >
                  Return to Home
                </Link>
                <Link
                  href="/terms"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-gray-300 bg-white hover:bg-gray-50 transition-all"
                >
                  Read Terms of Use
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <FooterSection />
    </>
  );
}