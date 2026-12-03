import type { Metadata } from 'next';
import { PlataformaCTA, PlataformaFaq, PlataformaFormula, PlataformaHero, PlataformaImersiva, PlataformaIncerti, PlataformaJornada, PlataformaRecursos } from '@/components/plataforma';

const description = 'Plataforma de treinamentos com a marca da sua empresa: cursos em vídeo, provas interativas, trilhas gamificadas, prática no simulador técnico imersivo e certificado. Profissionais prontos em menos tempo, com qualidade comprovada.';

export const metadata: Metadata = {
  title: 'Plataforma de Treinamentos Delumo',
  description,
  alternates: { canonical: '/plataformadelumo' },
  openGraph: {
    title: 'Plataforma de Treinamentos Delumo',
    description,
    url: '/plataformadelumo',
    images: [{ url: '/media/plataforma/plataforma-delumo-incerti-poster.jpg', width: 1280, height: 720, alt: 'Plataforma de Treinamentos Delumo personalizada para a Incerti Automotivos' }],
  },
};

export default function PlataformaDelumo() {
  return <main id="main" className="pd-page">
    <PlataformaHero/>
    <PlataformaFormula/>
    <PlataformaJornada/>
    <PlataformaImersiva/>
    <PlataformaRecursos/>
    <PlataformaIncerti/>
    <PlataformaFaq/>
    <PlataformaCTA/>
  </main>;
}
