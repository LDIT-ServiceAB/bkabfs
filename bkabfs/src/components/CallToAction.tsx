"use client";

import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

export default function CallToAction() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel neon-border-cyan rounded-3xl p-10 md:p-16 text-center max-w-4xl mx-auto relative overflow-hidden group"
        >
          {/* Animated Background Gradient inside CTA */}
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--neon-cyan)]/10 via-[var(--neon-blue)]/10 to-[var(--neon-purple)]/10 opacity-50 group-hover:opacity-100 transition-opacity duration-700" />

          <div className="relative z-10">
            <div className="inline-flex items-center justify-center p-4 rounded-full bg-black/50 border border-white/10 mb-8">
              <Terminal className="w-8 h-8 text-[var(--neon-cyan)]" />
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Initialize Your Clean Protocol
            </h2>

            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              Ready to upgrade your environment? Connect with our systems to deploy a rapid-response cleaning unit today.
            </p>

            <button className="px-10 py-5 rounded-full bg-white text-black font-black text-lg hover:bg-[var(--neon-cyan)] hover:text-black hover:shadow-[0_0_30px_rgba(0,243,255,0.8)] transition-all duration-300">
              [ EXECUTE BOOKING ]
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
