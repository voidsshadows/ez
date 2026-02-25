import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="container mx-auto px-6 py-40 border-t border-white/5">
            <div className="max-w-6xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-20">
                    <div>
                        <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
                            GET IN <span className="text-amber-500">TOUCH</span>
                        </h2>
                        <p className="text-xl text-slate-400 mb-12 font-medium">
                            Need a bigger order or have a question? <br />
                            Give us a ring or drop a message. We answer fast.
                        </p>

                        <div className="space-y-8">
                            {[
                                { icon: Phone, title: 'Call Us Directly', detail: '(555) 429-2253', sub: 'Mon-Sun, 7am - 7pm' },
                                { icon: Mail, title: 'Email address', detail: 'orders@ezhaybales.com', sub: 'Fast responses' },
                                { icon: MapPin, title: 'Main Farm Office', detail: '429 Haybaler Lane', sub: 'Greenville, TX 75401' }
                            ].map((item, idx) => (
                                <div key={idx} className="flex gap-6 group">
                                    <div className="w-16 h-16 rounded-[1.5rem] bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-amber-500/50 group-hover:bg-amber-500/10 transition-all">
                                        <item.icon className="w-7 h-7 text-slate-300 group-hover:text-amber-500 transition-colors" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-black uppercase tracking-widest text-amber-500 mb-1">{item.title}</h4>
                                        <p className="text-2xl font-black text-white">{item.detail}</p>
                                        <p className="text-slate-500 font-bold">{item.sub}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 md:p-12 rounded-[3.5rem] shadow-2xl relative">
                        <form className="space-y-6">
                            <div>
                                <label className="block text-sm font-black uppercase tracking-[0.2em] text-slate-500 mb-3 ml-2">Full Name</label>
                                <input
                                    type="text"
                                    placeholder="Farmer John"
                                    className="w-full bg-white/5 border-2 border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-amber-500 text-white font-bold transition-all placeholder:text-slate-700"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-black uppercase tracking-[0.2em] text-slate-500 mb-3 ml-2">Phone Number</label>
                                <input
                                    type="tel"
                                    placeholder="(555) 000-0000"
                                    className="w-full bg-white/5 border-2 border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-amber-500 text-white font-bold transition-all placeholder:text-slate-700"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-black uppercase tracking-[0.2em] text-slate-500 mb-3 ml-2">How can we help?</label>
                                <textarea
                                    rows="4"
                                    placeholder="I need 50 bales by Tuesday..."
                                    className="w-full bg-white/5 border-2 border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-amber-500 text-white font-bold transition-all placeholder:text-slate-700"
                                ></textarea>
                            </div>
                            <button className="w-full py-6 bg-amber-500 hover:bg-amber-400 text-white text-xl font-black rounded-3xl transition-all shadow-xl shadow-amber-500/20 flex items-center justify-center gap-3 active:scale-95 group">
                                <Send className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                                SEND MESSAGE
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
