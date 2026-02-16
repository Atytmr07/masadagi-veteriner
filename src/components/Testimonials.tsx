"use client";

import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const reviews = [
    {
        author: "Abdullah Yasin SEKMEN",
        rating: 5,
        date: "1 ay önce",
        text: "Kedim Masal için gittiğimde tanıştığım için pek memnun kaldığım kısırlaştırma işlemi için gittim süreci detaylarıyla anlatıldı gönül rahatlığıyla emanet ettiğim kızımı sapasağlam mutlu şekilde geri aldım bundan sonra köpeğimin ve kedimin rutin muayeneleri tedavi ve aşıları için yegane geleceğim tek klinik burası Taha ve Berat Beye sonsuz minnettarım",
        branch: "Masadağı Merkez"
    },
    {
        author: "Berkay Gürel",
        rating: 5,
        date: "4 ay önce",
        text: "Değerli berat bey ve taha bey ilgi ve alakanız için çok teşekkür ederim. İkramları bol fiyatları makul ve çok iyi niyetliydiler. Çocuğumuzun uzun zamandır yaşadığımız sorunu tek seferde bulup çözmeleri de ayrı mutlu kıldı. Önermiyorum şiddetle tavsiye ediyorum :)",
        branch: "Çankaya Şubesi"
    },
    {
        author: "Burak Ucar",
        rating: 5,
        date: "8 ay önce",
        text: "Tüy toplayıcı almaya girdim. Hediye etti. Ödemek için defalarca kez söyledim ve almadı inanılır gibi değil. İlk defa ; müşterisinin her zerresinden nemalanmaya çalışmayan bir işletme gördüm. Helal olsun",
        branch: "Masadağı Merkez"
    }
];

export default function Testimonials() {
    return (
        <section className="py-20 overflow-hidden">
            <div className="container mx-auto px-4">

                {/* Header Section */}
                <div className="text-center mb-16 space-y-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-100 shadow-sm"
                    >
                        <div className="flex -space-x-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} className="w-4 h-4 text-mustard-500 fill-mustard-500" />
                            ))}
                        </div>
                        <span className="text-sm font-bold text-navy-800">4.9/5 Müşteri Memnuniyeti</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-4xl font-bold text-navy-900"
                    >
                        Mutlu Patiler, Mutlu Aileler
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-navy-600 max-w-2xl mx-auto"
                    >
                        Google haritalarda yüzlerce olumlu yorum ile Antalya'nın en güvenilen veteriner klinikleri arasındayız.
                    </motion.p>
                </div>

                {/* Reviews Grid */}
                <div className="grid md:grid-cols-3 gap-8">
                    {reviews.map((review, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-forest-100 transition-all relative group"
                        >
                            {/* Google G Icon Decoration */}
                            <div className="absolute top-6 right-6 opacity-10 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all">
                                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                </svg>
                            </div>

                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 text-mustard-400 fill-mustard-400" />
                                ))}
                            </div>

                            <Quote className="w-8 h-8 text-forest-100 mb-4" />

                            <p className="text-navy-700 mb-6 leading-relaxed italic">
                                "{review.text}"
                            </p>

                            <div className="border-t border-gray-50 pt-4 flex items-center justify-between">
                                <div>
                                    <h4 className="font-bold text-navy-900 text-sm">{review.author}</h4>
                                    <p className="text-xs text-navy-400">{review.date}</p>
                                </div>
                                <span className="text-[10px] uppercase font-bold tracking-wider text-forest-600 bg-forest-50 px-2 py-1 rounded-md">
                                    {review.branch.includes("Merkez") ? "Merkez" : "Çankaya"}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Call to Action - Google Maps Link */}
                <div className="text-center mt-12">
                    <a
                        href="https://www.google.com/maps/place/Masada%C4%9F%C4%B1+Veteriner+Klini%C4%9Fi/@36.936666,30.695333,17z"
                        target="_blank"
                        className="inline-flex items-center gap-2 text-forest-600 font-semibold hover:text-forest-700 hover:underline transition-all"
                    >
                        Tüm Yorumları Google'da Gör
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}
