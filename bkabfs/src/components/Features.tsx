"use client";

import { motion } from "framer-motion";
import { Cpu, Zap, Activity } from "lucide-react";

export default function Features() {
  return (
    <section className="py-24 relative overflow-hidden bg-black/50 backdrop-blur-md border-y border-white/5">
      {/* Background Glow */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-[var(--neon-purple)] rounded-full mix-blend-screen filter blur-[120px] opacity-20 pointer-events-none" />

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Powered by <span className="gradient-text">Next-Gen Tech</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              We leverage advanced algorithms and high-tech equipment to ensure every micro-inch of your space is perfectly sanitized. Our futuristic approach guarantees results that traditional methods simply cannot match.
            </p>

            <div className="space-y-6">
              {[
                { icon: <Cpu className="text-[var(--neon-cyan)] w-6 h-6" />, title: "AI-Optimized Routing", desc: "Smart pathing for maximum efficiency and coverage." },
                { icon: <Zap className="text-[var(--neon-blue)] w-6 h-6" />, title: "UV-C Sterilization", desc: "Eradicates microscopic threats using high-frequency light." },
                { icon: <Activity className="text-[var(--neon-purple)] w-6 h-6" />, title: "Real-time Metrics", desc: "Live quality tracking and hygiene level reporting." }
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-4 glass-panel p-4 rounded-xl">
                  <div className="p-3 bg-white/5 rounded-lg border border-white/10 shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">{feature.title}</h4>
                    <p className="text-gray-400 text-sm">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            {/* Holographic UI Representation */}
            <div className="aspect-square w-full max-w-md mx-auto relative">
              <div className="absolute inset-0 rounded-full border-2 border-[var(--neon-cyan)] opacity-20 animate-[spin_10s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border-2 border-dashed border-[var(--neon-blue)] opacity-40 animate-[spin_15s_linear_infinite_reverse]" />
              <div className="absolute inset-12 rounded-full border border-[var(--neon-purple)] opacity-30 animate-[spin_8s_linear_infinite]" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass-panel p-8 rounded-2xl neon-border-cyan text-center">
                  <span className="text-[var(--neon-cyan)] text-5xl font-black block mb-2">99.9%</span>
                  <span className="text-gray-300 text-sm uppercase tracking-widest font-bold">Purity Level</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
