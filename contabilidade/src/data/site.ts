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
      "Contabilidade completa, folha de pagamento, gestão fiscal, abertura de empresas, troca de contador, previdência e IR em Erechim-RS, com atendimento on-line.",
   url: "https://zamboncontabilidade.com.br",
   foundedYear: 2010,
   // Cidades com empresas atendidas: número informado pelo cliente (dez/2026). Usado no contador e na FAQ da home.
   citiesServed: 34,
   address: {
      street: "Rua Itália, 169, sala 04",
      city: "Erechim",
      state: "RS",
      full: "Rua Itália, 169, sala 04 – Erechim/RS",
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
   hours: "Segunda a sexta, das 7h30 às 18h",
   whatsappNumber,
   whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
   // Registro profissional. O Código de Ética do contador (NBC PG 01, item 4, alínea r) pede o nome, a categoria e
   // o número de registro no CRC em todo anúncio; a orientação do CFC para organizações contábeis acrescenta o
   // CNPJ na publicidade digital (conferir no site do CFC antes de publicar). Vazios = não exibidos.
   // TODO: preencher com os dados oficiais informados pelo cliente (não inventar).
   registration: { crc: "", cnpj: "" } as { crc: string; cnpj: string },
   // Portal do Cliente (Onvio) - mesmo link do botão "Acessar Painel" do site antigo
   panelUrl: "https://onvio.com.br/br-portal-do-cliente/",
   // Enquanto estiverem vazias, os ícones não são exibidos (o WhatsApp continua).
   social: {
      // O vídeo institucional cita "Siga-nos nas Redes Sociais: ZambonContabilidade", mas o site atual
      // não traz links e os endereços não puderam ser conferidos. Ficam vazios (ícones ocultos) até a
      // confirmação. TODO: confirmar com o cliente o endereço exato de cada perfil, por exemplo
      // https://www.facebook.com/zamboncontabilidade e https://www.instagram.com/zamboncontabilidade/.
      facebook: "",
      instagram: "",
      linkedin: "",
   } as { facebook: string; instagram: string; linkedin: string },
};

// true quando há ao menos um perfil de rede social cadastrado. Enquanto for false, os blocos de redes
// sociais (rodapé, menu lateral e menu mobile) não são exibidos — o WhatsApp continua nos botões de contato.
export const hasSocialProfiles = Object.values(site.social).some(Boolean);

// Gera link de WhatsApp com mensagem personalizada (ex.: por serviço).
export const whatsappLink = (message?: string) =>
   `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message ?? whatsappMessage)}`;

// Open Graph comum a todas as páginas: o objeto openGraph de cada página substitui o do layout,
// então cada página espalha este objeto e acrescenta title/description/url próprios.
export const baseOpenGraph = {
   type: "website" as const,
   locale: "pt_BR",
   siteName: site.name,
   images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: site.name }],
};

// Metadados de compartilhamento (Open Graph + Twitter) com o mesmo título e descrição da página.
export const shareMetadata = (title: string, description: string, url: string) => ({
   openGraph: { ...baseOpenGraph, title, description, url },
   twitter: { card: "summary_large_image" as const, title, description },
});

// Ano do build (não o do navegador), para o HTML gerado e a hidratação sempre mostrarem o mesmo número.
export const yearsOfExperience = () => Number(process.env.NEXT_PUBLIC_BUILD_YEAR) - site.foundedYear;

export default site;
