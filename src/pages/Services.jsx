import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import ServicesSection from "../sections/ServicesSection";

function Services() {
    return (
        <>
            <Navbar />

            <div className="pageHero">

                <div className="breadcrumb">
                    <a href="/">Home</a>
                    <span>/</span>
                    <span>Procedures & Services</span>
                </div>

                <h1>
                    Procedures & Services
                </h1>

                <p style={{ color: "white" }}>
                    Modern dental services for every smile.
                </p>

            </div>

            <ServicesSection />

            <Footer />
        </>
    );
}

export default Services;