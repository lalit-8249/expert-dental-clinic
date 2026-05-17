import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

function HeroSection() {
    const slides = [
        {
            title: "Make Your Dental Experience a lot brighter",
            highlight: "Dental",
            text: "With best facilities and better equipment, you are in safe hands.",
            image:
                "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=80",
        },
        {
            title: "From simple Procedures to complex Surgeries",
            highlight: "Procedures",
            text: "Creating natural life-changing smiles with expert dental care.",
            image:
                "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
        },
    ];

    return (
        <section className="heroNew">
            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 3500, disableOnInteraction: false }}
                loop
                className="heroNewSwiper"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <div className="heroNewSlide">
                            <div className="heroNewImage">
                                <img src={slide.image} alt={slide.title} />
                            </div>

                            <div className="heroNewContent">
                                <h1>
                                    {slide.title.split(slide.highlight)[0]}
                                    <span>{slide.highlight}</span>
                                    {slide.title.split(slide.highlight)[1]}
                                </h1>

                                <p>{slide.text}</p>

                                <div className="heroNewBtns">
                                    <Link to="/contact" className="outlineBtn">
                                        Consult A Dentist
                                    </Link>

                                    <Link to="/contact" className="solidBtn">
                                        Make An Appointment
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}

export default HeroSection;