"use client";

import { motion } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";

export default function Intro() {
    return (
        <section id="home" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.15),transparent_40%)] pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.15),transparent_40%)] pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-sm text-primary mb-6">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                </span>
                                Available for new projects
                            </div>
                            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
                                Crafting Digital <br className="hidden lg:block" />
                                <span className="text-gradient">Masterpieces.</span>
                            </h1>
                            <p className="text-lg md:text-xl text-white/70 mb-8 max-w-2xl leading-relaxed">
                                We build premium, high-performance web applications that drive real business results. Transform your vision into reality with state-of-the-art engineering.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <a
                                    href="#portfolio"
                                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-hover transition-colors shadow-[0_0_20px_rgba(139,92,246,0.4)] gap-2 group"
                                >
                                    View Our Work
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </a>
                                <a
                                    href="#contact"
                                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white rounded-full glass hover:bg-white/5 transition-colors gap-2"
                                >
                                    <Terminal className="w-4 h-4" />
                                    Start a Project
                                </a>
                            </div>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="relative w-full aspect-video rounded-3xl overflow-hidden glass border border-white/10 shadow-[0_0_40px_rgba(139,92,246,0.15)] group"
                    >
                        <iframe
                            className="absolute inset-0 w-full h-full"
                            src="https://www.youtube.com/embed/LXb3EKWsInQ?autoplay=0&controls=1&rel=0"
                            title="YouTube video player"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
