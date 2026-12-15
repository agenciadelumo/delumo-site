import Breadcrumb from "@/components/common/Breadcrumb"
import FooterOne from "@/layouts/footers/FooterOne"
import HeaderOne from "@/layouts/headers/HeaderOne"
import AboutArea from "./AboutArea"
import Counter from "@/components/homes/home-one/Counter"
import Service from "./Service"
import CounterTwo from "@/components/homes/home-one/CounterTwo"
import Team from "@/components/homes/home-one/Team"
import MarqueeArea from "@/components/homes/home-one/MarqueeArea"
import Testimonial from "./Testimonial"
import Contact from "./Contact"

const About = () => {
    return (
        <>
            <HeaderOne />
            <main className="main-area">
                <Breadcrumb title="Quem Somos" sub_title="Quem Somos" />
                <AboutArea />
                <Counter />
                <Service />
                <CounterTwo />
                <div className="section__line">
                    <span className="line"></span>
                    <span className="line"></span>
                    <span className="line"></span>
                    <span className="line"></span>
                </div>
                <Team />
                <MarqueeArea />
                <Testimonial />
                <Contact />
            </main>
            <FooterOne />
        </>
    )
}

export default About
