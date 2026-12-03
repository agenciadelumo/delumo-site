'use client';

import { useEffect, useRef, useState } from 'react';
import { Play, X } from 'lucide-react';

/** Vídeo hospedado no próprio site: capa com o botão do site e o player nativo só depois do clique. */
export function PlataformaVideo({ src, poster, title, duration }: { src: string; poster: string; title: string; duration: string }) {
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => { if (playing) video.current?.play().catch(() => {}); }, [playing]);
  return <div className="video-player pd-video">{playing
    ? <><video ref={video} src={src} poster={poster} controls playsInline preload="auto" aria-label={title}/><button className="video-close icon-button" onClick={() => setPlaying(false)} aria-label={`Fechar vídeo: ${title}`} title="Fechar vídeo"><X size={18}/></button></>
    : <button className="video-cover" onClick={() => setPlaying(true)} aria-label={`Reproduzir vídeo: ${title} (${duration}, com som)`}><img src={poster} alt="" width="1280" height="720"/><span className="play-button"><Play size={26} fill="currentColor"/></span><span className="video-caption">{title}<span>{duration} · com som</span></span></button>}
  </div>;
}

/** Vídeo curto em loop, sem som (prévia do simulador). Respeita quem pediu menos movimento. */
export function LoopVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !reduce.matches) el.play().catch(() => {});
      else el.pause();
    }, { threshold: .25 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <video ref={ref} className="pd-loop" src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label}/>;
}
