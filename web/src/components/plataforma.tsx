import { ArrowDown, ArrowUpRight, Award, BadgeCheck, BellRing, Bot, Building2, ChartNoAxesCombined, ChevronRight, Clapperboard, Equal, FolderUp, Gauge, Glasses, Hand, Laptop, ListChecks, LockKeyhole, Map, MonitorPlay, MousePointerClick, Palette, Plus, ShieldCheck, Smartphone, Timer, Trophy, Users, Webcam } from 'lucide-react';
import { Action, SectionHeading } from './brand';
import { LoopVideo, PlataformaVideo } from './plataforma-video';
import { featureGroups, formula, immersiveModes, immersivePoints, incertiFacts, incertiScreens, journey, phoneScreens, plataformaFaq, plataformaVideo, plataformaWhatsapp } from '@/data/plataforma';

const icons = { Award, BadgeCheck, BellRing, Bot, Building2, ChartNoAxesCombined, Clapperboard, FolderUp, Gauge, Glasses, Hand, Laptop, ListChecks, LockKeyhole, Map, MonitorPlay, MousePointerClick, Palette, ShieldCheck, Smartphone, Timer, Trophy, Users, Webcam };
function PIcon({ name, size = 26 }: { name: string; size?: number }) {
  const Component = icons[name as keyof typeof icons] ?? BadgeCheck;
  return <Component size={size} strokeWidth={1.6} aria-hidden="true"/>;
}

/** Fórmula em uma linha: Teoria + Prática + Certificação = Profissional pronto. */
function FormulaChips({ compact = false }: { compact?: boolean }) {
  return <p className={`pd-chips ${compact ? 'is-compact' : ''}`} aria-label="Teoria interativa mais prática imersiva mais certificação é igual a profissional pronto">
    {formula.map((item, i) => <span key={item.label} aria-hidden="true">{i > 0 && <Plus size={16} className="pd-op"/>}<span className="pd-chip">{item.label}</span></span>)}
    <span aria-hidden="true"><Equal size={16} className="pd-op"/><span className="pd-chip is-result">Profissional pronto</span></span>
  </p>;
}

export function PlataformaHero() {
  return <section className="pd-hero" aria-labelledby="pd-title"><div className="container">
    <nav className="breadcrumbs" aria-label="Caminho de navegação"><a href="/">Início</a><ChevronRight size={14}/><a href="/#solucoes">Soluções</a><ChevronRight size={14}/><span aria-current="page">Plataforma de Treinamentos</span></nav>
    <div className="pd-hero-grid">
      <div className="pd-hero-copy">
        <p className="eyebrow"><span/>PLATAFORMA DE TREINAMENTOS DELUMO</p>
        <h1 id="pd-title">Aprende. Pratica.<br/><em>Comprova.</em></h1>
        <p className="pd-lead">Cursos, provas interativas, trilhas gamificadas e a prática no simulador técnico imersivo, com o certificado no fim. Tudo com a marca da sua empresa, no computador ou no celular.</p>
        <FormulaChips/>
        <div className="pd-actions"><Action href={plataformaWhatsapp} external>Agendar uma demonstração</Action><a href="#pd-video" className="pd-jump">Ver a plataforma em uso <ArrowDown size={17}/></a></div>
      </div>
      <figure className="pd-hero-video tp_fade_anim" id="pd-video">
        <PlataformaVideo {...plataformaVideo}/>
        <figcaption>Plataforma de Treinamentos Delumo personalizada para a <strong>Incerti Automotivos</strong>: aluno, gestor e administrador.</figcaption>
      </figure>
    </div>
  </div></section>;
}

export function PlataformaFormula() {
  return <section className="section pd-formula" aria-labelledby="pd-formula-title"><div className="container">
    <SectionHeading label="TREINAMENTO COMPLETO" title={<span id="pd-formula-title">Teoria, prática e certificação.<br/><em>Na mesma jornada.</em></span>}><p>O colaborador estuda no seu ritmo, comprova o que aprendeu e treina o procedimento antes de fazer de verdade. A empresa acompanha cada passo.</p></SectionHeading>
    <ol className="pd-equation">
      {formula.map((item, i) => <li key={item.label} className="tp_fade_anim"><span className="pd-eq-num">0{i + 1}</span><PIcon name={item.icon} size={30}/><h3>{item.label}</h3><p>{item.text}</p>{i < formula.length - 1 && <span className="pd-eq-op" aria-hidden="true"><Plus size={22}/></span>}{i === formula.length - 1 && <span className="pd-eq-op" aria-hidden="true"><Equal size={22}/></span>}</li>)}
      <li className="pd-eq-result tp_fade_anim"><BadgeCheck size={34} strokeWidth={1.6} aria-hidden="true"/><h3>Profissional pronto</h3><p>Capacitado em menos tempo, com qualidade comprovada.</p></li>
    </ol>
    <p className="pd-statement"><strong>Treinamento Delumo:</strong> teoria interativa + prática imersiva + certificação = <em>profissional capacitado em menos tempo, com qualidade comprovada.</em></p>
  </div></section>;
}

export function PlataformaJornada() {
  return <section className="section pd-journey" aria-labelledby="pd-journey-title"><div className="container">
    <SectionHeading light label="COMO O COLABORADOR APRENDE" title={<span id="pd-journey-title">Do primeiro vídeo<br/><em>ao certificado.</em></span>}><p>Quatro etapas na mesma plataforma. O certificado só sai quando o colaborador estudou, foi aprovado e praticou.</p></SectionHeading>
    <ol className="pd-steps">{journey.map((step, i) => <li key={step.title} className="tp_fade_anim">
      <div className="pd-step-copy"><span className="pd-step-num">0{i + 1}</span><h3>{step.title}</h3><p>{step.text}</p></div>
      <div className={`pd-step-media ${i === 2 ? 'is-sim' : ''}`}><img src={step.image} alt={step.alt} width="1600" height="900" loading="lazy"/></div>
    </li>)}</ol>
  </div></section>;
}

export function PlataformaImersiva() {
  return <section className="section pd-immersive" id="treinamento-imersivo" aria-labelledby="pd-immersive-title"><div className="container">
    <SectionHeading label="COMPATÍVEL COM O TREINAMENTO TÉCNICO IMERSIVO" title={<span id="pd-immersive-title">A prática acontece<br/><em>no simulador.</em></span>}><p>A plataforma recebe o simulador técnico imersivo da Delumo como uma etapa da trilha. A pontuação da prática entra no histórico do colaborador e conta para a conclusão do curso e o certificado.</p></SectionHeading>
    <div className="pd-imm-grid">
      <div className="pd-imm-media tp_fade_anim">
        <LoopVideo src="/apresentacao/atacadao-vr.mp4" poster="/apresentacao/atacadao-vr-poster.jpg" label="Simulador de segurança do Atacadão das Baterias em uso com óculos de realidade virtual"/>
        <img src="/apresentacao/atacadao-vr-foto.jpg" alt="Colaborador testa o simulador com óculos Meta Quest e controles, no escritório do Atacadão das Baterias" width="900" height="1600" loading="lazy"/>
      </div>
      <div className="pd-imm-copy">
        <figure className="pd-imm-screen tp_fade_anim"><img src="/apresentacao/atacadao-menu.jpg" alt="Menu do Simulador de Segurança do Atacadão das Baterias, com nome do colaborador e as opções VR, Webcam e PC" width="1536" height="730" loading="lazy"/><figcaption><strong>Simulador de Segurança na Oficina</strong> · Atacadão das Baterias, unidade da Incerti Automotivos. EPI, extintores, incêndio, produtos químicos, troca de óleo, garantia e troca de bateria: o colaborador completa todas as estações para liberar o certificado.</figcaption></figure>
        <ul className="pd-imm-points">{immersivePoints.map(([icon, title, text]) => <li key={title}><PIcon name={icon} size={24}/><div><h3>{title}</h3><p>{text}</p></div></li>)}</ul>
        <div className="pd-modes"><p>Um treinamento, três formas de jogar</p><ul>{immersiveModes.map(([icon, title, text]) => <li key={title}><PIcon name={icon} size={24}/><strong>{title}</strong><span>{text}</span></li>)}</ul></div>
        <p className="pd-imm-note">Compatível com pacotes SCORM 1.2 e 2004: simuladores e conteúdos interativos entram na trilha, e a conclusão e a nota são registradas na plataforma.</p>
        <a className="text-link" href="/solucoes/imersao">Conheça as experiências imersivas da Delumo <ArrowUpRight size={18}/></a>
      </div>
    </div>
  </div></section>;
}

export function PlataformaRecursos() {
  return <section className="section pd-features" aria-labelledby="pd-features-title"><div className="container">
    <SectionHeading light label="BENEFÍCIOS DA PLATAFORMA" title={<span id="pd-features-title">Tudo para treinar<br/><em>em um só lugar.</em></span>}><p>Recursos pensados para quem aprende, para quem acompanha e para a empresa que quer resultado. Cada recurso pode ser ligado ou desligado conforme a necessidade.</p></SectionHeading>
    <div className="pd-feature-groups">{featureGroups.map(group => <div key={group.title} className="pd-feature-group tp_fade_anim"><h3>{group.title}</h3><ul>{group.items.map(([icon, title, text]) => <li key={title}><PIcon name={icon}/><div><h4>{title}</h4><p>{text}</p></div></li>)}</ul></div>)}</div>
  </div></section>;
}

export function PlataformaIncerti() {
  return <section className="section pd-case" aria-labelledby="pd-case-title"><div className="container">
    <SectionHeading label="NA PRÁTICA · INCERTI AUTOMOTIVOS" title={<span id="pd-case-title">Conhecimento técnico<br/><em>que move o negócio.</em></span>}><p>Na Incerti Automotivos e no Atacadão das Baterias, a plataforma reúne a formação técnica em baterias, garantia, lubrificantes, RH e segurança do trabalho, com os vídeos da própria empresa.</p></SectionHeading>
    <dl className="pd-facts">{incertiFacts.map(([value, label]) => <div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}</dl>
    <div className="pd-screens">
      <div className="pd-browser-grid">{incertiScreens.map(screen => <figure key={screen.image} className="pd-browser tp_fade_anim"><span className="pd-browser-bar" aria-hidden="true"><i/><i/><i/></span><img src={screen.image} alt={screen.alt} width="1600" height="1000" loading="lazy"/><figcaption>{screen.caption}</figcaption></figure>)}</div>
      <div className="pd-phones tp_fade_anim" aria-label="A plataforma no celular">{phoneScreens.map(screen => <figure key={screen.image} className="pd-phone"><img src={screen.image} alt={screen.alt} width="780" height="1688" loading="lazy"/></figure>)}<p>No celular, a barra de navegação fica embaixo, ao alcance do polegar.</p></div>
    </div>
  </div></section>;
}

export function PlataformaFaq() {
  return <section className="section faq-section pd-faq"><div className="container faq-layout"><div><p className="eyebrow">PERGUNTAS FREQUENTES</p><h2>Dúvidas sobre a plataforma</h2><Action href={plataformaWhatsapp} external secondary>Fale com a Equipe Delumo</Action></div><div className="faq-list">{plataformaFaq.map(([question, answer], i) => <details key={question}><summary><small>0{i + 1}</small><h3>{question}</h3><Plus size={20}/></summary><p>{answer}</p></details>)}</div></div></section>;
}

export function PlataformaCTA() {
  return <section className="contact-cta pd-cta"><div className="container"><p className="eyebrow">PLATAFORMA DE TREINAMENTOS DELUMO</p><h2>Vamos treinar<br/><em>a sua equipe?</em></h2><Action href={plataformaWhatsapp} external>Agendar uma demonstração</Action><p className="pd-cta-note">Mostramos a plataforma funcionando, com a sua marca, e o simulador imersivo.</p></div></section>;
}

/** Banner da página inicial do site. */
export function PlataformaBanner() {
  return <section className="pd-banner" aria-labelledby="pd-banner-title"><div className="container pd-banner-grid">
    <div className="pd-banner-copy">
      <p className="eyebrow"><span/>NOVO · PLATAFORMA DE TREINAMENTOS DELUMO</p>
      <h2 id="pd-banner-title">Aprende. Pratica.<br/><em>Comprova.</em></h2>
      <p>Cursos, provas interativas, trilhas gamificadas e a prática no simulador técnico imersivo, com o certificado no fim. Profissionais prontos em menos tempo, com qualidade comprovada.</p>
      <FormulaChips compact/>
      <Action href="/plataformadelumo">Conheça a plataforma</Action>
    </div>
    <a className="pd-banner-visual" href="/plataformadelumo" aria-label="Conheça a Plataforma de Treinamentos Delumo">
      <span className="pd-browser"><span className="pd-browser-bar" aria-hidden="true"><i/><i/><i/></span><img src="/media/plataforma/home-catalogo.webp" alt="" width="1600" height="1000" loading="lazy"/></span>
      <span className="pd-phone pd-banner-phone"><img src="/media/plataforma/celular-trilha.webp" alt="" width="780" height="1688" loading="lazy"/></span>
      <span className="pd-banner-sim"><img src="/apresentacao/atacadao-oficina.jpg" alt="" width="1600" height="746" loading="lazy"/><small>Simulador imersivo</small></span>
    </a>
  </div></section>;
}
