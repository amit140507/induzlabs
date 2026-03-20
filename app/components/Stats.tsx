"use client";

import { motion } from "framer-motion";

const stats = [
    { label: "Projects Completed", value: "50+" },
    { label: "Happy Clients", value: "30+" },
    { label: "Years Experience", value: "5+" },
    { label: "Lines of Code", value: "1M+" },
];

export default function Stats() {
    return (
        <section className="py-20 relative bg-primary/5 border-y border-white/5">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-white/10">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="text-center px-4"
                        >
                            <div className="text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-tight">
                                {stat.value}
                            </div>
                            <div className="text-sm font-medium text-white/50 uppercase tracking-widest">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
