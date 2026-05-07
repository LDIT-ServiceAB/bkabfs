import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Features from "@/components/Features";
import CallToAction from "@/components/CallToAction";

export default function Home() {
  return (
    <main className="bg-[var(--background)] min-h-screen text-[var(--foreground)] selection:bg-[var(--neon-cyan)] selection:text-black">
      {/* Global Navigation Mockup */}
      <nav className="fixed top-0 w-full z-50 glass-panel border-b-0 border-white/5 py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-black tracking-tighter flex items-center gap-2">
            <span className="w-8 h-8 rounded bg-gradient-to-br from-[var(--neon-cyan)] to-[var(--neon-blue)] flex items-center justify-center text-black text-sm">BK</span>
            BKABFS
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-[var(--neon-cyan)] transition-colors">SYSTEMS</a>
            <a href="#services" className="hover:text-[var(--neon-cyan)] transition-colors">SERVICES</a>
            <a href="#" className="hover:text-[var(--neon-cyan)] transition-colors">PROTOCOLS</a>
          </div>
          <button className="px-5 py-2 text-sm font-bold rounded-full border border-[var(--neon-cyan)] text-[var(--neon-cyan)] hover:bg-[var(--neon-cyan)] hover:text-black transition-all">
            LOGIN
          </button>
        </div>
      </nav>

      <Hero />
      <Services />
      <Features />
      <CallToAction />

      {/* Footer Mockup */}
      <footer className="py-8 border-t border-white/5 text-center text-gray-600 text-sm">
        <p>© 2050 BKABFS Automated Facilities. All systems operational.</p>
      </footer>
    </main>
  );
}
