import ContactForm from "../components/ContactForm";

import {
    FaPhoneAlt,
    FaMapMarkerAlt,
} from "react-icons/fa";

function ContactSection() {
    return (
        <section className="contactWrapper">

            {/* TOP CONTACT AREA */}
            <div className="section contactSection">

                {/* LEFT SIDE */}
                <div className="sectionText">

                    <span className="eyebrow">
                        Contact Us
                    </span>

                    <h2>
                        Ready to book your dental appointment?
                    </h2>

                    <p>
                        Fill out the form and our team will contact you soon.
                    </p>

                    <div className="infoBox">
                        <FaPhoneAlt />
                        (203) 633-3000
                    </div>

                    <div className="infoBox">
                        <FaMapMarkerAlt />
                        1194 Dixwell Avenue, Hamden, CT 06514
                    </div>

                </div>

                {/* RIGHT SIDE */}
                <div className="contactRight">
                    <ContactForm />
                </div>

            </div>

            {/* FULL WIDTH MAP */}
            <div className="fullMapBox">

                <iframe
                    src="https://www.google.com/maps?q=1194+Dixwell+Avenue,+Hamden,+CT+06514&output=embed"
                    width="100%"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Expert Dental Location"
                ></iframe>

            </div>

        </section>
    );
}

export default ContactSection;