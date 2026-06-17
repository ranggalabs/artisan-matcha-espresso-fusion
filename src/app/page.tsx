import CoffeeSequence from "@/components/CoffeeSequence";
import { Coffee, Globe, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Artisan Matcha Espresso Fusion | A Premium Sensory Experience",
  description: "Experience the harmonious blend of premium stone-ground Uji matcha and bold specialty espresso, suspended in perfect crystalline precision. Scroll to explore.",
};

export default function Home() {
  return (
    <div className="relative w-full bg-[#050505] text-white">
      {/* Premium Sticky Header */}
      <header className="fixed top-0 left-0 w-full z-45 px-6 py-6 md:px-12 flex justify-between items-center bg-gradient-to-b from-[#050505]/70 to-transparent backdrop-blur-[1px]">
        <div className="flex items-center gap-3">
          <Coffee className="w-5 h-5 text-lime-400" />
          <span className="text-[10px] md:text-xs font-semibold tracking-[0.35em] text-white/90 uppercase">
            Artisan Fusion
          </span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-[10px] tracking-[0.3em] text-white/50 uppercase">
          <a href="#" className="hover:text-lime-400 transition-colors duration-300">Origin</a>
          <a href="#" className="hover:text-lime-400 transition-colors duration-300">Process</a>
          <a href="#" className="hover:text-lime-400 transition-colors duration-300">Blends</a>
        </nav>

        <div>
          <button className="px-6 py-2 border border-white/10 hover:border-lime-400 text-[10px] tracking-[0.2em] uppercase rounded-full hover:bg-white hover:text-black transition-all duration-300 cursor-pointer">
            Find Barista
          </button>
        </div>
      </header>

      {/* Main Scrollytelling Sequence */}
      <main>
        <h1 className="sr-only">Artisan Matcha Espresso Fusion - A Premium Sensory Experience</h1>
        <CoffeeSequence />
      </main>

      {/* Premium Footer */}
      <footer className="relative w-full bg-[#020202] border-t border-white/5 py-16 px-6 md:px-12 z-30">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Coffee className="w-5 h-5 text-lime-400" />
                <span className="text-xs font-semibold tracking-[0.35em] text-white/90 uppercase">
                  Artisan Fusion
                </span>
              </div>
              <p className="text-xs font-light text-white/40 leading-relaxed max-w-sm">
                Redefining the boundaries of morning rituals. A meticulous union of ceremonial Japanese Uji matcha and single-origin specialty espresso.
              </p>
            </div>
            <p className="text-[10px] tracking-widest text-white/30 mt-8 md:mt-0">
              © {new Date().getFullYear()} ARTISAN FUSION CO. ALL RIGHTS RESERVED.
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="text-[10px] font-semibold tracking-[0.3em] text-white/80 uppercase mb-4">
              Explore
            </h4>
            <ul className="space-y-2 text-xs font-light text-white/40">
              <li><a href="#" className="hover:text-lime-400 transition-colors">Uji Matcha Source</a></li>
              <li><a href="#" className="hover:text-lime-400 transition-colors">Espresso Roastery</a></li>
              <li><a href="#" className="hover:text-lime-400 transition-colors">Our Cafes</a></li>
              <li><a href="#" className="hover:text-lime-400 transition-colors">Private Events</a></li>
            </ul>
          </div>

          {/* Newsletter / Contact Column */}
          <div>
            <h4 className="text-[10px] font-semibold tracking-[0.3em] text-white/80 uppercase mb-4">
              Stay Infused
            </h4>
            <p className="text-xs font-light text-white/40 mb-4 leading-relaxed">
              Subscribe to receive exclusive blend releases and barista secrets.
            </p>
            <div className="flex border-b border-white/10 py-1">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="bg-transparent border-none outline-none text-xs font-light tracking-widest w-full text-white placeholder-white/20 focus:ring-0"
              />
              <button className="text-white/40 hover:text-lime-400 transition-colors px-1 cursor-pointer">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="flex gap-4 mt-6 text-white/30 items-center">
              <a href="#" aria-label="Instagram" className="hover:text-lime-400 transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                </svg>
              </a>
              <a href="#" aria-label="Twitter" className="hover:text-lime-400 transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" aria-label="Website" className="hover:text-lime-400 transition-colors">
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
