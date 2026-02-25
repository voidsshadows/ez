import React from 'react';
import { Wheat, Phone, Menu } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "circOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-10"
    >
      <div className="max-w-7xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl px-6 py-4 flex items-center justify-between shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="bg-amber-500 p-2 rounded-2xl shadow-lg shadow-amber-500/20">
            <Wheat className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">
            ez<span className="text-amber-500 uppercase">haybales</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-12">
          {['Home', 'Hay', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-slate-200 hover:text-amber-500 transition-all font-bold text-lg tracking-wide hover:scale-110"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a 
            href="tel:5554292253" 
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white font-black px-6 py-3 rounded-2xl transition-all hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] active:scale-95"
          >
            <Phone className="w-5 h-5" />
            <span className="hidden sm:inline">CALL US</span>
          </a>
          <button className="md:hidden p-2 text-white">
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
