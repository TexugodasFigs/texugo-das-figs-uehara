import {trafficSource} from './traffic-source.js';
import {upgradeOffers} from './offers.js';
const siteRoot=new URL('../',import.meta.url),assetBase=new URL('assets/',import.meta.url).href;
const backend=['localhost','127.0.0.1'].includes(location.hostname)?location.origin:'https://srv2056230.hstgr.cloud';
const params=new URLSearchParams(location.search);
const origin=location.pathname.includes('/tiktok/')||params.get('origem')==='tiktok'?'tiktok':location.pathname.includes('uehara')||params.get('origem')==='uehara'?'uehara':'principal';
function storePage(path){const url=new URL(path,backend);url.searchParams.set('origem',origin);const source=trafficSource();if(source!=='unknown')url.searchParams.set('canal',source);return url;}
if(params.get('pagina')){const page=params.get('pagina'),id=params.get('pedido');const url=storePage(page==='pedido'&&/^[a-f0-9-]{36}$/.test(id||'')?'/pedido/'+id:page==='recuperar'?'/recuperar':'/');url.hash=location.hash;location.replace(url.href);await new Promise(()=>{});}
const storefrontHomes={principal:'https://texugodasfigs.github.io/texugo-das-figs/',uehara:'https://texugodasfigs.github.io/texugo-das-figs-uehara/',tiktok:'https://texugodasfigs.github.io/texugo-das-figs/tiktok/'};
if(location.hostname==='srv2056230.hstgr.cloud'&&location.pathname==='/'){const target=new URL(storefrontHomes[origin]);const source=trafficSource();if(source!=='unknown')target.searchParams.set('canal',source);target.hash=location.hash;location.replace(target.href);await new Promise(()=>{});}
let visit=null;
if(navigator.doNotTrack!=='1'&&!navigator.globalPrivacyControl){try{visit=sessionStorage.getItem('texugo-visit');if(!/^[a-f0-9-]{36}$/i.test(visit||'')){visit=crypto.randomUUID();sessionStorage.setItem('texugo-visit',visit);}void fetch(backend+'/api/visits',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify({session:visit,origin,trafficSource:origin==='tiktok'?'tiktok':trafficSource(),page:'home'})}).catch(()=>{});}catch{}}
function paymentUrl(id,sound,offerFrom){const sku=id==='ultimate'?'combo-sonoro':id==='classic'?'premium':id+(sound?'-som':'');const url=storePage('/checkout');url.searchParams.set('pack',sku);url.searchParams.set('etapa','pagamento');if(offerFrom)url.searchParams.set('oferta',offerFrom);if(visit)url.hash=new URLSearchParams({visita:visit}).toString();return url.href;}
const catalog=await fetch(new URL('catalog.json',import.meta.url)).then(r=>r.json());
for(const p of catalog)p.previews=p.previews.map(src=>new URL('.'+src,siteRoot).href);
const deliveryFor=()=>({channels:[],groups:[]});
const money=v=>(v/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const map={safadezas:['head-safadezas.webp','#8010d0'],respostas:['head-respostas.webp','#008f80'],anime:['head-anime.webp','#1236c4'],eleicoes:['head-eleicoes-v2.webp','#c00016'],cantadas:['head-cantadas.webp','#ff278a'],futebol:['head-futebol-v2.webp','#0cb83e'],'league-of-legends':['head-league-of-legends.webp','#5383ff'],'divas-pop':['head-divas-pop-v2.webp','#f51dde'],gym:['head-gym-v2.webp','#ecf5ff'],trabalho:['head-trabalho.webp','#00bfff']};
const ids=['safadezas','respostas','anime','cantadas','futebol','divas-pop','league-of-legends','gym','trabalho','eleicoes'], soundIds=['respostas','safadezas','anime'];
const normalTotal=catalog.filter(p=>p.id!=='premium').reduce((s,p)=>s+p.normalCount,0),soundTotal=soundIds.reduce((s,id)=>s+catalog.find(p=>p.id===id).soundCount,0);
const quantity=(p,sound=false)=>'+ de '+(p.normalCount+(sound?p.soundCount:0))+' figurinhas';
const soundQuantity=p=>'+ de '+p.soundCount+' com som';
function face(id,sound=false,large=false){const special=!map[id],asset=special?(sound?'premium-ultimate-neon-headphones.webp':'premium-classic.webp'):map[id][0];return `<span class="mascot ${special?'standard '+id:id} ${large?'detail-mascot':''}"><span class="face">${id==='ultimate'?'<img class="icon-backplate" src="'+(assetBase+asset)+'" alt="" aria-hidden="true">':''}<img src="${assetBase+asset}" alt="Texugo ${special?(sound?'Combo Sonoro com fone de ouvido':'Combo Clássico'):catalog.find(p=>p.id===id)?.title}"></span></span>`;}
function premium(id,title,amount,sound){return `<a class="premium ${id}" style="--accent:${sound?'#174abf':'#e8edf0'}" href="#pack/${id}/${sound?'som':'normal'}">${face(id,sound)}<div class="premium-copy"><span class="premium-title">${title}</span><span class="premium-subtitle">${sound?'Todas as figurinhas normais + todas com som':'Todas as figurinhas normais'}</span><div class="premium-bottom"><span class="quantity">+ de ${sound?900:normalTotal} figurinhas</span><span class="premium-price">${money(amount)}</span></div><small class="premium-breakdown">+ de ${normalTotal} normais${sound?' · + de '+soundTotal+' com som':''}</small></div>${icon(sound?'headphones':'headphones-off')}</a>`;}
function variants(p){return `<div class="variant-choices" style="--accent:${map[p.id][1]}"><a class="variant" href="#pack/${p.id}/normal">${icon('headphones-off')}<span><strong>Normais</strong><small>${quantity(p)} · ${money(990)}</small></span><span class="choice-arrow">›</span></a><a class="variant" href="#pack/${p.id}/som">${icon('headphones')}<span><strong>Normais + com som</strong><small>${quantity(p,true)} · ${money(1490)}</small><small>${soundQuantity(p)}</small></span><span class="choice-arrow">›</span></a></div>`;}
const outlineColors={...Object.fromEntries(Object.entries(map).map(([id,value])=>[id,value[1]])),classic:'#e8edf0',ultimate:'#174abf'};
document.body.insertAdjacentHTML('beforeend',`<svg class="effect-definitions" aria-hidden="true" width="0" height="0"><defs><filter id="ultimate-backplate" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="6" result="expanded"/><feMorphology in="expanded" operator="erode" radius="6" result="solid"/><feFlood flood-color="#0d1016"/><feComposite in2="solid" operator="in"/></filter><linearGradient id="ultimate-colors" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#a020ff"/><stop offset="48%" stop-color="#6b35ff"/><stop offset="100%" stop-color="#176aff"/></linearGradient>${Object.entries(outlineColors).map(([id,color])=>`<filter id="head-edge-${id}" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.1" result="expanded"/><feFlood flood-color="${color}" result="tint"/><feComposite in="tint" in2="expanded" operator="in" result="border"/><feGaussianBlur in="border" stdDeviation="1.7" result="halo"/><feMerge><feMergeNode in="halo"/><feMergeNode in="border"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`).join('')}</defs></svg>`);

document.querySelector('#premiums').innerHTML=premium('ultimate','Combo Sonoro',2490,true)+premium('classic','Combo Clássico',1990,false);
document.querySelector('#topics').innerHTML=ids.map(id=>{const p=catalog.find(p=>p.id===id),sound=soundIds.includes(id);return `<article class="topic" style="--accent:${map[id][1]}" data-topic="${id}"><div class="theme-tile"><${sound?'button':'a'} class="theme-button" ${sound?`data-expand="${id}" aria-expanded="false" aria-controls="variants-${id}"`:`href="#pack/${id}/normal"`}>${face(id)}<span class="name">${p.title}</span><span class="theme-count">${quantity(p,sound)}</span><span class="from"><span class="from-label">A partir de apenas</span><strong>${money(990)}</strong></span>${sound?'<span class="expand-indicator">⌄</span>':''}</${sound?'button':'a'}><a class="topic-preview" href="#previas/${id}" aria-label="Ver prévias de ${p.title}"><span aria-hidden="true">▷</span> Ver prévias</a></div>${sound?`<div class="variants" id="variants-${id}" inert><div class="variants-inner">${variants(p)}</div></div>`:''}</article>`;}).join('');
const home=document.querySelector('#home'),detail=document.querySelector('#detail'),dialog=document.querySelector('#dialog'),message=document.querySelector('#message');
function modal(title,text){message.innerHTML=`<h2>${title}</h2><p>${text}</p><a class="button help-button" href="https://wa.me/5588992367356" target="_blank" rel="noopener noreferrer">Abrir atendimento no WhatsApp</a><button class="button buy" data-dismiss>Continuar explorando</button>`;dialog.showModal();}
function security(){return `<aside class="security">${icon('shield')}<div><strong>Compra segura pelo Mercado Pago</strong><p>Pagamento único, sem mensalidade. Seu acesso será liberado após a confirmação do pagamento.</p></div></aside>`;}
function soundInstructions(){return `<aside class="sound-instructions"><div class="instruction-heading">${icon('headphones')}<h2>Como receber suas figurinhas com som</h2></div><ol><li><strong>Entre no grupo do pacote.</strong><span>Use o botão de acesso após a confirmação do pagamento.</span></li><li><strong>Aguarde um administrador.</strong><span>Ele enviará o histórico do grupo para você receber as figurinhas com som. Só entrar no grupo não carrega o acervo anterior.</span></li><li><strong>Receba e aproveite.</strong><span>Quando o histórico chegar, abra as figurinhas e toque no som para ouvir.</span></li></ol><p class="delivery-time">Esse envio é feito pelo administrador e pode levar alguns minutos durante o atendimento. Atendemos todos os dias, das 9h às 22h (horário de Brasília).</p></aside>`;}
function samples(p){return p.previews.slice(0,6).map((src,i)=>`<figure class="sample ${src.includes('/safadezas/')?'adult-preview':''}">${src.endsWith('.mp4')?`<video controls muted playsinline preload="metadata" src="${src}" aria-label="Prévia ${i+1} de ${esc(p.title)}"></video>`:`<img src="${src}" alt="Prévia ${i+1} de ${esc(p.title)}" loading="lazy">`}<figcaption>${esc(p.title)} · prévia ${i+1}</figcaption></figure>`).join('');}
function selection(id,format){const premium=id==='classic'||id==='ultimate',p=premium?catalog[0]:catalog.find(x=>x.id===id);if(!p)throw Error('Produto desconhecido');const sound=id==='ultimate'||!premium&&format==='som';const delivery=deliveryFor(id,sound?'som':'normal');return {id,p,premium,sound,delivery,title:id==='ultimate'?'Combo Sonoro':id==='classic'?'Combo Clássico':p.title,amount:premium?(sound?2490:1990):(sound?1490:990),format:sound?'som':'normal'};}
function breakdown(s){if(s.id==='ultimate')return `<div class="detail-count">+ de 900 figurinhas no total</div><p class="count-breakdown"><strong>+ de ${normalTotal} figurinhas normais</strong><span>+</span><strong>+ de ${soundTotal} figurinhas com som</strong></p>`;if(s.id==='classic')return `<div class="detail-count">+ de ${normalTotal} figurinhas normais</div>`;return `<div class="detail-count">${quantity(s.p,s.sound)}</div><p class="count-breakdown">+ de ${s.p.normalCount} normais${s.sound?' · '+soundQuantity(s.p):''}</p>`;}
function gallery(s){return `<section class="gallery-section"><span class="eyebrow">CONHEÇA O ACERVO</span><h2>Veja algumas prévias</h2><p>Estas são as figurinhas normais do pacote, com as mesmas prévias da loja atual.</p><div class="gallery">${samples(s.p)}</div>${s.sound?'<div class="sound-empty"><span class="format-tag">'+icon('headphones')+'PRÉVIAS COM SOM</span><p>As prévias com som serão adicionadas em breve. Confira acima algumas figurinhas normais incluídas na compra.</p></div>':''}</section>`;}

function skuFor(s){return s.id==='ultimate'?'combo-sonoro':s.id==='classic'?'premium':s.id+(s.sound?'-som':'');}
function offerProduct(s){return {id:skuFor(s),uiId:s.id,format:s.format,title:s.title,soundEnabled:s.sound,amountCents:s.amount};}
function offerPage(current){
 const products=[...catalog.filter(p=>p.id!=='premium').map(p=>offerProduct(selection(p.id,'normal'))),...soundIds.map(id=>offerProduct(selection(id,'som'))),offerProduct(selection('classic','normal')),offerProduct(selection('ultimate','som'))];
 const offers=upgradeOffers(offerProduct(current),products);
 return `<a class="back" href="#pack/${current.id}/${current.format}">Voltar ao pacote</a><section class="upgrade-section"><span class="eyebrow">ANTES DE ESCOLHER</span><h1>${current.id==='classic'?'Por mais '+money(offers[0].extraCents)+', suas conversas também ganham som.':'Já escolheu suas figurinhas? Veja o que mais você pode levar.'}</h1><p class="upgrade-intro">Uma única compra. Escolha a opção que mais combina com suas conversas.</p><div class="upgrade-picked"><span>Sua escolha inicial<strong>${esc(current.title)}${current.premium?'':' · '+(current.sound?'Normais + com som':'Normais')}</strong></span><span class="upgrade-picked-price"><b>${money(current.amount)}</b><a href="${esc(paymentUrl(current.id,current.sound))}">Continuar sem alterar</a></span></div><div class="upgrade-options">${offers.map(o=>{const complete=o.id==='combo-sonoro',classic=o.id==='premium',detail=selection(o.uiId,o.format);return `<article class="upgrade-card ${complete?'complete':classic?'classic':'category'}"><span class="upgrade-badge">${complete?'ACERVO COMPLETO':classic?'TODAS AS NORMAIS':'SEU PACOTE COM SOM'}</span><h2>${esc(o.title)}${complete||classic?'':' com som'}</h2><p>${complete?'Todas as figurinhas normais + todas com som. Mais de 900 figurinhas para suas conversas.':classic?'Mais de 820 figurinhas normais de todas as categorias.':quantity(detail.p,true)+', incluindo '+soundQuantity(detail.p).toLowerCase()+'.'}</p><strong class="upgrade-extra">Por mais ${money(o.extraCents)}</strong><span class="upgrade-total">Total da compra: ${money(o.amountCents)}</span><a class="button buy" href="${esc(paymentUrl(o.uiId,o.soundEnabled,skuFor(current)))}">${complete?'Quero todas as figurinhas':classic?'Quero todas as normais':'Quero '+esc(o.title)+' com som'} · ${money(o.amountCents)}</a></article>`;}).join('')}</div><a class="button upgrade-keep" href="${esc(paymentUrl(current.id,current.sound))}">Continuar com ${esc(current.title)}${current.premium?'':current.sound?' · Normais + com som':' · Normais'} · ${money(current.amount)}</a><p class="upgrade-note">Você paga somente o valor total da opção escolhida, uma única vez. Nos grupos com som, entre e aguarde o administrador enviar o histórico.</p></section>${security()}`;
}

function route(){home.querySelectorAll('video').forEach(v=>v.pause());detail.querySelectorAll('video').forEach(v=>v.pause());const parts=location.hash.slice(1).split('/').filter(Boolean);if(!parts.length||parts[0]==='packs'){home.hidden=false;detail.hidden=true;document.title='Texugo das Figs · Escolha seu pacote de figurinhas';return;}home.hidden=true;detail.hidden=false;
 if(parts[0]==='meus-acessos'||parts[0]==='acessos'){location.assign(storePage('/recuperar').href);return;}
 if(parts[0]==='comprar'){let chosen;try{chosen=selection(parts[1],parts[2]);}catch{location.hash='';return;}if(chosen.id==='ultimate'){location.assign(paymentUrl(chosen.id,true));return;}detail.innerHTML=offerPage(chosen);document.title='Uma escolha que vale mais · Texugo das Figs';scrollTo(0,0);detail.setAttribute('tabindex','-1');detail.focus({preventScroll:true});return;}

 if(parts[0]==='previas'){const packs=parts[1]?[catalog.find(p=>p.id===parts[1])].filter(Boolean):catalog.filter(p=>p.id!=='premium');detail.innerHTML=`<a href="#" class="back">‹ Voltar aos pacotes</a><div class="preview-page-head"><span class="eyebrow">ANTES DE ESCOLHER</span><h1>${parts[1]?'Prévias de '+esc(packs[0]?.title||'figurinhas'):'Encontre seu pacote favorito.'}</h1><p>Explore as figurinhas normais. Depois, escolha sua versão.</p></div>${packs.map(p=>`<section class="gallery-section" data-preview-pack="${p.id}"><h2>${esc(p.title)}</h2><div class="gallery">${samples(p)}</div>${soundIds.includes(p.id)?`<div class="format-selection"><h3>Qual versão você prefere?</h3>${variants(p)}</div>`:`<a class="button buy" href="#pack/${p.id}/normal">Conhecer ${esc(p.title)} · ${money(990)}</a>`}</section>`).join('')}${security()}`;}
 else {let s;try{s=selection(parts[1],parts[2]);}catch{location.hash='';return;}document.title=s.title+' · Texugo das Figs';if(parts[0]==='pack'){const accent=map[s.id]?.[1]||(s.sound?'#174abf':'#e8edf0');detail.innerHTML=`<a href="#" class="back">‹ Voltar aos pacotes de figurinhas</a><section class="detail-offer" style="--accent:${accent}">${face(s.id,s.sound,true)}<div class="detail-copy"><span class="format-tag">${icon(s.sound?'headphones':'headphones-off')}${s.sound?'NORMAIS + COM SOM':'FIGURINHAS NORMAIS'}</span><h1>${esc(s.title)}</h1>${breakdown(s)}<p class="exclusive">Um acervo exclusivo de figurinhas por apenas</p><div class="hero-price"><span>R$</span> ${(s.amount/100).toFixed(2).replace('.',',')}</div><p class="offer-includes">${s.sound?'Figurinhas normais nos canais + figurinhas com som nos grupos.':'Figurinhas normais nos canais do WhatsApp, em uma única compra.'}</p><div class="actions"><a class="button buy" href="#comprar/${s.id}/${s.format}">Quero este ${s.premium?'combo':'pacote de figurinhas'} · ${money(s.amount)}</a><button class="button help-button" data-info="help">Atendimento via WhatsApp</button></div></div></section>${s.sound?soundInstructions():''}${gallery(s)}${soundIds.includes(s.id)?`<section class="format-selection"><h2>Escolha sua versão</h2>${variants(s.p)}</section>`:''}${security()}`;}else{location.hash='';return;}}
 scrollTo(0,0);detail.setAttribute('tabindex','-1');detail.focus({preventScroll:true});}
document.addEventListener('click',e=>{const exp=e.target.closest('[data-expand]');if(exp){const item=exp.closest('.topic'),willOpen=!item.classList.contains('open');document.querySelectorAll('.topic.open').forEach(x=>{x.classList.remove('open');x.querySelector('[data-expand]').setAttribute('aria-expanded','false');x.querySelector('.variants').inert=true;});if(willOpen){item.classList.add('open');exp.setAttribute('aria-expanded','true');item.querySelector('.variants').inert=false;}return;}if(e.target.closest('[data-info]'))modal('Atendimento do Texugo das Figs','Os grupos com som precisam do envio do histórico pelo administrador. Após entrar, aguarde alguns minutos durante o horário de atendimento.');if(e.target.closest('[data-dismiss],.close'))dialog.close();});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
addEventListener('hashchange',route);route();

// Existing store previews only; no TikTok connection or payment behavior.
function initPreviewReel(){
  const reel=document.querySelector('.preview-reel');
  if(!reel)return;
  const track=reel.querySelector('.reel-track');
  const clips=[['respostas','rp03'],['safadezas','sf3'],['respostas','rp02'],['respostas','rp01'],['safadezas','sf1'],['anime','anm03'],['respostas','rp07'],['respostas','rp06'],['safadezas','sf2'],['anime','anm04'],['safadezas','sf5'],['safadezas','sf6']];
  const selection=clips.map(([id,clip])=>{const p=catalog.find(pack=>pack.id===id);const src=p.previews.find(path=>path.endsWith('/'+clip+'-20261013.mp4'));return src?{id,src}:null;}).filter(Boolean);
  const group=(duplicate=false)=>`<div class="reel-group" ${duplicate?'aria-hidden="true"':''}>${selection.map(({id,src})=>{
    const p=catalog.find(pack=>pack.id===id);
    return `<button class="reel-card" data-reel-topic="${id}" style="--accent:${map[id][1]}" aria-label="Escolher ${p.title} pelas prévias" ${duplicate?'tabindex="-1"':''}>
      <span class="reel-media ${src.includes('/safadezas/')?'adult-preview':''}">${src.endsWith('.mp4')?`<video data-reel-src="${src}" autoplay loop muted playsinline preload="none" aria-hidden="true" tabindex="-1"></video>`:`<img src="${src}" alt="" loading="lazy">`}</span>
      <span class="reel-caption">${p.title}</span>
    </button>`;
  }).join('')}</div>`;
  track.innerHTML=group()+group(true);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const lazyVideos=new IntersectionObserver(entries=>{
    for(const entry of entries){
      const video=entry.target;
      if(entry.isIntersecting&&!home.hidden&&!document.hidden){
        if(!video.getAttribute('src'))video.src=video.dataset.reelSrc;
        video.muted=true;
        if(!reduced.matches)video.play().catch(()=>{});
      }else video.pause();
    }
  },{root:reel,threshold:.05});
  reel.querySelectorAll('video').forEach(video=>lazyVideos.observe(video));
  new IntersectionObserver(entries=>{
    reel.classList.toggle('is-offscreen',!entries[0].isIntersecting);
  },{threshold:.01}).observe(reel);
  reel.addEventListener('pointerdown',()=>reel.classList.add('is-interacting'));
  reel.addEventListener('pointerleave',()=>reel.classList.remove('is-interacting'));
  reel.addEventListener('pointercancel',()=>reel.classList.remove('is-interacting'));
  document.addEventListener('visibilitychange',()=>{
    reel.classList.toggle('is-hidden',document.hidden);
    if(document.hidden)reel.querySelectorAll('video').forEach(video=>video.pause());
    else reel.querySelectorAll('video').forEach(video=>{lazyVideos.unobserve(video);lazyVideos.observe(video);});
  });
  reel.addEventListener('click',event=>{
    const card=event.target.closest('[data-reel-topic]');
    if(!card)return;
    const id=card.dataset.reelTopic;
    document.querySelectorAll('.topic').forEach(topic=>{
      const chosen=topic.dataset.topic===id;
      topic.classList.toggle('selected',chosen);
      const expand=topic.querySelector('[data-expand]');
      if(expand){
        topic.classList.toggle('open',chosen);
        expand.setAttribute('aria-expanded',String(chosen));
        topic.querySelector('.variants').inert=!chosen;
      }
    });
    const topic=document.querySelector(`[data-topic="${id}"]`);
    topic.querySelector('.theme-button').focus({preventScroll:true});
    topic.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'center'});
  });
}
initPreviewReel();
