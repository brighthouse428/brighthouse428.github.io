(()=>{
"use strict";
const D=window.PORTFOLIO_DATA; if(!D)return;
const one=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
let lang="ko";try{lang=localStorage.getItem("khw-language")==="en"?"en":"ko"}catch{}
const tr=x=>typeof x==="string"?x:(x?.[lang]||x?.ko||"");
const e=x=>String(x??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const link=(url,text,cls="")=>url?'<a class="'+cls+'" href="'+e(url)+'" target="_blank" rel="noopener noreferrer">'+e(text)+' ↗</a>':"";
function record(item,extra=false){let name=tr(item.title), date=item.year||"", sub=item.project||item.type||"",copy=extra?'<p>'+e(tr(item.description))+'</p>':"";return '<div class="record '+(extra?"record-extended":"")+'"><time>'+e(date)+'</time><div><h3>'+e(name)+'</h3>'+copy+'</div><p>'+e(sub)+'</p>'+(item.url||item.link?'<a href="'+e(item.url||item.link)+'" target="_blank" rel="noopener noreferrer" aria-label="'+e(name)+' — '+e(D.labels[lang].external)+'">↗</a>':'<span class="no-link">—</span>')+'</div>'}
function renderMusic(){
let root=one("#musicProjects"); if(!root)return;
root.innerHTML=D.music.projects.map(m=>'<article class="music-project"><div class="music-visual '+(!m.image?"fallback":"")+'">'+(m.image?'<img src="'+e(m.image)+'" alt="'+e(tr(m.title))+' — music category archive photo" loading="lazy">':"")+'</div><div class="music-info"><p class="micro">'+e(tr(m.label))+'</p><h2>'+e(tr(m.title))+'</h2><p>'+e(tr(m.description))+'</p>'+(m.isInternal?'<a class="underlink" href="'+e(m.url)+'">'+e(lang==="ko"?(m.id==="space"?"우주의상실 EPK":"브라이트하우스 EPK"):(m.id==="space"?"SPACE BOUTIQUE EPK":"BRIGHT HOUSE EPK"))+' ↗</a>':link(m.url,D.labels[lang].external,"underlink"))+'<h3 class="music-heading">'+e(D.labels[lang].discography)+'</h3><div class="record-list">'+m.releases.map(r=>record(r)).join("")+'</div></div></article>').join("");
const releaseTitles=new Set([...D.music.projects.flatMap(m=>m.releases||[]),...D.music.archive].flatMap(r=>[tr(r.title).trim().toLocaleLowerCase(),typeof r.title==="object"?String(r.title.en||"").trim().toLocaleLowerCase():""]).filter(Boolean));
const liveOnly=D.music.performance.filter(x=>!releaseTitles.has(tr(x.title).trim().toLocaleLowerCase()));
const p=one("#musicPerformances");if(p)p.innerHTML=liveOnly.map(x=>{
  const extra=(x.extraLinks||[]).map(a=>link(a.url,tr(a.label),"music-extra-link")).join(" ");
  return '<div class="record"><time>'+e(x.year)+'</time><div><h3>'+e(tr(x.title))+'</h3>'+extra+'</div><p>'+e(tr(x.description))+'</p>'+(x.link?'<a href="'+e(x.link)+'" target="_blank" rel="noopener noreferrer" aria-label="'+e(tr(x.title))+' — '+e(D.labels[lang].external)+'">↗</a>':'<span class="no-link">—</span>')+'</div>';
}).join("");
const a=one("#albumArchive");if(a)a.innerHTML=D.music.archive.map(x=>record({...x,project:tr(x.project)})).join("");
}
function videoEmbed(media,button){const id=media.video;if(!/^[\w-]{11}$/.test(id))return;const frame=document.createElement("iframe");frame.src="https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1";frame.allow="accelerometer;autoplay;encrypted-media;gyroscope;picture-in-picture;web-share";frame.allowFullscreen=true;frame.title=tr(media.title);frame.style.cssText="width:100%;height:100%;min-height:300px;border:0;position:absolute;inset:0";button.parentNode.appendChild(frame);button.remove()}

const imageChunkCache=new Map();
async function loadChunkedImage(key,count){
  if(imageChunkCache.has(key))return imageChunkCache.get(key);
  const promise=(async()=>{
    const chunkPaths=Array.from({length:count},(_,i)=>"assets/media/dancing-parts/part"+String(i+1).padStart(2,"0")+".txt");
    const texts=await Promise.all(chunkPaths.map(async path=>{const r=await fetch(path);if(!r.ok)throw Error("Image part unavailable: "+path);return r.text()}));
    const binary=atob(texts.join(""));
    const bytes=new Uint8Array(binary.length);
    for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
    return URL.createObjectURL(new Blob([bytes],{type:"image/png"}));
  })();
  imageChunkCache.set(key,promise);
  return promise;
}
function renderMedia(){
  const holder=one("#mediaWorks");if(!holder)return;
  holder.innerHTML=D.media.map((m,i)=>{
    const title=tr(m.title);
    const alt=e(tr(m.imageAlt)||title);
    const visual=m.image?'<img loading="lazy" src="'+e(m.image)+'" alt="'+alt+'">':m.imageChunks?'<img class="chunked-image" data-chunk-count="'+m.imageChunks+'" data-chunk-key="'+e(m.id)+'" alt="'+alt+'">':'<span class="cover-title">'+e(title)+'</span>';
    const videoButton=m.video&&!m.videoUrl?'<button type="button" class="video-play" data-id="'+e(m.id)+'">'+e(m.id==="drawing"?D.labels[lang].watchPerformance:D.labels[lang].workWatch)+' ▶</button>':"";
    const youtubeLink=m.videoUrl?link(m.videoUrl,m.id==="drawing"?D.labels[lang].watchPerformance:D.labels[lang].workWatch,"media-text-link"):"";
    const detailLinks=(m.links||[]).map(v=>link(v.url,tr(v.label),"media-text-link")).join("");
    return '<article class="media-card"><div class="media-cover">'+visual+'</div><div class="media-item-number">'+String(i+1).padStart(2,"0")+'</div><h3>'+e(title)+'</h3><p class="meta">'+e(m.year)+' / '+e(tr(m.role))+'</p><p class="desc">'+e(tr(m.desc))+'</p><div class="link-row">'+youtubeLink+detailLinks+videoButton+'</div></article>';
  }).join("");
  all(".chunked-image").forEach(img=>{
    loadChunkedImage(img.dataset.chunkKey,Number(img.dataset.chunkCount)).then(src=>{if(img.isConnected)img.src=src}).catch(()=>{img.alt+=" — image unavailable";img.classList.add("image-load-failed")});
  });
  all(".video-play").forEach(b=>b.addEventListener("click",()=>{
    const m=D.media.find(x=>x.id===b.dataset.id);if(!m)return;
    const cover=b.closest(".media-card").querySelector(".media-cover");
    cover.replaceChildren();cover.style.padding="0";cover.style.background="#000";cover.style.aspectRatio="16/9";cover.style.height="auto";
    const iframe=document.createElement("iframe");
    iframe.src="https://www.youtube-nocookie.com/embed/"+encodeURIComponent(m.video)+"?autoplay=1";
    iframe.title=tr(m.title);iframe.allow="autoplay;encrypted-media;picture-in-picture";iframe.allowFullscreen=true;
    iframe.style.cssText="width:100%;height:100%;min-height:270px;aspect-ratio:16/9;border:0;display:block";
    cover.appendChild(iframe);b.remove();
  }));
  const exhibits=one("#exhibitionRecords");
  if(exhibits)exhibits.innerHTML=(D.exhibitions||[]).map(x=>
    '<div class="record exhibition-entry"><time>'+e(x.year)+'</time><div><h3>'+e(tr(x.title))+'</h3><p class="exhibition-place">'+e(tr(x.venue))+(x.date?' · '+e(x.date):"")+'</p><div class="exhibition-links">'+(x.links||[]).map(v=>link(v.url,tr(v.label))).join("")+'</div></div></div>'
  ).join("");
  
const list=one("#videoWorks");
if(list){
  list.innerHTML=D.video.map(x=>{
    const name=e(tr(x.title));
    const workUrl=x.url||("work.html?id="+encodeURIComponent(x.slug));
    const preview=x.slug==="holy-garden";
    const hasVideo=preview&&x.youtubeId&&/^[a-zA-Z0-9_-]{11}$/.test(x.youtubeId);
    const movie=hasVideo?'<div class="video-art-preview"><button type="button" class="video-art-play" data-youtube="'+e(x.youtubeId)+'" aria-label="'+e(D.labels[lang].playVideoHere)+' — '+name+'"><img src="'+e(x.preview)+'" loading="lazy" alt=""><span class="video-art-play-symbol" aria-hidden="true">▶</span></button></div>':'';
    return '<article class="video-art-compact"><div class="record"><time>'+e(x.year)+'</time><div><h3>'+name+'</h3>'+(preview?'<span class="inline-video-label">'+e(hasVideo?D.labels[lang].playVideoHere:D.labels[lang].projectDetails)+'</span>':'')+'</div><p>'+e(tr(x.role))+'</p><a href="'+e(workUrl)+'" target="_blank" rel="noopener noreferrer" aria-label="'+name+' — '+e(D.labels[lang].projectDetails)+'">↗</a></div>'+movie+'</article>';
  }).join("");
  all(".video-art-play").forEach(button=>button.addEventListener("click",()=>{
    const id=button.dataset.youtube;if(!/^[a-zA-Z0-9_-]{11}$/.test(id))return;
    const iframe=document.createElement("iframe");
    iframe.src="https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1";
    iframe.title=button.getAttribute("aria-label")||"Video art";
    iframe.allow="autoplay;encrypted-media;picture-in-picture;fullscreen";
    iframe.allowFullscreen=true;iframe.loading="lazy";
    button.replaceWith(iframe);
  }));
}

}
function renderVj(){const root=one("#vjRecords");if(!root)return;const years=Array.from(new Set(D.vj.map(x=>x.year))).sort((a,b)=>b-a);root.innerHTML=years.map(y=>'<h3 class="vj-year">'+y+'</h3><div class="record-list">'+D.vj.filter(x=>x.year===y).map(x=>'<div class="record vj-record"><span class="date">'+e(x.date)+'</span><h3>'+e(tr(x.title))+'</h3><span class="venue">'+e(tr(x.loc))+'</span><span class="role">'+e(tr(x.role))+'</span></div>').join("")+'</div>').join("")}
function localize(){document.documentElement.lang=lang;all("[data-t]").forEach(el=>{let val=D.labels[lang][el.dataset.t];if(typeof val==="string"){if(val.includes("<br>"))el.innerHTML=val;else el.textContent=val}});one("#koBtn")?.setAttribute("aria-pressed",String(lang==="ko"));one("#enBtn")?.setAttribute("aria-pressed",String(lang==="en"));renderMusic();renderMedia();renderVj()}
function choose(l){lang=l;try{localStorage.setItem("khw-language",l)}catch{}localize()}
one("#koBtn")?.addEventListener("click",()=>choose("ko"));one("#enBtn")?.addEventListener("click",()=>choose("en"));one("#year").textContent=new Date().getFullYear();one("#menuBtn")?.addEventListener("click",()=>{const nav=one("#mainNav"),open=nav.classList.toggle("open");one("#menuBtn").setAttribute("aria-expanded",String(open))});all("#mainNav a").forEach(a=>a.addEventListener("click",()=>one("#mainNav").classList.remove("open")));localize();
})();