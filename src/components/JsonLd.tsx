import { branches, siteConfig } from "@/data/config";

export default function JsonLd() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": branches.map((branch) => ({
            "@type": "VeterinaryCare",
            "@id": branch.googleMapsUrl,
            "name": branch.name,
            "image": `${process.env.NEXT_PUBLIC_SITE_URL || 'https://masadagiveteriner.com'}/images/og-image.jpg`,
            "url": process.env.NEXT_PUBLIC_SITE_URL || 'https://masadagiveteriner.com',
            "telephone": branch.phone,
            "priceRange": "₺₺",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": branch.location,
                "addressLocality": "Kepez",
                "addressRegion": "Antalya",
                "postalCode": branch.id === 'merkez' ? "07080" : "07090",
                "addressCountry": "TR"
            },
            "geo": {
                "@type": "GeoCoordinates",
                "latitude": branch.id === 'merkez' ? "36.954304" : "36.9356898",
                "longitude": branch.id === 'merkez' ? "30.6809312" : "30.6804936"
            },
            "openingHoursSpecification": [
                {
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": [
                        "Monday",
                        "Tuesday",
                        "Wednesday",
                        "Thursday",
                        "Friday",
                        "Saturday"
                    ],
                    "opens": "10:00",
                    "closes": "19:30"
                }
            ],
            "sameAs": [
                branch.instagramUrl,
                branch.googleMapsUrl
            ]
        }))
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
