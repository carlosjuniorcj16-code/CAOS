/* CAOS country-based language default. Manual dropdown choices always take precedence. */
(()=> {
  const MANUAL_KEY="caos-language-manual";
  const COUNTRY_KEY="caos-geo-country";
  const CHECKED_KEY="caos-geo-checked-at";
  const TTL=7*24*60*60*1000;
  const get=(key)=>{try{return localStorage.getItem(key)}catch(_){return null}};
  const put=(key,value)=>{try{localStorage.setItem(key,value)}catch(_){}};
  const manual=get(MANUAL_KEY);
  const select=document.querySelector("#language, #caos-language, #lang");
  if(select){
    select.addEventListener("change",event=>{
      if(!event.caosAuto) put(MANUAL_KEY,select.value);
    });
  }

  const apply=(lang)=>{
    if(get(MANUAL_KEY)) return;
    window.CAOS_GEO_LANGUAGE=lang;
    const target=document.querySelector("#language, #caos-language, #lang");
    if(!target) return;
    if(!Array.from(target.options||[]).some(option=>option.value===lang)) return;
    target.value=lang;
    const event=new Event("change",{bubbles:true});
    event.caosAuto=true;
    target.dispatchEvent(event);
    document.documentElement.lang=lang==="pt"?"pt-BR":lang;
  };

  if(manual){
    if(select && Array.from(select.options||[]).some(option=>option.value===manual)){
      select.value=manual;
      const event=new Event("change",{bubbles:true});
      event.caosAuto=true;
      select.dispatchEvent(event);
      document.documentElement.lang=manual==="pt"?"pt-BR":manual;
    }
    return;
  }

  const cached=get(COUNTRY_KEY),checked=Number(get(CHECKED_KEY)||0);
  if(cached && Date.now()-checked<TTL){
    if(cached==="BR") apply("pt");
    else if(cached==="US") apply("en");
    return;
  }

  fetch("https://ipapi.co/json/",{headers:{Accept:"application/json"},cache:"no-store"})
    .then(response=>{if(!response.ok) throw new Error("Geolocation unavailable");return response.json()})
    .then(data=>{
      const country=String(data.country_code||"").toUpperCase();
      if(!/^[A-Z]{2}$/.test(country)) throw new Error("Invalid country response");
      put(COUNTRY_KEY,country);
      put(CHECKED_KEY,String(Date.now()));
      if(country==="BR") apply("pt");
      else if(country==="US") apply("en");
    })
    .catch(()=>{/* Keep the site's normal language when geolocation is unavailable. */});
})();