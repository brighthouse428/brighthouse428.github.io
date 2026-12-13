(()=>{
"use strict";
const D=window.PORTFOLIO_DATA;
const params=new URLSearchParams(location.search);
const work=D.video.find(x=>x.slug===params.get("id"));
let lang="ko";try{lang=localStorage.getItem("khw-language")==="en"?"en":"ko"}catch{}
const tr=x=>typeof x==="string"?x:(x?.[lang]||x?.ko||"");
const el=id=>document.getElementById(id);
function render(){
 document.documentElement.lang=lang;
 document.querySelectorAll("[data-t]").forEach(n=>n.textContent=D.labels[lang][n.dataset.t]||"");
 if(!work){el("workTitle").textContent=lang==="ko"?"작품을 찾을 수 없습니다.":"Project not found.";return}
 document.title=tr(work.title)+" — Kang Hyun Woo";
 el("workTitle").textContent=tr(work.title);
 el("workMeta").textContent=[work.year,tr(work.role)].filter(Boolean).join(" / ");
 const video=el("workVideo");video.replaceChildren();
 if(work.youtubeId && ["holy-garden","time-again"].includes(work.slug) && /^[a-zA-Z0-9_-]{11}$/.test(work.youtubeId)){
  const wrap=document.createElement("div");wrap.className="work-video";
  const iframe=document.createElement("iframe");iframe.src="https://www.youtube-nocookie.com/embed/"+work.youtubeId;iframe.title=tr(work.title);iframe.loading="lazy";iframe.allowFullscreen=true;iframe.allow="encrypted-media;picture-in-picture;fullscreen";wrap.append(iframe);video.append(wrap);
 }
 const acts=el("workActions");acts.replaceChildren();
 if(work.url){const a=document.createElement("a");a.href=work.url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=D.labels[lang].projectOriginal+" ↗";acts.append(a)}
 el("workNote").textContent=work.url?D.labels[lang].projectArchiveNote:"";
 el("workBack").textContent=lang==="ko"?"← Media Art로 돌아가기":"← Back to Media Art";
}
for(const langKey of ["ko","en"])el(langKey+"Btn").addEventListener("click",()=>{lang=langKey;try{localStorage.setItem("khw-language",lang)}catch{}render()});
render();
})();