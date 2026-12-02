"use client";

import React, { useEffect, useRef } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { captureTrackingParams } from "@/lib/utm";
import { trackPageView } from "@/lib/tracking";

const DEFAULT_META_PIXEL_ID = "1588570222874753";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim();
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID?.trim();
const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim();
const META_PIXEL_ID =
  process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || DEFAULT_META_PIXEL_ID;

export function TrackingScripts() {
  const pathname = usePathname();
  const isInitialLoad = useRef(true);

  useEffect(() => {
    captureTrackingParams();

    // O primeiro PageView é disparado pelo snippet inicial do Meta Pixel;
    // navegações subsequentes disparam via mudança de rota SPA.
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      return;
    }

    trackPageView();
  }, [pathname]);

  const primaryGtagId = GA4_ID || GOOGLE_ADS_ID;

  return (
    <>
      {/* Google Tag Manager */}
      {GTM_ID && (
        <Script
          id="bodincision-gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
      )}

      {/* Google Analytics 4 / Google Ads via gtag.js */}
      {primaryGtagId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${primaryGtagId}`}
            strategy="afterInteractive"
          />
          <Script
            id="bodincision-gtag"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
${GA4_ID ? `gtag('config', '${GA4_ID}', { anonymize_ip: true });` : ""}
${GOOGLE_ADS_ID ? `gtag('config', '${GOOGLE_ADS_ID}');` : ""}`,
            }}
          />
        </>
      )}

      {/* Meta Pixel (sem envio automático de PII) */}
      {META_PIXEL_ID && (
        <Script
          id="bodincision-meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`,
          }}
        />
      )}
    </>
  );
}
