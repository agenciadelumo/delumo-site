import FooterOne from "@/layouts/footers/FooterOne"
import HeaderOne from "@/layouts/headers/HeaderOne"
import Hero from "./Hero"
import Brand from "./Brand"
import About from "./About"
import Counter from "./Counter"
import Choose from "./Choose"
import CounterTwo from "./CounterTwo"
import Team from "./Team"
import Project from "./Project"
import MarqueeArea from "./MarqueeArea"
import Testimonial from "./Testimonial"
import Contact from "./Contact"
import Service from "./Service"
import EscalaBanner from "./EscalaBanner"
import Process from "./Process"
import Faq from "./Faq"

const HomeOne = () => {
    return (
        <>
            <HeaderOne />
            <main className="main-area">
                <Hero />
                <Brand />
                <About />
                <Counter />
                <Service />
                <Process />
                <Choose />
                <CounterTwo />
                <div className="section__line">
                    <span className="line"></span>
                    <span className="line"></span>
                    <span className="line"></span>
                    <span className="line"></span>
                </div>
                <Team />
                <Project />
                <MarqueeArea />
                <Testimonial />
                <Faq />
                <EscalaBanner />
                <Contact />
            </main>
            <FooterOne />
        </>
    )
}

export default HomeOne
