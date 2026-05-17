import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactSection from "../sections/ContactSection";
import teethBanner from "../assets/teeth-banner.png";

function Contact() {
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
                    <span>Contact Us</span>
                </div>

                <h1>Contact Expert Dental</h1>

                <p style={{ color: "white" }}>
                    Book your appointment or ask us a question.
                </p>
            </div>

            <ContactSection />

            <Footer />
        </>
    );
}

export default Contact;