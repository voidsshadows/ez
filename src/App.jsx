import React from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import Contact from './components/Contact.jsx';
import { Wheat } from 'lucide-react';

function App() {
  return (
    <div className="bg-[#0F172A] min-h-screen text-slate-100 selection:bg-amber-500/30 selection:text-amber-500 font-outfit scroll-smooth">
      <Navbar />

      <main>
        <Hero />
        <ProductGrid />
        <Contact />
      </main>

      <footer className="bg-[#080E1E] py-20 border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
          <div className="flex flex-col items-center gap-6 mb-12">
            <div className="bg-white/5 p-4 rounded-3xl border border-white/10">
              <Wheat className="w-10 h-10 text-amber-500" />
            </div>
            <div className="text-4xl font-black tracking-tighter">
              ez<span className="text-amber-500 uppercase">haybales</span>
            </div>
            <p className="text-slate-500 text-xl font-bold italic">
              "we make selling hay EZ"
            </p>
          </div>

          <div className="h-px w-24 bg-amber-500/20 mx-auto mb-12" />

          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-slate-500 font-bold uppercase tracking-widest text-sm">
            <p>© 2026 EZHAYBALES. FAMILY OWNED & OPERATED.</p>
            <div className="flex gap-10">
              <a href="#" className="hover:text-amber-500 transition-colors">Privacy</a>
              <a href="#" className="hover:text-amber-500 transition-colors">Terms</a>
              <a href="#" className="hover:text-amber-500 transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
