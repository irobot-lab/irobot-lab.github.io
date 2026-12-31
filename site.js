{
const E=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),A=(u,t)=>`<a href="${E(u)}">${t}</a>`;
const row=p=>`<li><div><h3>${E(p.title)}</h3><p class="sub">${E(p.authors)}</p><p><i>${E(p.venue)}</i>${p.detail?' '+E(p.detail):''}, ${p.year}</p>${p.note?`<p class="note">${E(p.note)}</p>`:''}<p class="links">${p.doi?A('https://doi.org/'+p.doi,'DOI'):''}${p.project?A(p.project,'Project page'):''}${p.video?A('https://www.youtube.com/watch?v='+p.video,'Video'):''}</p></div>${p.clip?`<video src="video/${p.img}.mp4" poster="img/${p.img}.jpg" muted loop playsinline preload="none" aria-hidden="true"></video>`:p.img?`<img src="img/${p.img}.jpg" alt="" loading="lazy">`:''}</li>`;
const list=a=>'<ul class="pubs">'+a.map(row).join('')+'</ul>';
const box=document.getElementById('news'),all=document.getElementById('all');
const item=n=>`<li><span class="sub">${E(n.date)}</span><div><p>${E(n.text).replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,'<a href="$2">$1</a>')}</p>${n.sub?`<p class="sub">${E(n.sub)}</p>`:''}</div></li>`,ul=a=>'<ul class="news">'+a.map(item).join('')+'</ul>';
const nums=(id,a,lang)=>{const e=document.getElementById(id);if(e)e.innerHTML=`<ol reversed class="nums" style="margin:0;padding:0;list-style:none"${lang?` lang="${lang}"`:''}>`+a.map((p,i)=>`<li><span class="sub">${a.length-i}</span><div><h3>${E(p.title)}</h3><p class="sub">${E(p.authors)}</p><p>${E(p.detail)}</p>${p.url?`<p>${A(p.url,'Project page')}</p>`:''}</div></li>`).join('')+'</ol>'};
nums('conf',conferences);nums('patint',patentsInternational);nums('patkr',patentsKorea,'ko');
if(box)box.innerHTML=ul(news.slice(0,7))+(news.length>7?'<details><summary>Older news</summary>'+ul(news.slice(7))+'</details>':'');
if(all)all.innerHTML=[...new Set(publications.map(p=>p.year))].map(y=>`<h2 class="y">${y}</h2>`+list(publications.filter(p=>p.year===y))).join('');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const see=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{rootMargin:'100px'});document.querySelectorAll('video').forEach(v=>{v.muted=true;see.observe(v)})}
}
// 외부 사이트와 PDF 링크는 새 창(탭)에서 엽니다. 새로 추가한 링크에도 자동으로 적용됩니다.
document.querySelectorAll('a[href]').forEach(a=>{if(/^https?:$/.test(a.protocol)&&(a.host!==location.host||/\.pdf$/i.test(a.pathname))){a.target='_blank';a.rel='noopener'}});
// 방문 기록: 접속한 페이지와 들어온 경로를 기록기(Cloudflare)로 보냅니다.
if(/^(irobot-lab\.github\.io|irobot\.dongguk\.edu)$/.test(location.hostname))try{let id='';try{id=localStorage.getItem('irobot_visitor_id')||'';if(!id){id=crypto.randomUUID();localStorage.setItem('irobot_visitor_id',id)}}catch(e){}navigator.sendBeacon('https://irobot-visitor-logger.limsc-dgu-2022.workers.dev/',JSON.stringify({page:location.pathname,referrer:document.referrer,id}))}catch(e){}
