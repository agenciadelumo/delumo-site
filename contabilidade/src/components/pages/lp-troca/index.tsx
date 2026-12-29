import { CampaignProvider } from "./CampaignContext";
import LpHeader from "./LpHeader";
import Hero from "./Hero";
import TrustBar from "./TrustBar";
import Benefits from "./Benefits";
import Steps from "./Steps";
import Roles from "./Roles";
import EscalaBlock from "./EscalaBlock";
import About from "./About";
import Faq from "./Faq";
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
            <Benefits />
            <Steps />
            <Roles />
            <About />
            <EscalaBlock />
            <Faq />
            <Location />
         </main>
         <LpFooter />
         <StickyMobileCta />
         <LpWhatsAppFloat />
      </div>
   </CampaignProvider>
);

export default LandingTroca;
