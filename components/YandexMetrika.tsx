import Script from "next/script";

export default function YandexMetrika() {
  return (
    <>
      <Script id="yandex-metrika" strategy="lazyOnload">
        {`
          // Preview copies must not report into the live counter.
          if (/(^|\\.)govietstay\\.com$/.test(location.hostname)) {
          (function(m,e,t,r,i,k,a){
              m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
              m[i].l=1*new Date();
              for (var j = 0; j < document.scripts.length; j++) {
                  if (document.scripts[j].src === r) { return; }
              }
              k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
          })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=112457261', 'ym');

          ym(112457261, 'init', {
              ssr:true,
              webvisor:true,
              clickmap:true,
              ecommerce:"dataLayer",
              referrer: document.referrer,
              url: location.href,
              accurateTrackBounce:true,
              trackLinks:true
          });
          }
        `}
      </Script>

      <noscript>
        <div>
          <img
            src="https://mc.yandex.ru/watch/112457261"
            style={{ position: "absolute", left: "-9999px" }}
            alt=""
          />
        </div>
      </noscript>
    </>
  );
}
