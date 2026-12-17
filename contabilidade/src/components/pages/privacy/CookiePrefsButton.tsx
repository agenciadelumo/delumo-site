"use client"
import { hasTracking } from "@/lib/tracking";
import { reopenConsent } from "@/components/common/Analytics";

// Reabre o banner de cookies (só existe quando há medição configurada).
const CookiePrefsButton = () => {
   if (!hasTracking) return null;
   return (
      <p>
         Para rever a sua escolha agora,{" "}
         <button type="button" className="zb-legal__btn" onClick={reopenConsent}>abra as preferências de cookies</button>.
      </p>
   );
};

export default CookiePrefsButton;
