// Owner opt-out from Google Analytics and Clarity. `?notrack=1` turns it on, `?notrack=0` off.
// Stored in localStorage, plus a cookie so one visit covers every ahsanafzal.com site.
export const OPTED_OUT = `function optedOut(w,d){
    var m=/[?&]notrack=([01])(?=&|$)/.exec(w.location.search),v=m&&m[1];
    if(v){
      try{if(v==="1")w.localStorage.setItem("notrack","1");else w.localStorage.removeItem("notrack")}catch(e){}
      try{d.cookie="notrack=1; domain=.ahsanafzal.com; path=/; max-age="+(v==="1"?31536000:0)+"; SameSite=Lax; Secure"}catch(e){}
      return v==="1";
    }
    try{if(w.localStorage.getItem("notrack")==="1")return true}catch(e){}
    try{return /(^|; )notrack=1(;|$)/.test(d.cookie)}catch(e){return false}
  }`;
