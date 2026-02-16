"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "./ui/button";
import { siteConfig } from "@/data/config";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Ana Sayfa", href: "/" },
        { name: "Hekimlerimiz", href: "#doctors" },
        { name: "Hizmetler", href: "#services" },
        { name: "Galeri", href: "#gallery" },
        { name: "İletişim", href: "#locations" },
    ];

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-white/95 backdrop-blur-md shadow-md py-4"
                    : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* Logo Area */}
                {/* Logo Area */}
                <Link href="/" className="flex items-center gap-2 group hover:opacity-90 transition-opacity">
                    {/* SVG Logo Representation based on user image */}
                    <div className="flex items-center gap-3">
                        {/* Icon Mark */}
                        <div className="relative w-12 h-10 md:w-14 md:h-12 shrink-0">
                            <svg viewBox="0 0 115 73" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                                {/* Orange Triangle (Left Ear) */}
                                <path d="M26.22 3.86L3.13 46.5H49.31L26.22 3.86Z" fill="#D97706" /> {/* Mustard */}
                                {/* Green Circle (Right Eye Patch area) */}
                                <circle cx="78.5" cy="28.5" r="18.5" fill="#166534" /> {/* Forest */}
                                {/* Navy Polygon (Center V / Nose bridge) */}
                                <path d="M49 46.5L62.5 70L76 46.5H49Z" fill="#1E293B" /> {/* Navy */}
                                {/* Whiskers / Face details would be here - simplified for geometry */}
                                <path d="M15 55L35 55" stroke="#1E293B" strokeWidth="3" />
                                <path d="M85 55L105 55" stroke="#1E293B" strokeWidth="3" />
                            </svg>
                        </div>

                        {/* Text Mark */}
                        <div className="flex flex-col justify-center">
                            <span className="font-extrabold text-xl md:text-2xl leading-none text-forest-800 tracking-tight">MASADAĞI</span>
                            <span className="font-bold text-xs md:text-sm leading-none text-navy-900 tracking-widest mt-0.5">VETERİNER KLİNİĞİ</span>
                        </div>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "font-medium text-sm hover:text-forest-600 transition-colors relative group",
                                isScrolled ? "text-navy-700" : "text-navy-800"
                            )}
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-forest-500 transition-all duration-300 group-hover:w-full" />
                        </Link>
                    ))}
                    <Button
                        variant="default"
                        size="sm"
                        className="rounded-full px-6 shadow-lg shadow-forest-200 hover:shadow-forest-300 transition-all"
                        onClick={() => window.location.href = "tel:05524309898"}
                    >
                        <Phone className="w-4 h-4 mr-2" />
                        Acil Durum
                    </Button>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-navy-800"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100 p-4 flex flex-col gap-4 md:hidden animate-in slide-in-from-top-2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="py-2 px-4 hover:bg-forest-50 rounded-lg text-navy-800 font-medium"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Button
                        className="w-full mt-2"
                        onClick={() => window.location.href = "tel:05524309898"}
                    >
                        Hemen Ara
                    </Button>
                </div>
            )}
        </header>
    );
}
