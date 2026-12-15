import Breadcrumb from "@/components/common/Breadcrumb"
import FooterTwo from "@/layouts/footers/FooterTwo"
import HeaderOne from "@/layouts/headers/HeaderOne"
import VideoArea from "./VideoArea"
import Speciality from "./Speciality"
import MarqueeArea from "@/components/homes/home-one/MarqueeArea"
import About from "./About"
import Timeline from "./Timeline"
import Faq from "./Faq"

const Choose = () => {
    return (
        <>
            <HeaderOne />
            <main className="main-area fix">
                <Breadcrumb title="Reforma Tributária" sub_title="Reforma Tributária" />
                <About />
                <Timeline />
                <VideoArea />
                <Speciality />
                <Faq />
                <MarqueeArea />
            </main>
            <FooterTwo />
        </>
    )
}

export default Choose
