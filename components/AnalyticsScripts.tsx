import React from 'react';
import Script from 'next/script';

const GA4_ID_REGEX = /^G-[A-Z0-9]{4,20}$/i;
const CLARITY_ID_REGEX = /^[a-z0-9]{6,20}$/i;

/**
 * Loads Google Analytics 4 and Microsoft Clarity only when valid public
 * measurement IDs are configured via environment variables.
 * Uses afterInteractive strategy to avoid impacting LCP/INP.
 */
export default function AnalyticsScripts() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? '';
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID?.trim() ?? '';

  const validGa = GA4_ID_REGEX.test(gaId) ? gaId : '';
  const validClarity = CLARITY_ID_REGEX.test(clarityId) ? clarityId : '';

  if (!validGa && !validClarity) {
    return null;
  }

  return (
    <>
      {validGa && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
              validGa
            )}`}
            strategy="afterInteractive"
          />
          <Script id="nest-ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${validGa}', { anonymize_ip: true });`}
          </Script>
        </>
      )}

      {validClarity && (
        <Script id="nest-clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${validClarity}");`}
        </Script>
      )}
    </>
  );
}
