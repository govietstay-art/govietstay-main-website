// Loads Noto Serif KR without blocking first paint. A plain
// <link rel="stylesheet" precedence> is render-blocking (Lighthouse mobile:
// ~1.2s render delay on /ko). media="print" downloads it at low priority; the
// inline script switches it to "all" once loaded. Headings use the fallback
// serif until then (font-display: swap). next/font was tried and was slower:
// it pulled ~15 Korean font files before the hero image.
const HREF = "https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@600;700&display=swap";
const SWAP = `(function(){var l=document.getElementById("ko-serif-font");if(!l)return;function on(){l.media="all"}if(l.sheet)on();else l.addEventListener("load",on)})();`;

export default function KoreanSerifFont() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link id="ko-serif-font" rel="stylesheet" href={HREF} media="print" />
      <script dangerouslySetInnerHTML={{ __html: SWAP }} />
      <noscript><link rel="stylesheet" href={HREF} /></noscript>
    </>
  );
}
