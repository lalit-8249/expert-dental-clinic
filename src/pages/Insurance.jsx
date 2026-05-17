import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Insurance() {
    return (
        <>
            <Navbar />

            <div className="pageHero">

                <div className="breadcrumb">
                    <a href="/">Home</a>
                    <span>/</span>
                    <span>Insurance & Financing</span>
                </div>

                <h1>
                    Insurance & Financing
                </h1>

                <p style={{ color: "white" }}>
                    We aim to make dental care simple and accessible.
                </p>

            </div>

            <section className="pageContent">

                <p>
                    Add accepted insurance plans, financing options,
                    and payment details here.
                </p>

                <div className="insuranceGrid">

                    <div>
                        Insurance Assistance
                    </div>

                    <div>
                        Flexible Financing
                    </div>

                    <div>
                        Transparent Treatment Plans
                    </div>

                </div>

            </section>

            <Footer />
        </>
    );
}

export default Insurance;