import {
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaEnvelope,
    FaFacebookF,
    FaInstagram,
    FaTwitter,
} from "react-icons/fa";

import logo from "../assets/expert-dental-logo.jpg";

function Footer() {
    return (
        <footer className="footer">
            <div className="footerContainer">

                {/* LEFT SECTION */}
                <div className="footerLeft">
                    <div className="footerLogoBox">
                        <img
                            src={logo}
                            alt="Expert Dental Logo"
                            className="footerLogo"
                        />

                        <div>
                            <h2>Expert Dental</h2>
                        </div>
                    </div>

                    <p className="footerText">
                        Regular dental checkups help in detection of early warning signs
                        of certain health related issues. Visit your dentists regularly
                        and stay healthy.
                    </p>

                    <h4 className="trustedText">
                        Trusted by <span>15,000</span> People
                    </h4>
                </div>

                {/* CENTER SECTION */}
                <div className="footerCenter">
                    <h3>
                        Useful <span>Links</span>
                    </h3>

                    <div className="footerLinks">
                        <ul>
                            <li>Home</li>
                            <li>About</li>
                            <li>Services</li>
                            <li>Health Info</li>
                            <li>Appointments</li>
                        </ul>

                        <ul>
                            <li>Dental Care</li>
                            <li>Cleaning Facilities</li>
                            <li>Whitening Care</li>
                            <li>Dental Implants</li>
                        </ul>
                    </div>
                </div>

                {/* RIGHT SECTION */}
                <div className="footerRight">
                    <h3>
                        Contact <span>Address</span>
                    </h3>

                    <p className="addressText">
                        1194 Dixwell Avenue,
                        <br />
                        Hamden, CT 06514
                    </p>

                    <h3 className="callTitle">
                        Call <span>Us</span>
                    </h3>

                    <p className="phoneText">203-633-3000</p>

                    <div className="socialIcons">
                        <div className="iconBox">
                            <FaFacebookF />
                        </div>

                        <div className="iconBox">
                            <FaInstagram />
                        </div>

                        <div className="iconBox">
                            <FaTwitter />
                        </div>
                    </div>
                </div>

            </div>

            <div className="copy">
                ©️ 2026 | Expert Dental | Developed by Bluetelecast | All Rights Reserved.
            </div>
        </footer>
    );
}

export default Footer;