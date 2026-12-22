import Script from 'next/script';

/**
 * Free privacy-friendly analytics loader:
 * - Cloudflare Web Analytics (zero-cookie, free)
 * - Yandex Metrica (free, essential for Russia & Central Asia B2B)
 * - Google Analytics 4 (free)
 * Each script loads only when its public env var is configured.
 */
export function Analytics() {
  const cfToken = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN;
  const ymId = process.env.NEXT_PUBLIC_YANDEX_METRICA_ID;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <>
      {cfToken && (
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={JSON.stringify({token: cfToken})}
          strategy="afterInteractive"
        />
      )}

      {ymId && (
        <Script id="yandex-metrica" strategy="afterInteractive">
          {`
            (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
            m[i].l=1*new Date();
            for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
            k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
            (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
            ym(${Number(ymId)}, "init", {
              clickmap:true,
              trackLinks:true,
              accurateTrackBounce:true,
              webvisor:true
            });
          `}
        </Script>
      )}

      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');
            `}
          </Script>
        </>
      )}
    </>
  );
}
