"use client"
import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { asset } from "@/lib/paths"

import thumb from "@/assets/img/zambon/edison_video.jpg"

interface EdisonVideoProps {
   className?: string
   salDirection?: string
}

// Vídeo institucional: Edison Zambon, sócio-proprietário, apresenta a Zambon Contabilidade
const EdisonVideo = ({ className = "about__content-video", salDirection = "slide-right" }: EdisonVideoProps) => {
   const [open, setOpen] = useState(false)
   const videoRef = useRef<HTMLVideoElement>(null)

   useEffect(() => {
      if (!open) return
      const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false) }
      document.addEventListener("keydown", onKey)
      document.body.style.overflow = "hidden"
      videoRef.current?.play().catch(() => {})
      return () => {
         document.removeEventListener("keydown", onKey)
         document.body.style.overflow = ""
      }
   }, [open])

   return (
      <>
         <div className={className} data-sal={salDirection} data-sal-duration="700" data-sal-delay="100">
            <Image src={thumb} alt="Edison Zambon, sócio-proprietário da Zambon Contabilidade" style={{ objectFit: "cover" }} />
            <button type="button" onClick={() => setOpen(true)} className="popup-video video__icon" aria-label="Assistir ao vídeo de apresentação com Edison Zambon">
               <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M15.5 8.1341C16.1667 8.519 16.1667 9.48125 15.5 9.86615L2 17.6604C1.33333 18.0453 0.499999 17.5642 0.499999 16.7944L0.5 1.20589C0.5 0.436092 1.33333 -0.0450328 2 0.339867L15.5 8.1341Z" fill="currentColor" />
               </svg>
            </button>
         </div>
         {open && (
            <div className="zb-video-modal" role="dialog" aria-modal="true" aria-label="Vídeo: Edison Zambon apresenta a Zambon Contabilidade" onClick={() => setOpen(false)}>
               <div className="zb-video-modal__inner" onClick={(e) => e.stopPropagation()}>
                  <button type="button" className="zb-video-modal__close" onClick={() => setOpen(false)} aria-label="Fechar vídeo">×</button>
                  <video ref={videoRef} src={asset("/videos/edison-zambon.mp4")} poster={asset("/videos/edison-zambon-poster.jpg")} controls playsInline preload="none" />
               </div>
            </div>
         )}
      </>
   )
}

export default EdisonVideo
