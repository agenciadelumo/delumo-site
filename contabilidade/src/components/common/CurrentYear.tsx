"use client"
import { useSyncExternalStore } from "react";

// Ano do copyright. O HTML é gerado no build e pode ser aberto no ano seguinte: na hidratação usa o ano do
// build (igual ao HTML) e só depois troca pelo ano atual. Sem isso, o React acusa erro de hidratação em 1º de janeiro.
const subscribe = () => () => {};

const CurrentYear = () => (
   <>{useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => Number(process.env.NEXT_PUBLIC_BUILD_YEAR))}</>
);

export default CurrentYear;
