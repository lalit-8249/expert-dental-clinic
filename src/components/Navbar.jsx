import logo from "../assets/logo.png";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
    FaBars,
    FaTimes,
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaChevronDown,
} from "react-icons/fa";

function Navbar() {
    const [open, setOpen] = useState(false);

    const services = [
        "Preventative X-rays",
        "Pediatric Dentistry",
        "Fillings",
        "Cosmetic Bonding",
        "Root Canal Therapy",
        "Crowns & Bridges",
        "Wisdom Teeth Extraction",
        "Implants",
        "Deep Gum Cleaning",
        "Night Guards",
        "Invisalign",
        "Veneers",
        "Snap-On",
        "Zoom Whitening",
        "Laughing Gas",
    ];

    return (
        <>
            <div className="topbar">
                <span>
                    <FaPhoneAlt /> 203-633-3000
                </span>

                <span>
                    <FaMapMarkerAlt /> 1194 Dixwell Avenue, Hamden, CT 06514
                </span>
            </div>

            <nav className="navbar">
                <Link to="/" className="logo">
                    <img
                        src={logo}
                        alt="Expert Dental Logo"
                        className="logoImage"
                    />
                </Link>

                <div className={open ? "navLinks active" : "navLinks"}>

                    <NavLink to="/">
                        Home
                    </NavLink>

                    {/* ABOUT */}
                    <div className="dropdown">

                        <div className="dropdownTitle">
                            About Us <FaChevronDown />
                        </div>

                        <div className="dropdownMenu">
                            <Link to="/about">Our Practice</Link>
                            <Link to="/doctors">Meet The Doctors</Link>
                            
                        </div>

                    </div>

                    {/* SERVICES */}
                    <div className="dropdown">

                        <div className="dropdownTitle">
                            Procedures & Services <FaChevronDown />
                        </div>

                        <div className="dropdownMenu servicesDropdown">

                            {services.map((service) => (
                                <Link key={service} to="/services">
                                    {service}
                                </Link>
                            ))}

                        </div>

                    </div>

                    <NavLink to="/insurance">
                        Insurance & Financing
                    </NavLink>

                    <NavLink to="/contact">
                        Contact Us
                    </NavLink>

                </div>

                <button
                    className="menuBtn"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <FaTimes /> : <FaBars />}
                </button>

            </nav>
        </>
    );
}

export default Navbar;