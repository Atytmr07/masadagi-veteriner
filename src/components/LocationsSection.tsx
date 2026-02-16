"use client";

import { branches } from "@/data/config";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "framer-motion";

export default function LocationsSection() {
    return (
        <section id="locations" className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <span className="text-forest-600 font-semibold tracking-wider text-sm uppercase">İletişim & Ulaşım</span>
                    <h2 className="text-4xl font-bold text-navy-900 mt-3 mb-6">Size En Yakın Kliniğimiz</h2>
                    <p className="text-navy-500 text-lg">
                        Randevu almak veya acil durumlar için bize aşağıdaki iletişim kanallarından ulaşabilirsiniz.
                    </p>
                </div>

                <div className="space-y-24">
                    {/* Branch 1: Merkez (Map Left, Info Right) */}
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Map Container */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="h-[400px] bg-gray-100 rounded-3xl overflow-hidden shadow-2xl border-4 border-white relative group"
                        >
                            <iframe
                                src="https://maps.google.com/maps?q=36.954304,30.6809312&hl=tr&z=17&output=embed"
                                className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500"
                                loading="lazy"
                            />
                            <a
                                href={branches[0].googleMapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="absolute bottom-6 left-6 bg-white px-4 py-2 rounded-lg shadow-lg text-sm font-bold text-navy-900 flex items-center gap-2 hover:text-forest-600 transition-colors z-10"
                            >
                                <Navigation className="w-4 h-4 text-forest-600" />
                                Yol Tarifi Al
                            </a>
                        </motion.div>

                        {/* Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-8 lg:pl-8"
                        >
                            <div className="inline-block p-3 rounded-xl bg-forest-100 text-forest-700">
                                <MapPin className="w-8 h-8" />
                            </div>
                            <div>
                                <h3 className="text-3xl font-bold text-navy-900 mb-2">{branches[0].name}</h3>
                                <p className="text-forest-600 font-medium">Kepez Bölgesi</p>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-forest-100">
                                    <MapPin className="w-5 h-5 text-forest-500 mt-1 shrink-0" />
                                    <p className="text-navy-600">{branches[0].location}</p>
                                </div>
                                <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-forest-100">
                                    <Phone className="w-5 h-5 text-forest-500 shrink-0" />
                                    <a href={`tel:${branches[0].phone.replace(/\s/g, '')}`} className="text-navy-900 font-bold text-lg hover:text-forest-600 transition-colors">
                                        {branches[0].phone}
                                    </a>
                                </div>
                                <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-forest-100">
                                    <Clock className="w-5 h-5 text-forest-500 shrink-0" />
                                    <p className="text-navy-600">{branches[0].hours}</p>
                                </div>
                            </div>

                            <a href={`tel:${branches[0].phone.replace(/\s/g, '')}`} className="block w-full">
                                <Button className="w-full h-12 bg-forest-600 hover:bg-forest-700 text-white font-bold rounded-xl shadow-lg shadow-forest-200">
                                    Masadağı Şubesini Ara
                                </Button>
                            </a>
                        </motion.div>
                    </div>

                    {/* Branch 2: Çankaya (Info Left, Map Right) */}
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Content (Order 2 on Mobile) */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-8 lg:pr-8 order-2 lg:order-1"
                        >
                            <div className="inline-block p-3 rounded-xl bg-mustard-100 text-mustard-700">
                                <MapPin className="w-8 h-8" />
                            </div>
                            <div>
                                <h3 className="text-3xl font-bold text-navy-900 mb-2">{branches[1].name}</h3>
                                <p className="text-mustard-600 font-medium">Çankaya Bölgesi</p>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-mustard-100">
                                    <MapPin className="w-5 h-5 text-mustard-500 mt-1 shrink-0" />
                                    <p className="text-navy-600">{branches[1].location}</p>
                                </div>
                                <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-mustard-100">
                                    <Phone className="w-5 h-5 text-mustard-500 shrink-0" />
                                    <a href={`tel:${branches[1].phone.replace(/\s/g, '')}`} className="text-navy-900 font-bold text-lg hover:text-mustard-600 transition-colors">
                                        {branches[1].phone}
                                    </a>
                                </div>
                                <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-mustard-100">
                                    <Clock className="w-5 h-5 text-mustard-500 shrink-0" />
                                    <p className="text-navy-600">{branches[1].hours}</p>
                                </div>
                            </div>

                            <a href={`tel:${branches[1].phone.replace(/\s/g, '')}`} className="block w-full">
                                <Button className="w-full h-12 bg-mustard-600 hover:bg-mustard-700 text-white font-bold rounded-xl shadow-lg shadow-mustard-200">
                                    Çankaya Şubesini Ara
                                </Button>
                            </a>
                        </motion.div>

                        {/* Map Container (Order 1 on Mobile) */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="h-[400px] bg-gray-100 rounded-3xl overflow-hidden shadow-2xl border-4 border-white relative group order-1 lg:order-2"
                        >
                            <iframe
                                src="https://maps.google.com/maps?q=36.9356898,30.6804936&hl=tr&z=17&output=embed"
                                className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500"
                                loading="lazy"
                            />
                            <a
                                href={branches[1].googleMapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="absolute bottom-6 right-6 bg-white px-4 py-2 rounded-lg shadow-lg text-sm font-bold text-navy-900 flex items-center gap-2 hover:text-mustard-600 transition-colors z-10"
                            >
                                <Navigation className="w-4 h-4 text-mustard-600" />
                                Yol Tarifi Al
                            </a>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}
