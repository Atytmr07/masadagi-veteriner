"use client";

import { services } from "@/data/config";
import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";

export default function UnifiedServices() {
    return (
        <section id="services" className="py-24 relative overflow-hidden">
            {/* Subtle Background Pattern */}
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#166534_1px,transparent_1px)] [background-size:24px_24px]" />

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <span className="text-forest-600 font-semibold tracking-wider text-sm uppercase">Tedavi & Bakım</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mt-2 mb-4">Hizmetlerimiz</h2>
                    <p className="text-navy-500 text-lg">
                        En son teknoloji ve uzman kadromuzla sunduğumuz veteriner hekimlik hizmetleri.
                    </p>
                </motion.div>

                <div className="flex flex-wrap justify-center gap-8">
                    {services.map((service, index) => {
                        // Dynamically get icon component
                        const IconComponent = (LucideIcons as any)[service.icon] || LucideIcons.Activity;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="p-8 rounded-2xl bg-white border border-gray-100 shadow-lg shadow-gray-200/50 hover:shadow-xl hover:shadow-forest-900/5 hover:-translate-y-1 transition-all group w-full md:w-[calc(33.333%-22px)] flex flex-col items-center text-center"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-forest-50 text-forest-600 flex items-center justify-center mb-6 group-hover:bg-forest-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                                    <IconComponent className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-navy-900 mb-3 group-hover:text-forest-700 transition-colors uppercase tracking-tight">{service.title}</h3>
                                <p className="text-navy-500 leading-relaxed text-sm">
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
