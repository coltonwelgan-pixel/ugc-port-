(() => {
'use strict';
const d=window.PORTFOLIO, $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
function add(p,...nodes){p.append(...nodes);return p}
function link(href,txt,cls,external=false){const a=el('a',cls,txt);a.href=href;if(external){a.target='_blank';a.rel='noopener noreferrer'}return a}
function img(src,alt=''){const i=el('img');i.src=src;i.alt=alt;i.loading='lazy';return i}
function btn(t,cls){const b=el('button',cls,t);b.type='button';return b}
$$('[data-views]').forEach(n=>n.textContent=d.views);$$('[data-brands-count]').forEach(n=>n.textContent=d.brandsCount);$('#year').textContent=new Date().getFullYear();
const nav=$('#navlinks'),toggle=$('.menu-toggle');function closeNav(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.querySelector('span').textContent='+'}toggle.addEventListener('click',()=>{if(nav.classList.contains('open'))closeNav();else{nav.classList.add('open');toggle.setAttribute('aria-expanded','true');toggle.querySelector('span').textContent='−'}});$$('a',nav).forEach(a=>a.addEventListener('click',closeNav));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open'))closeNav()});
const dialog=$('#media-dialog'),mb=$('#media-body'),mf=$('#media-fallback'),mt=$('#media-title');let focused=null;
function openDialog(title,node,fall,trigger){focused=trigger;mt.textContent=title;mb.replaceChildren(node);mf.replaceChildren();if(fall)mf.append(fall);dialog.showModal();$('.close',dialog).focus()}
function title(v,i){return v.brand?(v.title&&v.title!=='Client creative'?v.brand+' — '+v.title:v.brand):v.title&&v.title!=='Client creative'?v.title:(v.type==='performance'?'Performance':'Organic')+' creative '+(i+1)}
function openVideo(v,i,trigger){if(v.vimeo){const f=el('iframe');f.src='https://player.vimeo.com/video/'+encodeURIComponent(v.vimeo)+'?title=0&byline=0&portrait=0&playsinline=1&autoplay=1';f.title=title(v,i);f.allow='autoplay; fullscreen; picture-in-picture; encrypted-media';f.allowFullscreen=true;openDialog(title(v,i),f,add(el('span'),el('span','','If playback is restricted, '),link('https://vimeo.com/'+v.vimeo,'watch on Vimeo ↗','',true)),trigger)}else if(v.src){const p=el('video');p.src=v.src;p.controls=true;p.autoplay=true;p.playsInline=true;p.preload='metadata';if(v.poster)p.poster=v.poster;p.setAttribute('aria-label',title(v,i));openDialog(title(v,i),p,link(v.src,'Open video directly ↗','',true),trigger);p.play().catch(()=>{})}}
function openProof(c,trigger){openDialog(c.brand+' analytics',img(c.proof,c.proofAlt),null,trigger)}
$('.close',dialog).addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>{mb.replaceChildren();mf.replaceChildren();focused?.focus();focused=null});
$$('[data-personal-video]').forEach(b=>b.addEventListener('click',()=>openVideo(d.personalVideos[0],0,b)));
function proof(c){const b=btn('','proof-button');b.setAttribute('aria-label','View '+c.brand+' analytics screenshot');add(b,img(c.proof,''),el('span','','View analytics ↗'));b.addEventListener('click',()=>openProof(c,b));return b}
if($('#home-cases'))d.cases.forEach(c=>{const card=el('article','case-preview');const t=add(el('div'),el('h3','',c.brand),el('p','case-type',c.type),el('strong','case-stat',c.views),el('span','case-label','Organic views'),link('work.html#'+c.id,'Full case study ↗','text-link'));add(card,t,proof(c));$('#home-cases').append(card)});
if($('#case-grid'))d.cases.forEach(c=>{const card=el('article','case-full-item');card.id=c.id;const copy=add(el('div'),el('h3','',c.brand),el('p','case-type',c.type+' · '+c.date),el('h4','','The objective'),el('p','',c.objective),el('h4','','What I made'),el('p','',c.strategy));const metrics=add(el('div'),el('strong','case-stat',c.views),el('span','case-label','Total organic views'),el('strong','case-stat',c.followers),el('span','case-label','Followers '+c.period));add(card,copy,metrics,proof(c));$('#case-grid').append(card)});
if($('#brand-groups'))d.brandGroups.forEach(g=>{const s=el('article','brand-group'),list=el('div','brand-list');g.brands.forEach(b=>list.append(b.caseId?link('#'+b.caseId,b.name,'brand-name'):el('span','brand-name',b.name)));add(s,el('h3','',g.name),list);$('#brand-groups').append(s)});
if($('#video-grid')){
const filters=[['all','All work'],['performance','Performance ads'],['organic','Organic content']];let active=location.hash==='#performance'?'performance':location.hash==='#organic'?'organic':'all';
const buttons=filters.map(([value,label])=>{const b=btn(label);b.dataset.filter=value;b.addEventListener('click',()=>{active=value;render()});$('#work-filters').append(b);return b});
function render(){
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===active)));
  const videos=d.videos.filter(v=>active==='all'||v.type===active);
  const grid=$('#video-grid');grid.replaceChildren();
  videos.forEach(v=>{
    const i=d.videos.indexOf(v),label=title(v,i);
    const item=el('article','video-item'),frame=el('div','video-frame');
    // Use the original video player, not a screenshot of an earlier embed.
    // Each video is loaded without autoplay; native controls and fullscreen remain available.
    if(v.vimeo){
      const player=el('iframe');
      player.src='https://player.vimeo.com/video/'+encodeURIComponent(v.vimeo)+'?title=0&byline=0&portrait=0&playsinline=1&autoplay=0&autopause=1';
      player.title=label;player.loading='lazy';
      player.allow='autoplay; fullscreen; picture-in-picture; encrypted-media';
      player.allowFullscreen=true;player.referrerPolicy='strict-origin-when-cross-origin';
      frame.append(player);
    }else if(v.src){
      const player=el('video');player.src=v.src;player.controls=true;
      player.playsInline=true;player.preload='metadata';if(v.poster)player.poster=v.poster;
      player.setAttribute('aria-label',label);frame.append(player);
    }
    const info=add(el('div','video-caption'),add(el('div'),el('strong','',label),el('small','',v.type==='performance'?'Performance creative':'Organic content')));
    if(v.vimeo)info.append(link('https://vimeo.com/'+v.vimeo,'Vimeo ↗','',true));
    else if(v.src)info.append(link(v.src,'Open ↗','',true));
    add(item,frame,info);grid.append(item);
  });
  $('#work-count').textContent=videos.length+' video'+(videos.length!==1?'s':'');
  $('#work-empty').hidden=videos.length!==0;
}
render();if(location.hash==='#performance'||location.hash==='#organic')requestAnimationFrame(()=>$('#portfolio').scrollIntoView({block:'start'}));
}
const form=$('#project-form');if(form)form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const f=new FormData(form);const body=['Name: '+f.get('name'),'Company: '+f.get('company'),'Email: '+f.get('email'),'Website: '+(f.get('website')||'Not provided'),'Service: '+f.get('service'),'','Project details:',f.get('details')].join('\n');window.location.href='mailto:'+d.email+'?subject='+encodeURIComponent('Creative project — '+f.get('company'))+'&body='+encodeURIComponent(body);$('#form-note').textContent='Your email should open with the details. Nothing has been sent yet.'});
})();
