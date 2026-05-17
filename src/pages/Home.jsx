import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AppointmentHoursSection from "../sections/AppointmentHoursSection";
import HeroSection from "../sections/HeroSection";
import FloatingCards from "../sections/FloatingCards";
import AboutSection from "../sections/AboutSection";
import ServicesSection from "../sections/ServicesSection";
import TeethCareSection from "../sections/TeethCareSection";
import DoctorsSection from "../sections/DoctorsSection";
import TestimonialsSection from "../sections/TestimonialsSection";
import MovingSliderSection from "../sections/MovingSliderSection";
import BlogSection from "../sections/BlogSection";
import ContactSection from "../sections/ContactSection";

function Home() {
    return (
        <>
            <Navbar />
            <HeroSection />
            <FloatingCards />
            <AboutSection />
            <ServicesSection />
            <TeethCareSection />
            <DoctorsSection />
            <AppointmentHoursSection />
            <TestimonialsSection />
            <MovingSliderSection />
            <BlogSection />
            <ContactSection />
            <Footer />
        </>
    );
}

export default Home;