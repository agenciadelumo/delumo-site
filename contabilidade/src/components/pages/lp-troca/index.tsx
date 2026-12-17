import { CampaignProvider } from "./CampaignContext";
import LpHeader from "./LpHeader";
import Hero from "./Hero";
import TrustBar from "./TrustBar";
import Signs from "./Signs";
import Steps from "./Steps";
import NoWorries from "./NoWorries";
import EscalaBlock from "./EscalaBlock";
import Segments from "./Segments";
import About from "./About";
import Faq from "./Faq";
import FinalCta from "./FinalCta";
import Location from "./Location";
import LpFooter from "./LpFooter";
import StickyMobileCta from "./StickyMobileCta";
import LpWhatsAppFloat from "./LpWhatsAppFloat";

// Landing page de campanhas: Troca de Contador em Erechim (/troca-de-contador-erechim).
// Fora do menu principal; recebe tráfego do Google Ads e do Instagram/Facebook. Estilos: src/styles/zambon-landing.scss
const LandingTroca = () => (
   <CampaignProvider>
      <div className="lp-troca">
         <LpHeader />
         <main id="conteudo" className="lp-main">
            <Hero />
            <TrustBar />
            <Signs />
            <Steps />
            <NoWorries />
            <EscalaBlock />
            <Segments />
            <About />
            <Faq />
            <FinalCta />
            <Location />
         </main>
         <LpFooter />
         <StickyMobileCta />
         <LpWhatsAppFloat />
      </div>
   </CampaignProvider>
);

export default LandingTroca;
