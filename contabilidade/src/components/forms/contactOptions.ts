import service_data from "@/data/ServiceData";

// Opções do campo "Serviço de interesse" (todos os serviços de ServiceData + "Outro").
// Manter igual (mesmos títulos) a lista de api/zambon-contato.js do repositório delumo-site.
// Usado pelos formulários e pela validação no servidor (src/app/action/sendContactEmail.tsx).
export const OTHER_SERVICE = "Outro";

export const service_options: string[] = [...service_data.map((item) => item.title), OTHER_SERVICE];
