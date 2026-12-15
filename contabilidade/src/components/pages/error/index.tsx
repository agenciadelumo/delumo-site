import FooterTwo from "@/layouts/footers/FooterTwo"
import HeaderOne from "@/layouts/headers/HeaderOne"
import Breadcrumb from "@/components/common/Breadcrumb"
import ErrorArea from "./ErrorArea"

const NotFound = () => {
    return (
        <>
            <HeaderOne />
            <main className="main-area fix">
                <Breadcrumb title="Página não encontrada" sub_title="Erro 404" />
                <ErrorArea />
            </main>
            <FooterTwo />
        </>
    )
}

export default NotFound
