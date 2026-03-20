"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
    {
        title: "E-Commerce Reimagined",
        description: "A high-performance headless Shopify storefront built with Next.js, resulting in a 40% increase in conversion rate.",
        tags: ["Next.js", "Tailwind", "Shopify API"],
        color: "from-blue-500/20 to-purple-500/20"
    },
    {
        title: "FinTech Dashboard",
        description: "Real-time analytics dashboard for a crypto trading platform with millisecond latency updates and complex data visualization.",
        tags: ["React", "WebSockets", "D3.js"],
        color: "from-emerald-500/20 to-teal-500/20"
    },
    {
        title: "AI Writing Assistant",
        description: "SaaS application leveraging OpenAI to generate marketing copy, featuring a rich text editor and subscription management.",
        tags: ["Next.js", "OpenAI", "Stripe"],
        color: "from-orange-500/20 to-red-500/20"
    }
];

export default function Portfolio() {
    return (
        <section id="portfolio" className="py-24 relative border-t border-white/5">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-12 mb-16 items-end">
                    <div className="max-w-2xl">
                        <h2 className="text-sm font-semibold tracking-widest text-primary uppercase mb-4">Portfolio</h2>
                        <h3 className="text-3xl md:text-5xl font-bold mb-6">Selected Works.</h3>
                        <p className="text-white/70 text-lg">
                            A showcase of digital products that combine beautiful design with robust engineering.
                        </p>
                    </div>
                    <div className="flex justify-start md:justify-end">
                        <a href="#" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white rounded-full glass hover:bg-white/5 transition-colors">
                            View Complete Archive
                        </a>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="group rounded-3xl overflow-hidden glass hover:border-white/20 transition-all flex flex-col h-full"
                        >
                            <div className={`aspect-video w-full bg-gradient-to-tr ${project.color} relative overflow-hidden flex items-center justify-center`}>
                                <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500" />
                                <div className="w-16 h-16 rounded-full bg-white/5 backdrop-blur-md flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500">
                                    <ExternalLink className="w-6 h-6 text-white/50 group-hover:text-white transition-colors" />
                                </div>
                            </div>
                            <div className="p-8 flex flex-col flex-grow">
                                <h4 className="text-2xl font-bold mb-3">{project.title}</h4>
                                <p className="text-white/60 mb-6 text-sm leading-relaxed flex-grow">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-white/5 rounded-full text-white/70">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex items-center gap-4 border-t border-white/5 pt-6 mt-auto">
                                    <a href="#" className="text-sm font-semibold text-white/80 hover:text-primary transition-colors flex items-center gap-2">
                                        <ExternalLink className="w-4 h-4" /> Live Demo
                                    </a>
                                    <a href="#" className="text-sm font-semibold text-white/80 hover:text-white transition-colors flex items-center gap-2">
                                        <Github className="w-4 h-4" /> Source
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
