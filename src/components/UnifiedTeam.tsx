"use client";

import { doctors } from "@/data/config";
import Image from "next/image";

export default function UnifiedTeam() {
    return (
        <section className="py-20">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Hekim Kadromuz</h2>
                    <p className="text-lg text-forest-700 font-medium">"İki şube, tek uzman kadro."</p>
                    <p className="mt-4 text-navy-600">
                        Can dostlarınızın sağlığı, deneyimli ve dinamik hekimlerimize emanet.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {doctors.map((doctor, index) => (
                        <div key={index} className="flex flex-col md:flex-row items-center bg-forest-50/30 rounded-2xl p-6 border border-forest-100 hover:border-forest-200 transition-colors">
                            <div className="w-32 h-32 md:w-40 md:h-40 relative rounded-full overflow-hidden border-4 border-white shadow-lg shrink-0 mb-4 md:mb-0 md:mr-6 bg-gray-200">
                                {/* Fallback avatar if no image */}
                                <div className="w-full h-full flex items-center justify-center bg-forest-100 text-forest-300">
                                    <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24"><path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                                </div>
                            </div>
                            <div className="text-center md:text-left">
                                <h3 className="text-xl font-bold text-navy-900">{doctor.name}</h3>
                                <p className="text-forest-700 font-semibold mb-2">{doctor.title}</p>
                                <p className="text-navy-600 text-sm">{doctor.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
