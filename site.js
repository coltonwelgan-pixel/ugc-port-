(() => {
  'use strict';
  const data=window.PORTFOLIO;
  const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
  const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
  const add=(p,...kids)=>{p.append(...kids);return p;};
  const link=(url,text,cls)=>{const a=el('a',cls,text);a.href=url;return a;};
  const image=(src,alt)=>{const i=el('img');i.src=src;i.alt=alt;i.loading='lazy';return i;};
  const external=(url,text,cls)=>{const a=link(url,text,cls);a.target='_blank';a.rel='noopener noreferrer';return a;};
  const button=(txt,cls)=>{const b=el('button',cls,txt);b.type='button';return b;};
  $$('[data-views]').forEach(n=>n.textContent=data.views);
  $$('[data-brands-count]').forEach(n=>n.textContent=data.brandsCount);
  $$('.email-link').forEach(n=>{n.href='mailto:'+data.email;n.textContent=data.email+' ↗';});
  $('#year').textContent=new Date().getFullYear();
  const toggle=$('.menu-toggle'),nav=$('#navlinks');
  function closeMenu(){toggle.setAttribute('aria-expanded','false');toggle.querySelector('span').textContent='+';nav.classList.remove('open');}
  toggle.addEventListener('click',()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');toggle.setAttribute('aria-expanded','true');toggle.querySelector('span').textContent='−';}});
  $$('a',nav).forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();toggle.focus();}});
  data.brandGroups.forEach(group=>{
    const section=el('article','brand-group'),list=el('div','brand-list');
    group.brands.forEach(brand=>{
      const item=brand.caseId?link('#'+brand.caseId,'','brand-item'):el('div','brand-item');
      const logo=image(brand.logo,'');logo.style.background=brand.background;
      add(item,logo,el('span','',brand.name));list.append(item);
    });add(section,el('h3','',group.name),list);$('#brand-groups').append(section);
  });

  // One player at a time. Load Vimeo only after intentional interaction;
  // a direct link remains available if third-party playback is restricted.
  const vimeoURL=id=>'https://player.vimeo.com/video/'+encodeURIComponent(id)+'?title=0&byline=0&portrait=0&playsinline=1&autoplay=1';
  const videoDialog=$('#video-dialog'),player=$('#video-dialog-player'),fallback=$('#video-dialog-fallback');
  let returningFocus=null;
  function videoTitle(v,index){
    if(v.brand)return v.title&&v.title!=='Client creative'?v.brand+' — '+v.title:v.brand;
    if(v.title&&v.title!=='Client creative')return v.title;
    return (v.type==='performance'?'Performance':'Organic')+' creative '+(index+1);
  }
  function openVideo(v,index,trigger){
    returningFocus=trigger;$('#video-dialog-title').textContent=videoTitle(v,index);player.replaceChildren();fallback.replaceChildren();
    if(v.vimeo){
      const f=el('iframe');f.src=vimeoURL(v.vimeo);f.title=videoTitle(v,index);f.allow='autoplay; fullscreen; picture-in-picture; encrypted-media';f.allowFullscreen=true;player.append(f);
      fallback.append(el('span','','If playback is restricted, '),external('https://vimeo.com/'+v.vimeo,'watch on Vimeo ↗'));
    }else if(v.src){
      const video=el('video');video.src=v.src;video.controls=true;video.playsInline=true;video.autoplay=true;video.preload='metadata';video.setAttribute('aria-label',videoTitle(v,index));if(v.poster)video.poster=v.poster;player.append(video);
      fallback.append(external(v.src,'Open video directly ↗'));
    }
    videoDialog.showModal();
    videoDialog.querySelector('.dialog-close').focus();
  }
  $('.dialog-close',videoDialog).addEventListener('click',()=>videoDialog.close());
  videoDialog.addEventListener('click',e=>{if(e.target===videoDialog)videoDialog.close();});
  videoDialog.addEventListener('close',()=>{player.replaceChildren();fallback.replaceChildren();if(returningFocus?.isConnected)returningFocus.focus();returningFocus=null;});
  function videoCard(v,{personal=false,index=0}={}){
    const title=videoTitle(v,index),hasPoster=v.poster||Number.isInteger(v.previewFrame);
    const card=el('article','video-card'+(hasPoster?'':' index-video'));
    const play=button('','video-preview'+(hasPoster?'':' no-poster'));play.setAttribute('aria-label','Play '+title);
    if(v.poster){const img=image(v.poster,'');img.className='poster';play.append(img);}
    else if(Number.isInteger(v.previewFrame)){const img=el('span','frame-poster');img.dataset.frame=String(v.previewFrame);img.setAttribute('aria-hidden','true');play.append(img);}
    else play.append(el('span','preview-name',title));
    const circle=el('span','play-circle','▶');circle.setAttribute('aria-hidden','true');play.append(circle);
    play.addEventListener('click',()=>openVideo(v,index,play));card.append(play);
    const meta=el('div','video-meta');meta.append(el('strong','',title));
    if(v.vimeo)meta.append(external('https://vimeo.com/'+v.vimeo,'Vimeo ↗'));
    else if(v.type)meta.append(el('span','',v.type==='performance'?'Performance':'Organic'));
    card.append(meta);
    if(v.angle||v.result||v.industry){const d=el('details');d.append(el('summary','','Creative details'));[v.industry,v.angle,v.result].filter(Boolean).forEach(t=>d.append(el('p','',t)));card.append(d);}
    return card;
  }
  const filters=[['all','All work'],['organic','Organic content'],['performance','Performance ads']];
  [...new Set(data.videos.map(v=>v.industry).filter(Boolean))].forEach(i=>filters.push(['industry:'+i,i]));
  let active='all',expanded=false;
  const grid=$('#video-grid'),more=$('#more-work'),empty=$('#work-empty');
  const filterButtons=filters.map(([id,label])=>{const b=button(label,'');b.dataset.filter=id;b.setAttribute('aria-pressed',String(id===active));b.addEventListener('click',()=>{active=id;expanded=false;renderWork();});$('#work-filters').append(b);return b;});
  function renderWork(){
    filterButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===active)));
    const matches=data.videos.filter(v=>active==='all'||v.type===active||('industry:'+v.industry)===active);
    const shown=expanded?matches:matches.slice(0,3);
    grid.replaceChildren(...shown.map(v=>videoCard(v,{index:data.videos.indexOf(v)})));
    $('#work-count').textContent=matches.length?shown.length+' of '+matches.length+' videos':'';
    empty.hidden=matches.length!==0;more.hidden=matches.length<=3;
    more.textContent=expanded?'Show fewer ↑':'View all '+matches.length+' videos ↓';
  }
  more.addEventListener('click',()=>{expanded=!expanded;renderWork();if(!expanded)$('#work').scrollIntoView();});
  renderWork();
  data.personalVideos.forEach((v,i)=>$('#personal-videos').append(videoCard(v,{personal:true,index:i})));
  if(data.introduction){$('#intro-video').append(videoCard(data.introduction,{personal:true,index:0}));}
  const heroFilm=data.introduction||data.personalVideos[0];
  if(heroFilm){const trigger=$('#hero-film');trigger.hidden=false;trigger.addEventListener('click',()=>openVideo(heroFilm,0,trigger));}
  const fillSocial=(target,links)=>links.forEach(s=>target.append(external(s.url,s.name+' ↗')));
  fillSocial($('#personal-socials'),data.socials.personal.length?data.socials.personal:data.socials.creator);
  const allSocials=[...data.socials.creator,...data.socials.personal].filter((s,i,arr)=>arr.findIndex(x=>x.url===s.url)===i);
  [$('#hero-socials'),$('#contact-socials'),$('#footer-socials')].forEach(target=>fillSocial(target,allSocials));

  const dialog=$('#proof-dialog'),proofImage=$('#proof-image');
  let proofFocus=null;
  data.cases.forEach(c=>{
    const card=el('article','case-card');card.id=c.id;
    const logo=image(c.logo,'');logo.style.background=c.background;
    const brand=add(el('div','case-brand'),logo,el('h3','',c.brand));
    const copy=add(el('div','case-copy'),brand,el('div','case-type',c.type+' · '+c.date),el('h4','','The objective'),el('p','',c.objective),el('h4','','What I made'),el('p','',c.strategy));
    const metrics=el('div','case-metrics');
    add(metrics,add(el('div'),el('strong','',c.views),el('span','','Total organic views')),add(el('div'),el('strong','',c.followers),el('span','','Followers '+c.period)));
    const proof=button('','case-proof');add(proof,image(c.proof,''),add(el('div'),el('span','','View analytics'),el('span','','↗')));proof.setAttribute('aria-label','View '+c.brand+' analytics screenshot');
    proof.addEventListener('click',()=>{proofFocus=proof;proofImage.src=c.proof;proofImage.alt=c.proofAlt;dialog.showModal();$('.dialog-close',dialog).focus();});
    add(card,copy,metrics,proof);
    if(c.additionalMetrics){Object.entries(c.additionalMetrics).forEach(([label,value])=>{if(value!==null&&value!=='')add(metrics,add(el('div'),el('strong','',String(value)),el('span','',label)));});}
    $('#case-grid').append(card);
  });
  $('.dialog-close',dialog).addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  dialog.addEventListener('close',()=>{proofFocus?.focus();proofFocus=null;});
  $('#venture-status').textContent=data.venture.status;$('#venture-title').textContent=data.venture.title;$('#venture-description').textContent=data.venture.description;
  if(data.testimonials.length){$('#testimonials').hidden=false;data.testimonials.forEach(t=>{const card=el('article','case-card');add(card,el('p','','“'+t.quote+'”'),el('h4','',t.name),el('p','',[t.role,t.company].filter(Boolean).join(' · ')));$('#testimonial-grid').append(card);});}
  const form=$('#project-form');
  $$('[data-service]').forEach(a=>a.addEventListener('click',()=>{form.elements.service.value=a.dataset.service;}));
  form.addEventListener('submit',e=>{
    e.preventDefault();if(!form.reportValidity())return;
    const f=new FormData(form);
    const body=['Name: '+f.get('name'),'Company: '+f.get('company'),'Email: '+f.get('email'),'Website: '+(f.get('website')||'Not provided'),'Service: '+f.get('service'),'','Project details:',f.get('details')].join('\n');
    const subject='Creative project — '+f.get('company');
    window.location.href='mailto:'+data.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    $('#form-note').textContent='Your email should open with these details. If it doesn’t, email '+data.email+' directly. Nothing has been sent yet.';
  });
})();
