import Image from "next/image"

import logo from "@/assets/img/logo/logo.png"

const LoadingUI = () => {
   return (
      <div
         role="status"
         aria-live="polite"
         style={{ minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "20px", padding: "3rem" }}
      >
         <Image src={logo} alt="Zambon Contabilidade" style={{ width: "180px", height: "auto" }} priority />
         <span style={{ fontWeight: 600, color: "var(--tg-theme-secondary)" }}>Carregando...</span>
      </div>
   )
}

export default LoadingUI
