// Dados institucionais centralizados da Zambon Contabilidade.
// Altere aqui para refletir em todo o site (header, footer, contato, WhatsApp, SEO).

const whatsappNumber = "5554984008909";
const whatsappMessage =
   "Olá, venho do site da Zambon Contabilidade e gostaria de saber mais sobre os serviços.";

const site = {
   name: "Zambon Contabilidade",
   shortName: "Zambon",
   slogan: "Uma contabilidade além do convencional.",
   description:
      "Contabilidade completa, gestão fiscal e tributária, abertura de empresas, troca de contador, planejamento previdenciário e imposto de renda em Erechim-RS e em todo o Brasil.",
   url: "https://zamboncontabilidade.com.br",
   foundedYear: 2010,
   address: {
      street: "Rua Itália, 169, sala 04",
      city: "Erechim",
      state: "RS",
      full: "Rua Itália, 169, sala 04 - Erechim/RS",
      // Ponto exato do escritório (coordenadas informadas pelo cliente)
      lat: -27.6335810,
      lng: -52.2762917,
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=-27.6335810%2C-52.2762917",
      mapsEmbed:
         "https://maps.google.com/maps?q=-27.6335810%2C-52.2762917%20(Zambon%20Contabilidade)&t=&z=17&ie=UTF8&iwloc=&output=embed",
   },
   phone: "(54) 98400-8909",
   phoneHref: "tel:+5554984008909",
   email: "contato@zamboncontabilidade.com.br",
   emailHref: "mailto:contato@zamboncontabilidade.com.br",
   hours: "Seg a Sex: 7h30 às 18h",
   whatsappNumber,
   whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
   // Portal do Cliente (Onvio) - mesmo link do botão "Acessar Painel" do site antigo
   panelUrl: "https://onvio.com.br/br-portal-do-cliente/",
   // Enquanto estiverem vazias, os ícones não são exibidos (o WhatsApp continua).
   social: {
      // Perfis informados no vídeo institucional ("Siga-nos nas Redes Sociais": ZambonContabilidade).
      // TODO: confirmar com o cliente o endereço exato de cada perfil.
      facebook: "https://www.facebook.com/zamboncontabilidade",
      instagram: "https://www.instagram.com/zamboncontabilidade/",
      linkedin: "",
   } as { facebook: string; instagram: string; linkedin: string },
};

// Gera link de WhatsApp com mensagem personalizada (ex.: por serviço).
export const whatsappLink = (message?: string) =>
   `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message ?? whatsappMessage)}`;

export const yearsOfExperience = () => new Date().getFullYear() - site.foundedYear;

export default site;
