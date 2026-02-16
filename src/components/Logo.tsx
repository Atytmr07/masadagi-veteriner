"use client";

import { cn } from "@/lib/utils";

import Image from "next/image";

export default function Logo({ className }: { className?: string }) {
    return (
        <div className={cn("relative flex items-center gap-2", className)} style={{ width: '160px', height: '50px' }}>
            {/* 
                INSTRUCTIONS FOR USER:
                1. Upload your logo file as 'logo.png' to the 'public' folder.
                2. The logo will automatically appear here.
             */}
            <Image
                src="/logo.png"
                alt="Masadağı Veteriner Kliniği Logo"
                fill
                className="object-contain"
                priority
            />
        </div>
    );
}
