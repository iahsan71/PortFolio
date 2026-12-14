import Script from "next/script";

// Microsoft Clarity in cookieless mode: consent is declared denied before the tag loads,
// so it sets no cookies. Loaded on the production host only.
const SNIPPET = `(function(w,d){
  if(w.location.hostname!=="www.ahsanafzal.com")return;
  w.clarity=w.clarity||function(){(w.clarity.q=w.clarity.q||[]).push(arguments)};
  w.clarity("consentv2",{ad_Storage:"denied",analytics_Storage:"denied"});
  var t=d.createElement("script");t.async=1;t.src="https://www.clarity.ms/tag/zsw4caxmq5?ref=bwt";
  d.head.appendChild(t);
})(window,document);`;

export function Clarity() {
  return (
    <Script id="ms-clarity" strategy="afterInteractive">
      {SNIPPET}
    </Script>
  );
}
