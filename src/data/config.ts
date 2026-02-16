import { MapPin, Phone, Instagram, Clock, Star } from "lucide-react";

export const siteConfig = {
  name: "Masadağı Veteriner Klinikleri",
  description: "Antalya'nın iki noktasında, uzman ellerdesiniz. Masadağı ve Çankaya şubelerimizle can dostlarınız için en iyi hizmeti sunuyoruz.",
  keywords: "Antalya veteriner, Masadağı veteriner, Çankaya veteriner, acil veteriner, kedi köpek aşı, pet kuaför",
  ogImage: "/images/og-image.jpg", // Placeholder
  social: {
    instagram: "https://instagram.com/masadagiveterinerklinigi",
  },
};

export const branches = [
  {
    id: "merkez",
    name: "Masadağı Veteriner Kliniği (Merkez)",
    location: "Çankaya, Şehit Uzman Çavuş Erdoğan Sönmez Cd. No:5b D:b, 07080 Kepez/Antalya",
    phone: "0552 430 98 98",
    googleMapsUrl: "https://www.google.com/maps/place/Masadağı+Veteriner+Kliniği/@36.954304,30.6809312,17z/data=!3m1!4b1!4m6!3m5!1s0x14c38f77b2c2a33d:0xac156d2c9e2cf4e1!8m2!3d36.954304!4d30.6809312!16s%2Fg%2F11rhqnw3tz?entry=ttu&g_ep=EgoyMDI2MDIxMS4wIKXMDSoASAFQAw%3D%3D", // Updated with real link
    instagram: "@masadagiveterinerklinigi",
    instagramUrl: "https://instagram.com/masadagiveterinerklinigi",
    hours: "10:00 - 19:30 (Pazar Hariç)",
    trustSignal: "4.8 Yıldız (228+ Yorum) - Bölgenin En Güvenilir Kliniği",
    color: "bg-forest-900", // For potential theming
  },
  {
    id: "cankaya",
    name: "Masadağı Veteriner Çankaya",
    location: "Çankaya, Barış Manço Blv. Deniz Öztürk Apt No: 172/A, 07090 Kepez/Antalya",
    phone: "0540 007 62 94",
    googleMapsUrl: "https://www.google.com/maps/place/Masadağı+Veteriner+Kliniği+Çankaya+-+Mazıdağı+Veteriner+-+Çankaya+Veteriner/@36.9418655,30.6765752,14.34z/data=!4m14!1m7!3m6!1s0x14c38f77b2c2a33d:0xac156d2c9e2cf4e1!2zTWFzYWRhxJ_EsSBWZXRlcmluZXIgS2xpbmnEn2k!8m2!3d36.954304!4d30.6809312!16s%2Fg%2F11rhqnw3tz!3m5!1s0x14c38fa121fba4db:0x59b49a94dff8acb9!8m2!3d36.9356898!4d30.6804936!16s%2Fg%2F11yg_llvf4?entry=ttu&g_ep=EgoyMDI2MDIxMS4wIKXMDSoASAFQAw%3D%3D", // Updated with real link
    instagram: "@masadagiveterinercankaya",
    instagramUrl: "https://instagram.com/masadagiveterinercankaya",
    hours: "10:00 - 19:30 (Pazar Hariç)",
    trustSignal: "4.9 Yıldız (55+ Yorum) - Yüksek Müşteri Memnuniyeti",
    color: "bg-navy-900",
  },
];

export const doctors = [
  {
    name: "Vet. Hek. Berat K. KÖSE",
    title: "Kurucu / Başhekim",
    role: "Genel Cerrahi & Dahiliye",
    image: "/images/doctor1.jpg", // Placeholder
  },
  {
    name: "Vet. Hek. Taha KARADOĞAN",
    title: "Uzman Veteriner Hekim",
    role: "Dahiliye & Görüntüleme",
    image: "/images/doctor2.jpg", // Placeholder
  },
];

export const services = [
  {
    title: "Cerrahi Operasyonlar & Dahiliye",
    description: "Modern cerrahi teknikler ve kapsamlı dahiliye hizmetleri ile dostlarınızın sağlığını koruyoruz.",
    icon: "Stethoscope",
  },
  {
    title: "Laboratuvar & Dijital Röntgen",
    description: "Hızlı ve doğru teşhis için gelişmiş laboratuvar ve dijital görüntüleme sistemleri.",
    icon: "Microscope",
  },
  {
    title: "Koruyucu Hekimlik & Aşı Takvimi",
    description: "Düzenli kontroller ve aşı takibi ile hastalıkları önceden engelleyin.",
    icon: "ShieldCheck",
  },
  {
    title: "Ağız ve Diş Sağlığı",
    description: "Dostlarınızın ağız sağlığı için diş temizliği ve bakım hizmetleri.",
    icon: "Smile", // Using Smile as proxy for dental
  },
  {
    title: "Pet Kuaför & Bakım",
    description: "Hijyenik ortamda profesyonel tıraş ve bakım hizmetleri.",
    icon: "Scissors",
  },
];
