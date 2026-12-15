import Breadcrumb from '@/components/common/Breadcrumb'
import FooterTwo from '@/layouts/footers/FooterTwo'
import HeaderOne from '@/layouts/headers/HeaderOne'
import ServiceArea from './ServiceArea'

const Service = () => {
    return (
        <>
            <HeaderOne />
            <main className="main-area fix">
                <Breadcrumb title='Nossos Serviços' sub_title='Serviços' />
                <ServiceArea />
            </main>
            <FooterTwo />
        </>
    )
}

export default Service
