import Header from "@/components/Header";
import Hero from "@/components/Hero";
import UnifiedServices from "@/components/UnifiedServices";
import UnifiedTeam from "@/components/UnifiedTeam";
import GallerySystem from "@/components/GallerySystem";
import LocationsSection from "@/components/LocationsSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Testimonials from "@/components/Testimonials";

export default function Home() {
    return (
        <main className="min-h-screen flex flex-col bg-white">
            <Header />
            <Hero />
            <UnifiedServices />
            <div id="doctors">
                <UnifiedTeam />
            </div>
            <GallerySystem />

            {/* Social Proof - Google Reviews */}
            <Testimonials />

            <LocationsSection />
            <Footer />
            <WhatsAppButton />
        </main>
    );
}
