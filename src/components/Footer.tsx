"use client";

import { siteConfig } from "@/data/config";
import { Instagram, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-navy-950 text-navy-200 border-t border-navy-800 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-12 mb-12">

                    {/* Brand Column */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-white tracking-tight">MASADAĞI <span className="text-forest-500">VETERİNER</span></h3>
                        <p className="text-navy-400 text-sm leading-relaxed max-w-xs">
                            Antalya'nın iki noktasında, can dostlarınız için güvenilir, modern ve uzman veteriner hekimlik hizmetleri sunuyoruz.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="https://www.instagram.com/masadagiveterinerklinigi/" target="_blank" className="w-10 h-10 rounded-full bg-navy-900 flex items-center justify-center hover:bg-forest-600 hover:text-white transition-all" aria-label="Merkez Instagram">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="https://www.instagram.com/masadagiveterinercankaya/" target="_blank" className="w-10 h-10 rounded-full bg-navy-900 flex items-center justify-center hover:bg-mustard-600 hover:text-white transition-all" aria-label="Çankaya Instagram">
                                <Instagram className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Hızlı Erişim</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="/" className="hover:text-forest-400 transition-colors">Ana Sayfa</Link></li>
                            <li><Link href="#doctors" className="hover:text-forest-400 transition-colors">Hekim Kadromuz</Link></li>
                            <li><Link href="#services" className="hover:text-forest-400 transition-colors">Hizmetlerimiz</Link></li>
                            <li><Link href="#gallery" className="hover:text-forest-400 transition-colors">Galeri</Link></li>
                            <li><Link href="#locations" className="hover:text-forest-400 transition-colors">İletişim</Link></li>
                        </ul>
                    </div>

                    {/* Contact Summary */}
                    <div>
                        <h4 className="text-white font-bold mb-6">İletişim Merkezleri</h4>
                        <div className="space-y-4 text-sm">
                            <div>
                                <strong className="text-forest-400 block mb-1">Masadağı Merkez</strong>
                                <p className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                                    <Phone className="w-4 h-4" /> 0552 430 98 98
                                </p>
                                <a href="https://www.instagram.com/masadagiveterinerklinigi/" target="_blank" className="flex items-center gap-2 hover:text-white transition-colors text-xs text-navy-400">
                                    <Instagram className="w-3 h-3" /> @masadagiveterinerklinigi
                                </a>
                            </div>
                            <div>
                                <strong className="text-mustard-400 block mb-1">Çankaya Şubesi</strong>
                                <p className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer mb-1">
                                    <Phone className="w-4 h-4" /> 0540 007 62 94
                                </p>
                                <a href="https://www.instagram.com/masadagiveterinercankaya/" target="_blank" className="flex items-center gap-2 hover:text-white transition-colors text-xs text-navy-400">
                                    <Instagram className="w-3 h-3" /> @masadagiveterinercankaya
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-navy-900 text-center text-navy-500 text-xs flex flex-col md:flex-row justify-between items-center gap-4">
                    <p>&copy; {new Date().getFullYear()} {siteConfig.name}. Tüm hakları saklıdır.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-white transition-colors">Gizlilik Politikası</Link>
                        <Link href="#" className="hover:text-white transition-colors">Kullanım Şartları</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
