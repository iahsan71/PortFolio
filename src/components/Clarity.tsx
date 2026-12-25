import Script from "next/script";

// Microsoft Clarity. Cookies are on, except for visitors whose time zone is in Europe (a safe
// stand-in for EEA, UK and Switzerland), where it runs cookieless. Live site only.
const SNIPPET = `(function(w,d){
  if(w.location.hostname!=="www.ahsanafzal.com")return;
  var tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
  var eu=!tz||/^(Europe|Arctic)[/]|^Atlantic[/](Azores|Canary|Faroe|Madeira|Reykjavik)$|^Asia[/](Nicosia|Famagusta)$/.test(tz);
  w.clarity=w.clarity||function(){(w.clarity.q=w.clarity.q||[]).push(arguments)};
  w.clarity("consentv2",{ad_Storage:"denied",analytics_Storage:eu?"denied":"granted"});
  function later(f){var done=false;function go(){if(done)return;done=true;["pointerdown","keydown","scroll","touchstart"].forEach(function(e){w.removeEventListener(e,go)});f()}
  ["pointerdown","keydown","scroll","touchstart"].forEach(function(e){w.addEventListener(e,go,{passive:true,once:true})});
  function arm(){setTimeout(go,3500)}d.readyState==="complete"?arm():w.addEventListener("load",arm)}
  later(function(){var t=d.createElement("script");t.async=true;t.src="https://www.clarity.ms/tag/zsxe62j96z"; d.head.appendChild(t)});
})(window,document);`;

export function Clarity() {
  return (
    <Script id="ms-clarity" strategy="afterInteractive">
      {SNIPPET}
    </Script>
  );
}
