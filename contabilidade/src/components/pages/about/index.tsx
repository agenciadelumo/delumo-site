import Breadcrumb from "@/components/common/Breadcrumb"
import FooterOne from "@/layouts/footers/FooterOne"
import HeaderOne from "@/layouts/headers/HeaderOne"
import AboutArea from "./AboutArea"
import Counter from "@/components/homes/home-one/Counter"
import Service from "./Service"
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
