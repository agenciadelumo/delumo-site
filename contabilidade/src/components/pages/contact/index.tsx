import Breadcrumb from "@/components/common/Breadcrumb"
import HeaderOne from "@/layouts/headers/HeaderOne"
import ContactArea from "./ContactArea"
import ContactFormArea from "./ContactFormArea"
import FooterTwo from "@/layouts/footers/FooterTwo"

const Contact = () => {
    return (
        <>
            <HeaderOne />
            <main className="main-area fix">
                <Breadcrumb title='Contato' sub_title='Contato' />
                <ContactArea />
                <ContactFormArea />
            </main>
            <FooterTwo />
        </>
    )
}

export default Contact
