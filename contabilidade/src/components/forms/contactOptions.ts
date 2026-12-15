import service_data from "@/data/ServiceData";

// Opções do campo "Serviço de interesse" (os 9 serviços + "Outro").
// Usado pelos formulários e pela validação no servidor (src/app/action/sendContactEmail.tsx).
export const OTHER_SERVICE = "Outro";

export const service_options: string[] = [...service_data.map((item) => item.title), OTHER_SERVICE];
