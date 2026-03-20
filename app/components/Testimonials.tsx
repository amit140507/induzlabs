"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        quote: "InduzLabs fundamentally transformed our digital presence. The attention to detail and engineering quality is simply unmatched.",
        author: "Sarah Jenkins",
        role: "CEO, TechFlow",
    },
    {
        quote: "Working with this agency was a breeze. They delivered a highly complex dashboard weeks ahead of schedule, with zero bugs.",
        author: "Marcus Doe",
        role: "CTO, DataSync",
    },
    {
        quote: "The design aesthetics and the fluid animations they implemented made our app feel incredibly premium. Highly recommended.",
        author: "Emily Chen",
        role: "Product Manager, Innovate AI",
    }
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-24 relative border-t border-white/5 bg-white/[0.01]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-sm font-semibold tracking-widest text-primary uppercase mb-4">Testimonials</h2>
                        <h3 className="text-3xl md:text-5xl font-bold mb-6">Client Feedback.</h3>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass p-8 rounded-3xl relative flex flex-col h-full"
                        >
                            <Quote className="w-10 h-10 text-primary/20 absolute top-8 right-8" />
                            <p className="text-white/80 text-lg leading-relaxed mb-8 relative z-10 flex-grow pt-4">
                                "{item.quote}"
                            </p>
                            <div className="mt-auto border-t border-white/5 pt-6">
                                <div className="font-semibold text-white">{item.author}</div>
                                <div className="text-sm text-primary">{item.role}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
