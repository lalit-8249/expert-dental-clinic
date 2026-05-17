import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import DoctorsSection from "../sections/DoctorsSection";

function Doctors() {
    return (
        <>
            <Navbar />

            <div className="pageHero">

                <div className="breadcrumb">
                    <a href="/">Home</a>
                    <span>/</span>
                    <span>Meet The Doctors</span>
                </div>

                <h1>
                    Meet The Doctors
                </h1>

                <p style={{ color: "white" }}>
                    Experienced care with a gentle approach.
                </p>

            </div>

            <DoctorsSection />

            <Footer />
        </>
    );
}

export default Doctors;