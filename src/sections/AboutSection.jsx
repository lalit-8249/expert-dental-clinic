import { Link } from "react-router-dom";

import { FaCheckCircle } from "react-icons/fa";

function AboutSection() {
    return (
        <section className="aboutSection section">

            <div className="aboutImages">

                <img
                    src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80"
                    alt="Dental clinic"
                />

            </div>

            <div className="sectionText">

                <span className="eyebrow">
                    About Expert Dental
                </span>

                <h2>
                    We are more than just a clinic;
                    we are your dedicated smile partner.
                </h2>

                <p>
                    Expert Dental provides modern,
                    comfortable, and family-friendly
                    dental care in Hamden, CT.
                </p>

                <ul className="checkList">

                    <li>
                        <FaCheckCircle />
                        55+ years combined dental experience
                    </li>

                    <li>
                        <FaCheckCircle />
                        Modern cosmetic and restorative treatments
                    </li>

                    <li>
                        <FaCheckCircle />
                        Friendly care for adults and children
                    </li>

                </ul>

                <Link
                    to="/about"
                    className="primaryBtn"
                >
                    Learn More
                </Link>

            </div>

        </section>
    );
}

export default AboutSection;