"use client"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import project_data from "@/data/ProjectData"
import Image from "next/image"
import Link from "next/link"

const settings = {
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
        575: {
            spaceBetween: 20,
            slidesPerView: 2,
        },
        768: {
            spaceBetween: 20,
            slidesPerView: 2,
        },
        992: {
            spaceBetween: 20,
            slidesPerView: 3,
        },
        1200: {
            spaceBetween: 20,
            slidesPerView: 4,
        },
        1400: {
            spaceBetween: 30,
            slidesPerView: 4,
        },
    },
    pagination: {
        el: ".project-pagination",
        clickable: true,
    },
};

// 5 destaques da Reforma Tributária (mesma quantidade de slides do template).
const slides = project_data.filter((items) => items.page === "home_1");

const Project = () => {
    return (
        <section className="project__area section-py-140 p-relative fix">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-xl-6 col-lg-8">
                        <div className="section__title text-center mb-50" data-sal="slide-up" data-sal-duration="700" data-sal-delay="100">
                            <span className="sub-title">Destaques da Reforma Tributária</span>
                            <h2 className="title">Entenda o que muda no seu negócio com a Reforma Tributária</h2>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container custom-container-two">
                <div className="project__item-wrap">
                    <Swiper {...settings} modules={[Autoplay, Pagination]} className="project-active swiper-container fix" id="projectSlider">
                        {slides.map((item) => (
                            <SwiperSlide key={item.id} className="swiper-slide">
                                <div className="project__item">
                                    <div className="project__thumb">
                                        <Link href={item.link}><Image src={item.thumb} alt={item.alt} style={item.thumb_position ? { objectPosition: item.thumb_position } : undefined} /></Link>
                                    </div>
                                    <div className="project__content">
                                        <h2 className="title"><Link href={item.link}>{item.title}</Link></h2>
                                        <span>{item.designation}</span>
                                    </div>
                                    <div className="project__icon">
                                        <Link href={item.link} aria-label={`Saiba mais: ${item.title}`}>
                                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M2 17L17 2M17 2H2M17 2V17" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
            <div className="project-pagination"></div>
            <h2 className="overlay__text" aria-hidden="true" data-sal="slide-up" data-sal-duration="700" data-sal-delay="200">Reforma</h2>
        </section>
    )
}

export default Project
