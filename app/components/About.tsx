"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-24 relative border-t border-white/5">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="grid md:grid-cols-2 gap-12 items-center"
                >
                    <div className="space-y-6 md:pr-12">
                        <h2 className="text-sm font-semibold tracking-widest text-primary uppercase">About Us</h2>
                        <h3 className="text-3xl md:text-4xl font-bold">Bridging logic and aesthetics.</h3>
                        <p className="text-white/70 leading-relaxed text-lg">
                            InduzLabs represents a synthesis of rigorous software engineering and premium design. We don't just write code; we architect solutions that scale, perform, and captivate.
                        </p>
                        <p className="text-white/70 leading-relaxed text-lg">
                            With years of experience across modern web stacks (Next.js, React, Node), we specialize in delivering web applications that feel flawless from the first interaction down to the last line of code.
                        </p>
                    </div>

                    <div className="relative">
                        <div className="aspect-square rounded-3xl overflow-hidden glass relative border border-white/10 shadow-2xl">
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-secondary/10" />
                            {/* Decorative interior */}
                            <div className="absolute inset-0 flex items-center justify-center p-8">
                                <div className="w-full h-full rounded-2xl border border-white/10 relative overflow-hidden bg-background">
                                    <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary blur-2xl opacity-20 animate-pulse" />
                                    <div className="absolute inset-0 bg-background/90" />
                                    <div className="relative w-full h-full flex flex-col justify-center gap-4 p-8 text-white/60 font-mono text-sm sm:text-base leading-relaxed">
                                        <div className="relative w-full flex-1 mt-2 overflow-hidden rounded-lg border border-white/10 group">
                                            <img
                                                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80"
                                                alt="Digital vision"
                                                className="object-cover w-full h-full opacity-70 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105 transform"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
