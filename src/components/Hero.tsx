"use client";

import { motion } from "framer-motion";
import { Phone, ArrowRight, MessageCircle, MapPin, ShieldCheck, HeartPulse, Star } from "lucide-react";
import { Button } from "./ui/button";
import { branches } from "@/data/config";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative w-full min-h-[95vh] flex items-center pt-32 pb-24 overflow-hidden">

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Left Content: Typography & CTAs */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="space-y-8"
                    >
                        {/* Trust Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-forest-100 shadow-sm text-forest-700 text-xs font-bold tracking-wider uppercase"
                        >
                            <ShieldCheck className="w-4 h-4 text-forest-500" />
                            <span>Güvenilir Veteriner Hekimler</span>
                        </motion.div>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-navy-900 leading-[1.1] tracking-tight">
                            Minik Dostlarınızın <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-forest-600 via-forest-500 to-mustard-500">
                                Sağlığı Bize Emanet
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-navy-600 max-w-lg leading-relaxed font-medium">
                            Masadağı ve Çankaya şubelerimizle, modern tıbbi donanım ve sevgi dolu uzman kadromuz yanınızda.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <a href="https://wa.me/905524309898" target="_blank" rel="noopener noreferrer">
                                <Button
                                    size="lg"
                                    className="h-14 px-8 bg-forest-600 hover:bg-forest-700 text-white rounded-xl shadow-lg shadow-forest-200 hover:shadow-xl hover:-translate-y-0.5 transition-all text-base w-full sm:w-auto"
                                >
                                    <MessageCircle className="w-5 h-5 mr-2" />
                                    WhatsApp'tan Yaz
                                </Button>
                            </a>

                            <Button
                                variant="outline"
                                size="lg"
                                className="h-14 px-8 border-2 border-navy-100/50 bg-white/80 hover:bg-white text-navy-700 rounded-xl hover:border-navy-200 transition-all text-base backdrop-blur-sm"
                                onClick={() => document.getElementById('locations')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                <MapPin className="w-5 h-5 mr-2 text-mustard-500" />
                                Klinikleri Gör
                            </Button>
                        </div>

                        {/* Stats / Trust Signals */}
                        <div className="pt-8 flex items-center gap-8 border-t border-forest-100/50">
                            <div>
                                <p className="text-3xl font-bold text-navy-900">2+</p>
                                <p className="text-sm text-navy-500 font-medium">Büyük Şube</p>
                            </div>
                            <div className="w-px h-10 bg-forest-100" />
                            <div>
                                <p className="text-3xl font-bold text-navy-900">5k+</p>
                                <p className="text-sm text-navy-500 font-medium">Mutlu Pati</p>
                            </div>
                            <div className="w-px h-10 bg-forest-100" />
                            <div>
                                <p className="text-3xl font-bold text-navy-900">7/24</p>
                                <p className="text-sm text-navy-500 font-medium">Acil Destek</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Visual: Floating Composition */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, type: "spring" }}
                        className="relative hidden lg:block h-[600px] w-full"
                    >
                        {/* Background Decoration Circle */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-forest-100 rounded-full opacity-60" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-mustard-50/50 rounded-full blur-3xl -z-10" />

                        {/* Card 1: Main Large Image */}
                        <motion.div
                            animate={{ y: [-10, 10, -10] }}
                            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                            className="absolute top-10 right-10 w-72 h-96 bg-gray-100 rounded-3xl overflow-hidden shadow-2xl shadow-forest-900/10 border-4 border-white rotate-3 z-20"
                        >
                            <Image
                                src="/images/hero1.jpg"
                                alt="Masadağı Veteriner Kliniği Merkez Şubesi - Modern Cerrahi ve Muayene Odası"
                                fill
                                className="object-cover"
                                priority
                            />
                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-forest-900/40 to-transparent" />
                            <div className="absolute bottom-6 left-6 text-white">
                                <p className="font-bold text-lg">Profesyonel</p>
                                <p className="text-xs opacity-90">Tedavi & Bakım</p>
                            </div>
                        </motion.div>

                        {/* Card 2: Secondary Image (Offset) */}
                        <motion.div
                            animate={{ y: [10, -10, 10] }}
                            transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 }}
                            className="absolute bottom-20 left-10 w-64 h-72 bg-gray-100 rounded-[2rem] overflow-hidden shadow-xl shadow-navy-900/5 border-4 border-white -rotate-6 z-10"
                        >
                            <Image
                                src="/images/hero2.jpg"
                                alt="Masadağı Veteriner Kliniği Çankaya Şubesi - Kedi ve Köpek Muayene Alanı"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/30 to-transparent" />
                        </motion.div>

                        {/* Floating "Card" Element */}
                        <motion.div
                            animate={{ x: [0, 10, 0], y: [0, -5, 0] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                            className="absolute bottom-32 right-0 bg-white p-4 rounded-2xl shadow-lg border border-gray-100 z-30 max-w-[180px]"
                        >
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
                                    <Star className="w-4 h-4 fill-current" />
                                </div>
                                <span className="font-bold text-navy-900 text-sm">Yüksek Memnuniyet</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-navy-600 font-medium mt-1 mb-2">
                                <span className="text-forest-600 font-bold">%100</span>
                                <span>Mutlu Pati</span>
                            </div>
                            <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                                <div className="bg-forest-500 w-[100%] h-full rounded-full" />
                            </div>
                        </motion.div>

                    </motion.div>
                </div>
            </div>
        </section>
    );
}
