"use client";

import { motion } from "framer-motion";
import { Home, Building2, SprayCan, ShieldCheck } from "lucide-react";

const services = [
  {
    icon: <Home className="w-8 h-8 text-[var(--neon-cyan)]" />,
    title: "Residential Nano-Clean",
    description: "Deep molecular cleaning for homes using safe, state-of-the-art biodegradable solvents.",
  },
  {
    icon: <Building2 className="w-8 h-8 text-[var(--neon-blue)]" />,
    title: "Commercial Sanitization",
    description: "Automated and thorough office cleaning tailored to futuristic corporate environments.",
  },
  {
    icon: <SprayCan className="w-8 h-8 text-[var(--neon-purple)]" />,
    title: "Electrostatic Spraying",
    description: "Advanced surface coating that neutralizes 99.9% of pathogens instantly.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-[var(--neon-cyan)]" />,
    title: "Eco-Tech Protocol",
    description: "Zero-emission cleaning methods that protect both your space and the environment.",
  },
];

export default function Services() {
  return (
    <section className="py-24 relative z-10" id="services">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Elite <span className="gradient-text">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Redefining cleanliness with precision-engineered solutions for the modern era.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className="glass-panel p-8 rounded-2xl relative group overflow-hidden"
            >
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--neon-cyan)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="mb-6 p-4 rounded-xl bg-white/5 inline-block border border-white/10 group-hover:border-[var(--neon-cyan)]/50 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white group-hover:neon-text-cyan transition-all">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
