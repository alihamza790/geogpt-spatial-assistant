"use client";

import { FooterSection } from "@/components/footer-section";
import Navbar from "@/components/NavigationBar";
import { motion } from "framer-motion";
import { FileText, AlertCircle, CheckCircle, Scale } from "lucide-react";
import Link from "next/link";

export default function TermsOfUse() {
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
                <FileText className="w-8 h-8 text-black" />
                <h1 className="text-4xl font-medium tracking-tight">Terms of Use</h1>
              </div>
              <p className="text-xl text-gray-600 mt-4 max-w-2xl mx-auto">
                Simple, transparent terms for our completely free spatial AI platform.
              </p>
            </motion.div>
          </div>

          {/* Important Notice */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-12 rounded-3xl border border-blue-100 bg-blue-50/50 p-8"
          >
            <div className="flex items-start gap-4">
              <AlertCircle className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-medium mb-2 text-blue-900">Important Notice</h3>
                <p className="text-blue-800">
                  This is a completely free service with no database, no user accounts, and no data collection.
                  These terms reflect our commitment to providing accessible spatial AI tools without complexity.
                </p>
              </div>
            </div>
          </motion.div>

          <div className="space-y-12">
            {/* Key Terms Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-3xl border border-gray-100 bg-white p-8 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.05)]"
            >
              <h2 className="text-2xl font-medium mb-8 flex items-center gap-3">
                <Scale className="w-6 h-6" />
                Key Terms & Conditions
              </h2>

              <div className="space-y-8">
                {[
                  {
                    title: "1. Free Service Commitment",
                    content: "Our spatial AI tools are provided completely free of charge, now and forever. We do not and will not charge for access, processing, or features.",
                    icon: CheckCircle
                  },
                  {
                    title: "2. No Warranty Disclaimer",
                    content: "Tools are provided 'as-is' without warranties of any kind. While we strive for accuracy, we don't guarantee perfect results from AI spatial analyses.",
                    icon: AlertCircle
                  },
                  {
                    title: "3. Appropriate Use Only",
                    content: "Use our tools for legitimate spatial analysis purposes only. Do not use for illegal activities, harassment, or creating harmful content.",
                    icon: FileText
                  },
                  {
                    title: "4. Geographic Data Responsibility",
                    content: "You retain all rights and responsibility for geographic data you process. We don't store or claim ownership of any uploaded data.",
                    icon: CheckCircle
                  },
                  {
                    title: "5. Service Availability",
                    content: "We aim for 24/7 availability but don't guarantee uninterrupted service. We may perform maintenance or updates without notice.",
                    icon: AlertCircle
                  },
                  {
                    title: "6. Open Source Components",
                    content: "Our platform uses open-source libraries and AI models. Respect their respective licenses when applicable.",
                    icon: FileText
                  },
                  {
                    title: "7. Limitation of Liability",
                    content: "We are not liable for decisions made based on tool outputs, data loss, or indirect damages from using our platform.",
                    icon: AlertCircle
                  },
                  {
                    title: "8. Right to Modify",
                    content: "We may update these terms and our tools without notice. Continued use constitutes acceptance of updated terms.",
                    icon: CheckCircle
                  }
                ].map((term, index) => (
                  <div key={index} className="pb-6 border-b border-gray-100 last:border-0 last:pb-0">
                    <div className="flex items-start gap-4">
                      <term.icon className="w-6 h-6 mt-1 text-black flex-shrink-0" />
                      <div>
                        <h3 className="text-lg font-medium mb-2">{term.title}</h3>
                        <p className="text-gray-600">{term.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Specific Guidelines */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-8"
            >
              <div className="p-8 rounded-2xl border border-gray-100 bg-white">
                <h3 className="text-2xl font-medium mb-6">Prohibited Activities</h3>
                <ul className="space-y-4 text-gray-600">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-black mt-2 flex-shrink-0" />
                    <span>Attempting to reverse engineer, decompile, or hack our platform</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-black mt-2 flex-shrink-0" />
                    <span>Using automated systems to access our services excessively</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-black mt-2 flex-shrink-0" />
                    <span>Processing sensitive or classified geographic data without authorization</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-black mt-2 flex-shrink-0" />
                    <span>Creating derivative works that infringe on third-party rights</span>
                  </li>
                </ul>
              </div>

              <div className="p-8 rounded-2xl border border-gray-100 bg-white">
                <h3 className="text-2xl font-medium mb-6">User Responsibilities</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    "Verify the accuracy of AI-generated spatial analyses",
                    "Ensure you have rights to process uploaded geographic data",
                    "Use results responsibly and ethically",
                    "Acknowledge platform limitations in critical applications",
                    "Report technical issues for community benefit",
                    "Respect our commitment to privacy and open access"
                  ].map((responsibility, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 rounded-xl bg-gray-50">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{responsibility}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Acceptance Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center p-8 rounded-3xl border border-gray-100 bg-gray-50/50"
            >
              <h3 className="text-2xl font-medium mb-4">Acceptance of Terms</h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                By using our spatial AI tools, you acknowledge that you have read, understood,
                and agree to these terms. Our commitment to being database-free and completely
                free ensures these terms remain simple and user-friendly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-black text-white hover:bg-gray-800 transition-all"
                >
                  Start Using Tools
                </Link>
                <Link
                  href="/privacy"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-gray-300 bg-white hover:bg-gray-50 transition-all"
                >
                  Read Privacy Policy
                </Link>
              </div>
              <p className="text-sm text-gray-500 mt-6">
                Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
      <FooterSection />
    </>
  );
}