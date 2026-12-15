import Breadcrumb from "@/components/common/Breadcrumb"
import HeaderOne from "@/layouts/headers/HeaderOne"
import ServiceDetailsArea from "./ServiceDetailsArea"
import FooterTwo from "@/layouts/footers/FooterTwo"
import type { ServiceItem } from "@/data/ServiceData"

const ServiceDetails = ({ service }: { service: ServiceItem }) => {
    return (
        <>
            <HeaderOne />
            <main className="main-area fix">
                <Breadcrumb title={service.title} sub_title={service.title} parent={{ title: "Serviços", link: "/servicos" }} />
                <ServiceDetailsArea service={service} />
            </main>
            <FooterTwo />
        </>
    )
}

export default ServiceDetails
