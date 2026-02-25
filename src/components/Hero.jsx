import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Wheat, ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(245,158,11,0.15)_0%,transparent_60%)]" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 mb-8"
                >
                    <Wheat className="w-5 h-5 text-amber-500" />
                    <span className="text-sm font-black tracking-widest uppercase text-amber-500">Fresh Harvest 2026</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-6xl md:text-9xl font-black mb-8 tracking-tighter leading-none"
                >
                    WE MAKE <br />
                    SELLING HAY <span className="text-amber-500 underline decoration-8 underline-offset-8">EZ</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="max-w-2xl mx-auto text-xl md:text-2xl text-slate-300 mb-12 font-medium"
                >
                    Simple, honest service for serious farmers. <br className="hidden md:block" />
                    Just high-quality hay, ready when you are.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <a href="#hay" className="group px-10 py-5 bg-amber-500 hover:bg-amber-400 text-white text-xl font-black rounded-3xl transition-all hover:scale-105 shadow-xl shadow-amber-500/20 flex items-center gap-3">
                        Check Stock <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </a>
                </motion.div>
            </div>

            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30"
            >
                <ChevronDown className="w-10 h-10" />
            </motion.div>
        </section>
    );
};

export default Hero;
