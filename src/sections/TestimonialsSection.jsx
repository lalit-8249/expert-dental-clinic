import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import { testimonials } from "../data/testimonialsData";

function TestimonialsSection() {
    return (
        <section className="section testimonials">

            <div className="centerHead">
                <span className="eyebrow">
                    Testimonials
                </span>

                <h2>
                    What Patients Say
                </h2>
            </div>

            <Swiper
                modules={[Pagination, Autoplay]}
                pagination={{ clickable: true }}
                autoplay={{ delay: 3000 }}
                loop={true}
                spaceBetween={24}
                breakpoints={{
                    768: {
                        slidesPerView: 2,
                    },

                    1000: {
                        slidesPerView: 3,
                    },
                }}
            >

                {testimonials.map((t) => (
                    <SwiperSlide key={t.name}>

                        <div className="testimonialCard">
                            <p>
                                “{t.text}”
                            </p>

                            <h4>
                                {t.name}
                            </h4>
                        </div>

                    </SwiperSlide>
                ))}

            </Swiper>

        </section>
    );
}

export default TestimonialsSection;