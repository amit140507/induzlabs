"use client";

import { motion } from "framer-motion";
import { Code2, MonitorSmartphone, Rocket, Database } from "lucide-react";

const services = [
    {
        title: "Frontend Engineering",
        description: "Creating fluid, responsive, and animated user interfaces using React and Next.js.",
        icon: MonitorSmartphone,
    },
    {
        title: "Backend Architecture",
        description: "Building robust, scalable, and secure APIs using Node.js, databases, and cloud services.",
        icon: Database,
    },
    {
        title: "UI/UX Design",
        description: "Designing digital experiences that are intuitive, engaging, and highly converting.",
        icon: Code2,
    },
    {
        title: "Performance Optimization",
        description: "Auditing and optimizing existing web apps for maximum speed and SEO scoring.",
        icon: Rocket,
    },
];

export default function Services() {
    return (
        <section id="services" className="py-24 relative border-t border-white/5 bg-white/[0.01]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-sm font-semibold tracking-widest text-primary uppercase mb-4">Services</h2>
                        <h3 className="text-3xl md:text-5xl font-bold mb-6">Expertise delivered.</h3>
                        <p className="text-white/70 text-lg">
                            A comprehensive suite of web development services tailored to build the next generation of digital products.
                        </p>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                                className="glass p-8 rounded-2xl group transition-all"
                            >
                                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                    <Icon className="w-6 h-6" />
                                </div>
                                <h4 className="text-xl font-semibold mb-3">{service.title}</h4>
                                <p className="text-white/60 leading-relaxed text-sm">
                                    {service.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
