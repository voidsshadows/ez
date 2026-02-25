import React from 'react';
import { motion } from 'framer-motion';
import { Wheat, CheckCircle2, XCircle, ShoppingCart } from 'lucide-react';

const ProductGrid = () => {
    // Binary stock status for a single product
    const inStock = true;

    return (
        <section id="hay" className="container mx-auto px-6 py-32 relative z-10">
            <div className="flex flex-col items-center text-center mb-20">
                <div className="bg-amber-500/10 p-4 rounded-3xl mb-6">
                    <Wheat className="text-amber-500 w-12 h-12" />
                </div>
                <h2 className="text-5xl md:text-7xl font-black tracking-tight mb-4 uppercase">
                    Our <span className="text-amber-500">Hay</span>
                </h2>
                <div className="h-2 w-24 bg-amber-500 rounded-full" />
            </div>

            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-white/5 backdrop-blur-xl border-2 border-white/10 rounded-[3rem] p-8 md:p-12 relative overflow-hidden group hover:border-amber-500/30 transition-all duration-500 shadow-2xl"
                >
                    <div className="absolute top-0 right-0 p-8">
                        {inStock ? (
                            <div className="flex items-center gap-2 bg-green-500/10 text-green-500 px-6 py-3 rounded-2xl border border-green-500/20 font-black text-sm tracking-widest uppercase">
                                <CheckCircle2 className="w-5 h-5" /> In Stock
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 bg-red-500/10 text-red-500 px-6 py-3 rounded-2xl border border-red-500/20 font-black text-sm tracking-widest uppercase">
                                <XCircle className="w-5 h-5" /> Out of Stock
                            </div>
                        )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 items-center text-left">
                        <div>
                            <h3 className="text-4xl md:text-5xl font-black mb-6">Premium <br />Alfalfa Mix</h3>
                            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                                High-protein, clean-harvested Alfalfa mix. Perfect for healthy livestock.
                                We focus on quality over quantity, serving local farmers first.
                            </p>
                            <ul className="space-y-4 mb-10">
                                {[
                                    'Dust-Free & Clean',
                                    'High Protein Content',
                                    'Locally Grown',
                                    'Easy Loading'
                                ].map((trait) => (
                                    <li key={trait} className="flex items-center gap-3 text-lg font-bold text-slate-200">
                                        <div className="w-2 h-2 rounded-full bg-amber-500" />
                                        {trait}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex flex-col justify-center items-center bg-white/5 rounded-[2.5rem] p-10 border border-white/5">
                            <span className="text-slate-400 font-bold uppercase tracking-[0.2em] mb-4">Price Per Bale</span>
                            <div className="text-7xl font-black text-white mb-8">$12.50</div>
                            <button
                                disabled={!inStock}
                                className={`w-full py-6 rounded-3xl text-xl font-black flex items-center justify-center gap-3 transition-all ${inStock
                                        ? 'bg-amber-500 hover:bg-amber-400 text-white shadow-xl shadow-amber-500/20 hover:scale-105 active:scale-95'
                                        : 'bg-white/5 text-slate-500 cursor-not-allowed'
                                    }`}
                            >
                                <ShoppingCart className="w-6 h-6" />
                                {inStock ? 'ORDER BALE' : 'UNAVAILABLE'}
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ProductGrid;
