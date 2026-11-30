/* CAOS country-based language defaults. Manual dropdown choices always take precedence. */
(()=> {
  const MANUAL_KEY="caos-language-manual";
  const COUNTRY_KEY="caos-geo-country";
  const CHECKED_KEY="caos-geo-checked-at";
  const TTL=7*24*60*60*1000;
  const COUNTRY_LANG={
    pt:"BR PT AO MZ CV GW ST TL",
    en:"US GB IE AU NZ CA ZA NG GH KE UG TZ ZM ZW BW NA MW LS SZ JM TT BB BS BZ GY FJ PG AG BM DM GD KN LC VC GM LR MT MH FM NR PW PH WS SB SS TO TV",
    es:"AR BO CL CO CR CU DO EC SV GQ GT HN MX NI PA PY PE PR UY VE",
    fr:"FR MC LU SN CI CD CM MG HT NE BF ML TG BJ GA CG SC CF TD GN RW BI VU MU",
    de:"DE AT CH LI",
    it:"IT SM VA",
    zh:"CN TW SG",
    ja:"JP",
    ru:"RU BY KZ KG TJ",
    nl:"NL BE SR AW CW SX BQ",
    pl:"PL",
    ko:"KR KP",
    ar:"DZ BH KM DJ EG IQ JO KW LB LY MR MA OM PS QA SA SO SD SY TN AE YE",
    hi:"IN",
    tr:"TR CY"
  };
  const countryLanguage={};
  Object.entries(COUNTRY_LANG).forEach(([lang,countries])=>{
    countries.split(/\s+/).forEach(country=>{countryLanguage[country]=lang});
  });
  const get=key=>{try{return localStorage.getItem(key)}catch(_){return null}};
  const put=(key,value)=>{try{localStorage.setItem(key,value)}catch(_){}};
  const select=document.querySelector("#language, #caos-language, #lang");
  if(select){
    select.addEventListener("change",event=>{
      if(!event.caosAuto) put(MANUAL_KEY,select.value);
    });
  }
  const apply=lang=>{
    const selected=Object.prototype.hasOwnProperty.call(COUNTRY_LANG,lang)?lang:"en";
    window.CAOS_GEO_LANGUAGE=selected;
    document.documentElement.lang=selected==="pt"?"pt-BR":selected==="zh"?"zh-CN":selected;
    document.documentElement.dir=selected==="ar"?"rtl":"ltr";
    const target=document.querySelector("#language, #caos-language, #lang");
    if(!target || !Array.from(target.options||[]).some(option=>option.value===selected)) return;
    target.value=selected;
    const event=new Event("change",{bubbles:true});
    event.caosAuto=true;
    target.dispatchEvent(event);
  };
  const manual=get(MANUAL_KEY);
  if(manual){apply(manual);return;}
  apply("en");
  const cached=get(COUNTRY_KEY),checked=Number(get(CHECKED_KEY)||0);
  if(cached && Date.now()-checked<TTL){apply(countryLanguage[cached]||"en");return;}
  fetch("https://ipapi.co/json/",{headers:{Accept:"application/json"},cache:"no-store"})
    .then(response=>{if(!response.ok)throw new Error("Geolocation unavailable");return response.json()})
    .then(data=>{
      const country=String(data.country_code||"").toUpperCase();
      if(!/^[A-Z]{2}$/.test(country))throw new Error("Invalid country response");
      put(COUNTRY_KEY,country);
      put(CHECKED_KEY,String(Date.now()));
      apply(countryLanguage[country]||"en");
    })
    .catch(()=>{/* English remains the default if geolocation is unavailable. */});
})();