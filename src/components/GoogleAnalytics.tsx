import Script from "next/script";
import { GA_ID } from "../lib/ga";

// Loaded once, on the live site only, with consent defaults set before the tag.
const SNIPPET = `(function(w,d){
  if(w.location.hostname!=="www.ahsanafzal.com")return;
  w.dataLayer=w.dataLayer||[];
  w.gtag=function(){w.dataLayer.push(arguments)};
  w.gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"granted"});
  w.gtag("consent","default",{analytics_storage:"denied",region:["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB","CH"]});
  w.gtag("js",new Date());
  var o={cookie_domain:"ahsanafzal.com"};
  var u=new URL(w.location.href);
  ["q","token","email","github","portfolio","context","username"].forEach(function(k){u.searchParams.delete(k)});
  if(u.href!==w.location.href)o.page_location=u.href;
  w.gtag("config","${GA_ID}",o);
  (w.gaPending||[]).forEach(function(e){w.gtag("event",e[0],e[1])});
  w.gaPending=[];
  function later(f){var done=false;function go(){if(done)return;done=true;["pointerdown","keydown","scroll","touchstart"].forEach(function(e){w.removeEventListener(e,go)});f()}
  ["pointerdown","keydown","scroll","touchstart"].forEach(function(e){w.addEventListener(e,go,{passive:true,once:true})});
  function arm(){setTimeout(go,3500)}d.readyState==="complete"?arm():w.addEventListener("load",arm)}
  later(function(){var t=d.createElement("script");t.async=true;t.src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"; d.head.appendChild(t)});
})(window,document);`;

export function GoogleAnalytics() {
  return (
    <Script id="ga4" strategy="afterInteractive">
      {SNIPPET}
    </Script>
  );
}
