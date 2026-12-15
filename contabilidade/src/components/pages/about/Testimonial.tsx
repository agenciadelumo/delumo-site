"use client"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import testi_data from "@/data/TestimonialData"

const testimonials = testi_data.filter((items) => items.page === "home_2");

const avatarStyle = {
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    background: "var(--tg-theme-primary)",
    color: "var(--tg-color-white-default)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 800,
    fontSize: "17px",
    letterSpacing: "0.04em",
};

const Testimonial = () => {

    // Apenas os 2 depoimentos reais: até 2 por vez, sem loop (o loop exigiria duplicar os cards).
    const settings = {
        loop: false,
        autoplay: { delay: 6000, disableOnInteraction: false },
        breakpoints: {
            0: {
                spaceBetween: 10,
                slidesPerView: 1,
            },
            768: {
                spaceBetween: 20,
                slidesPerView: 2,
            },
            1400: {
                spaceBetween: 24,
                slidesPerView: 2,
            },
        },
    };
    if (!testimonials.length) return null;

    return (
        <section className="testimonial__area-four section-bg section-py-140 fix">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-xl-5 col-lg-6">
                        <div className="section__title section__title-two text-center mb-50" data-sal="slide-up" data-sal-duration="700" data-sal-delay="100">
                            <span className="sub-title">Depoimentos</span>
                            <h2 className="title">O que nossos clientes dizem sobre a Zambon</h2>
                        </div>
                    </div>
                </div>
                <Swiper {...settings} modules={[Autoplay]} className="testimonial-active-two swiper-container fix" id="testimonialSliderTwo">
                    {testimonials.map((item) => (
                        <SwiperSlide key={item.id} className="swiper-slide">
                            <div className="testimonial__item-two">
                                <div className="rating" role="img" aria-label="Avaliação de 5 estrelas">
                                    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M8.20504 0.5L10.6419 5.43691L16.0915 6.23344L12.1483 10.0741L13.0789 15.5L8.20504 12.9369L3.33122 15.5L4.26182 10.0741L0.318604 6.23344L5.76813 5.43691L8.20504 0.5Z" fill="currentColor" />
                                    </svg>
                                    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M8.20504 0.5L10.6419 5.43691L16.0915 6.23344L12.1483 10.0741L13.0789 15.5L8.20504 12.9369L3.33122 15.5L4.26182 10.0741L0.318604 6.23344L5.76813 5.43691L8.20504 0.5Z" fill="currentColor" />
                                    </svg>
                                    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M8.20504 0.5L10.6419 5.43691L16.0915 6.23344L12.1483 10.0741L13.0789 15.5L8.20504 12.9369L3.33122 15.5L4.26182 10.0741L0.318604 6.23344L5.76813 5.43691L8.20504 0.5Z" fill="currentColor" />
                                    </svg>
                                    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M8.20504 0.5L10.6419 5.43691L16.0915 6.23344L12.1483 10.0741L13.0789 15.5L8.20504 12.9369L3.33122 15.5L4.26182 10.0741L0.318604 6.23344L5.76813 5.43691L8.20504 0.5Z" fill="currentColor" />
                                    </svg>
                                    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M8.20504 0.5L10.6419 5.43691L16.0915 6.23344L12.1483 10.0741L13.0789 15.5L8.20504 12.9369L3.33122 15.5L4.26182 10.0741L0.318604 6.23344L5.76813 5.43691L8.20504 0.5Z" fill="currentColor" />
                                    </svg>
                                </div>
                                <p style={{ textTransform: "none" }}>{item.desc}</p>
                                <div className="testimonial__bottom">
                                    <div className="testimonial__avatar testimonial__avatar-two">
                                        <div className="thumb">
                                            <span style={avatarStyle} aria-hidden="true">{item.initials}</span>
                                        </div>
                                        <div className="content">
                                            <h5 className="name">{item.name}</h5>
                                            <span>{item.designation}</span>
                                        </div>
                                    </div>
                                    <div className="icon">
                                        <svg aria-hidden="true" width="35" height="26" viewBox="0 0 35 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M34.1748 0.776367V15.1982L29.4727 24.8545H23.7109L28.1602 15.7187L28.7041 14.6016L20.749 14.6016L20.749 0.776367L34.1748 0.776367ZM14.2021 0.776367L14.2021 15.2002L9.50098 24.8545H3.73828L8.1875 15.7187L8.73145 14.6016L0.776367 14.6016L0.776367 0.776367L14.2021 0.776367Z" stroke="currentColor" strokeWidth="1.5534" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    )
}

export default Testimonial
