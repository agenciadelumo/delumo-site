"use client"
import { useEffect } from "react"

// Garante a rolagem até a âncora (#slug) depois que a página monta.
// Necessário porque o fallback de carregamento (loading.tsx) pode fazer o navegador
// tentar rolar antes de a seção existir no DOM. O scroll-margin-top da seção é respeitado.
const ScrollToHash = () => {
   useEffect(() => {
      const id = decodeURIComponent(window.location.hash.slice(1))
      if (!id) return
      const scroll = () => document.getElementById(id)?.scrollIntoView({ block: "start" })
      const frame = requestAnimationFrame(scroll)
      // Repete após imagens/animações ajustarem o layout
      const timer = window.setTimeout(scroll, 400)
      return () => {
         cancelAnimationFrame(frame)
         window.clearTimeout(timer)
      }
   }, [])
   return null
}

export default ScrollToHash
