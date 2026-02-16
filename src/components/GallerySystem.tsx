"use client";

import { motion } from "framer-motion";
import { Camera, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import FsLightbox from "fslightbox-react";

const galleryItems = [
    { type: "large", title: "Masadağı Merkez Şube", alt: "Masadağı Veteriner Kliniği Merkez Şubesi Bekleme Salonu ve Karşılama Alanı", image: "/images/foto1.webp" },
    { type: "small", title: "Masadağı Merkez Şube", alt: "Antalya Kepez Veteriner Cerrahi Operasyon Odası", image: "/images/foto2.webp" },
    { type: "small", title: "Masadağı Merkez Şube", alt: "Kedi ve Köpek Muayene Odaları - Steril Ortam", image: "/images/foto3.webp" },
    { type: "tall", title: "Masadağı Merkez Şube", alt: "Gelişmiş Veteriner Laboratuvar ve Röntgen Cihazları", image: "/images/foto4.webp" },
    { type: "small", title: "Çankaya Şubesi", alt: "Masadağı Veteriner Çankaya Şubesi Dış Görünüm", image: "/images/foto5.webp" },
    { type: "large", title: "Çankaya Şubesi", alt: "Çankaya Veteriner Kliniği Geniş İç Mekan ve Pet Shop Bölümü", image: "/images/foto6.webp" },
    { type: "small", title: "Çankaya Şubesi", alt: "Antalya Çankaya Nöbetçi Veteriner Hekim Odası", image: "/images/foto7.webp" },
];

export default function GallerySystem() {
    const [toggler, setToggler] = useState(false);
    const [productIndex, setProductIndex] = useState(0);

    const openLightbox = (index: number) => {
        setProductIndex(index);
        setToggler(!toggler);
    };

    return (
        <section id="gallery" className="py-24 relative overflow-hidden">
            <FsLightbox
                toggler={toggler}
                sources={galleryItems.map(item => item.image)}
                sourceIndex={productIndex}
            />

            {/* Background Decoration */}
            <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16 space-y-4">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block px-3 py-1 rounded-full bg-forest-50 text-forest-700 text-xs font-bold tracking-wider uppercase"
                    >
                        Fotoğraf Galerisi
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-extrabold text-navy-900"
                    >
                        Kliniklerimizden Kareler
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-navy-500 max-w-2xl mx-auto text-lg"
                    >
                        Modern teknolojimiz, hijyenik alanlarımız ve sevimli dostlarımızın anları.
                    </motion.p>
                </div>

                {/* Responsive Layout: Horizontal Scroll (Mobile) / Bento Grid (Desktop) */}
                <div className="flex md:grid md:grid-cols-4 gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-8 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 scrolling-touch scrollbar-hide">
                    {galleryItems.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -5 }}
                            onClick={() => openLightbox(idx)}
                            // Mobile: Fixed width card, Snap align center
                            // Desktop: Bento Grid classes
                            className={`relative shrink-0 w-[85vw] md:w-auto h-[250px] rounded-3xl overflow-hidden group shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100/50 cursor-pointer snap-center
                                ${item.type === 'large' ? 'md:col-span-2 md:row-span-1' : ''}
                                ${item.type === 'tall' ? 'md:col-span-1 md:row-span-2 md:h-auto' : ''}
                                ${item.type === 'small' ? 'md:col-span-1 md:row-span-1' : ''}
                            `}
                        >
                            {/* Background (Color Payload + Image) */}
                            <div className="absolute inset-0 bg-gray-100 transition-transform duration-700 group-hover:scale-105">
                                {/* Abstract Icon/Shape Placeholder (Shown if image fails or loading) */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                                    <Camera className="w-20 h-20" />
                                </div>

                                {/* Real Image */}
                                <Image
                                    src={item.image}
                                    alt={item.alt}
                                    fill
                                    className="object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                                />
                            </div>

                            {/* Overlays */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                            <div className="absolute bottom-6 left-6 text-white p-2">
                                <h3 className="text-lg font-bold leading-tight">{item.title}</h3>
                            </div>

                            {/* Hover Icon */}
                            <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform scale-50 group-hover:scale-100">
                                <Maximize2 className="w-5 h-5 text-white" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
