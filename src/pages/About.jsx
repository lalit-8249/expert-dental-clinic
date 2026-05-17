import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import AboutSection from "../sections/AboutSection";

import teethBanner from "../assets/teeth-banner.png";

function About() {
    return (
        <>
            <Navbar />

            <div
                className="pageHero"
                style={{
                    backgroundImage: `
                        linear-gradient(
                            rgba(120, 0, 0, 0.45),
                            rgba(4, 59, 77, 0.78)
                        ),
                        url(${teethBanner})
                    `,
                }}

            >
                <div className="breadcrumb">
                    <a href="/">Home</a>
                    <span>/</span>
                    <span>About Us</span>
                </div>

                <h1>
                    About Expert Dental
                </h1>

                <p style={{ color: "white" }}>
                    Learn more about our practice and patient-first care.
                </p>

            </div>

            <AboutSection />

            <Footer />
        </>
    );
}

export default About;