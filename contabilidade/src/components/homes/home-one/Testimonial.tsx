"use client"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import testi_data from "@/data/TestimonialData"
import Image from "next/image"

import shape from "@/assets/img/images/testi_item_shape.svg"

const testimonials = testi_data.filter((items) => items.page === "home_1");
const slides = [...testimonials, ...testimonials];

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

    const settings = {
        // Apenas 2 depoimentos reais: a lista é repetida (A, B, A, B) para o loop e as setas
        // funcionarem com o mesmo visual de carrossel do template (um card inteiro + o próximo aparecendo).
        loop: true,
        autoplay: {
            delay: 6000,
            disableOnInteraction: false,
        },
        breakpoints: {
            0: {
                spaceBetween: 10,
                slidesPerView: 1,
            },
            375: {
                spaceBetween: 20,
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
        navigation: {
            nextEl: ".testimonial-button-next",
            prevEl: ".testimonial-button-prev",
        },
    };
    return (
        <section className="testimonial__area section-bg section-py-140 fix">
            <div className="container">
                <div className="row">
                    <div className="col-lg-5">
                        <div className="testimonial__content-wrap">
                            <div className="section__title mb-20">
                                <span className="sub-title">Depoimentos</span>
                                <h2 className="title">O que nossos clientes dizem sobre a Zambon</h2>
                            </div>
                            <p>A confiança de quem caminha com a gente é o nosso melhor indicador. Veja o que dizem empresas que contam com a Zambon no dia a dia.</p>
                            <div className="testimonial__nav-wrap">
                                <button className="testimonial-button-prev" aria-label="Depoimento anterior">
                                    <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M19.6924 10.5H1.30761M1.30761 10.5L10.5 1.30762M1.30761 10.5L10.5 19.6924" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                                <button className="testimonial-button-next" aria-label="Próximo depoimento">
                                    <svg width="22" height="21" viewBox="0 0 22 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1.80761 10.1924H20.1924M20.1924 10.1924L11 1M20.1924 10.1924L11 19.3848" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <div className="testimonial__item-wrap">
                            <Swiper {...settings} modules={[Autoplay, Navigation]} className="swiper-container testimonial-active fix" id="testimonialSlider">
                                {slides.map((item, i) => (
                                    <SwiperSlide key={`${item.id}-${i}`} className="swiper-slide">
                                        <div className="testimonial__item">
                                            <div className="rating" aria-label="Avaliação: 5 de 5 estrelas">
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
                                            <h4 className="title">{item.title}</h4>
                                            <p>{item.desc}</p>
                                            <div className="testimonial__avatar">
                                                <div className="thumb">
                                                    <span style={avatarStyle} aria-hidden="true">{item.initials}</span>
                                                </div>
                                                <div className="content">
                                                    <h5 className="name">{item.name}</h5>
                                                    <span>{item.designation}</span>
                                                </div>
                                            </div>
                                            <div className="shape">
                                                <Image src={shape} alt="" aria-hidden="true" />
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Testimonial
