import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/config";
import JsonLd from "@/components/JsonLd";

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-poppins",
});

export const metadata: Metadata = {
    title: {
        default: "Masadağı Veteriner Kliniği | Antalya Kepez & Çankaya",
        template: `%s | Masadağı Veteriner Antalya`,
    },
    description: "Antalya Kepez ve Çankaya'da 7/24 hizmet veren Masadağı Veteriner Kliniği. Cerrahi, dahiliye, aşı ve acil veteriner hizmetleri için güvenilir adresiniz.",
    keywords: "Antalya veteriner, Kepez veteriner, Çankaya veteriner, Masadağı veteriner, acil veteriner antalya, kedi köpek aşı takvimi, veteriner cerrah antalya",
    openGraph: {
        title: "Masadağı Veteriner Kliniği - Antalya'nın Güvenilir Veterineri",
        description: "Kepez ve Çankaya şubelerimizle can dostlarınızın sağlığı için yanınızdayız. Modern cihazlar ve uzman hekim kadrosu.",
        url: "https://masadagiveteriner.com",
        siteName: "Masadağı Veteriner",
        images: [
            {
                url: "/images/og-image.jpg",
                width: 1200,
                height: 630,
                alt: "Masadağı Veteriner Kliniği Antalya",
            },
        ],
        locale: "tr_TR",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="tr">
            <body className={`${poppins.variable} antialiased bg-forest-50`}>
                <JsonLd />
                {children}
            </body>
        </html>
    );
}
