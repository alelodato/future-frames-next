"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { useCookieConsent } from "@/components/CookieConsentProvider";

const TRUSTPILOT_URL = "https://www.trustpilot.com/review/futureframes.it";

// TrustBox "Review Collector" di Trustpilot (piano gratuito). Lo script esterno si carica solo dopo il consenso ai cookie.
export default function TrustpilotReviewCollector() {
  const { consent } = useCookieConsent();
  const widgetRef = useRef(null);

  // Nelle navigazioni interne lo script è già caricato: il widget va inizializzato a mano.
  useEffect(() => {
    if (consent === "accepted" && window.Trustpilot && widgetRef.current) {
      window.Trustpilot.loadFromElement(widgetRef.current, true);
    }
  }, [consent]);

  if (consent !== "accepted") {
    return (
      <a
        href={TRUSTPILOT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 rounded-xl border border-[#00b67a]/30 bg-[#00b67a]/10 px-5 py-3.5 font-montserrat text-xs uppercase tracking-[0.2em] text-white transition hover:bg-[#00b67a]/20"
      >
        <i className="fa-solid fa-star text-[#00b67a]" />
        Lascia una recensione su Trustpilot
      </a>
    );
  }

  return (
    <>
      <Script
        src="https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js"
        strategy="lazyOnload"
        onLoad={() => window.Trustpilot?.loadFromElement(widgetRef.current, true)}
      />
      <div
        ref={widgetRef}
        className="trustpilot-widget rounded-xl bg-white py-2"
        data-locale="it-IT"
        data-template-id="56278e9abfbbba0bdcd568bc"
        data-businessunit-id="6975fd1a72b660659ede73f6"
        data-style-height="52px"
        data-style-width="100%"
      >
        <a href={TRUSTPILOT_URL} target="_blank" rel="noopener">
          Trustpilot
        </a>
      </div>
    </>
  );
}
