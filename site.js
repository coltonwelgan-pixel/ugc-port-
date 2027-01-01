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

  // Vimeo players load lazily, use native poster/play controls and autopause.
  // Pause local videos when a Vimeo player starts; pause Vimeo when a local video starts.
  const vimeoURL=id=>'https://player.vimeo.com/video/'+encodeURIComponent(id)+'?title=0&byline=0&portrait=0&autopause=1&playsinline=1&dnt=1';
  const pauseOthers=(except)=>{
    $$('video').forEach(v=>{if(v!==except)v.pause();});
    $$('iframe[data-vimeo]').forEach(f=>{if(f!==except)f.contentWindow?.postMessage({method:'pause'},'https://player.vimeo.com');});
  };
  window.addEventListener('message',event=>{
    if(event.origin!=='https://player.vimeo.com')return;
    let message=event.data;try{if(typeof message==='string')message=JSON.parse(message);}catch{return;}
    const frame=$$('iframe[data-vimeo]').find(f=>f.contentWindow===event.source);
    if(!frame||!message)return;
    if(message.event==='ready')frame.contentWindow.postMessage({method:'addEventListener',value:'play'},'https://player.vimeo.com');
    if(message.event==='play')pauseOthers(frame);
  });
  function videoCard(v,{personal=false,index=0}={}){
    const card=el('article','video-card'),frame=el('div','video-frame');
    const title=v.brand?(v.title&&v.title!=='Client creative'?v.brand+' — '+v.title:v.brand):(v.title||'Creative');
    if(v.vimeo){
      const f=el('iframe');f.src=vimeoURL(v.vimeo);f.loading='lazy';f.title=title+' '+(index+1);f.allow='autoplay; fullscreen; picture-in-picture; encrypted-media';f.allowFullscreen=true;f.dataset.vimeo=v.vimeo;
      f.addEventListener('load',()=>f.contentWindow?.postMessage({method:'addEventListener',value:'play'},'https://player.vimeo.com'));
      frame.append(f);
    } else if(v.src){
      const video=el('video');video.src=v.src;video.controls=true;video.preload='none';video.playsInline=true;video.setAttribute('aria-label',title);
      if(v.poster)video.poster=v.poster;
      video.addEventListener('play',()=>pauseOthers(video));frame.append(video);
    }
    card.append(frame);
    const meta=el('div','video-meta');
    if(v.brand||v.featured||personal||v.title!=='Client creative')meta.append(el('strong','',title));
    else meta.append(el('span','','Creative '+(index+1)));
    if(v.vimeo)meta.append(external('https://vimeo.com/'+v.vimeo,'Vimeo ↗'));
    else if(v.type)meta.append(el('span','',v.type==='performance'?'Performance':'Organic'));
    card.append(meta);
    if(v.angle||v.result||v.industry){const d=el('details');d.append(el('summary','','Creative details'));[v.industry,v.angle,v.result].filter(Boolean).forEach(t=>d.append(el('p','',t)));card.append(d);}
    return card;
  }
  const filters=[['all','All work'],['performance','Performance ads'],['organic','Organic content']];
  // Industry filters automatically appear when labelled work is added.
  [...new Set(data.videos.map(v=>v.industry).filter(Boolean))].forEach(i=>filters.push(['industry:'+i,i]));
  let active='all',expanded=false;
  const grid=$('#video-grid'),more=$('#more-work'),empty=$('#work-empty');
  const filterButtons=filters.map(([id,label])=>{const b=button(label,'');b.dataset.filter=id;b.setAttribute('aria-pressed',String(id===active));b.addEventListener('click',()=>{active=id;expanded=false;renderWork();});$('#work-filters').append(b);return b;});
  function renderWork(){
    filterButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===active)));
    const matches=data.videos.filter(v=>active==='all'||v.type===active||('industry:'+v.industry)===active);
    const shown=expanded?matches:matches.slice(0,4);
    grid.replaceChildren(...shown.map((v)=>videoCard(v,{index:data.videos.indexOf(v)})));
    $('#work-count').textContent=matches.length?shown.length+' of '+matches.length+' videos':'';
    empty.hidden=matches.length!==0;more.hidden=matches.length<=4;
    more.textContent=expanded?'Show fewer ↑':'View all work ↓';
  }
  more.addEventListener('click',()=>{expanded=!expanded;renderWork();if(!expanded)$('#work').scrollIntoView();});
  renderWork();
  data.personalVideos.forEach((v,i)=>$('#personal-videos').append(videoCard(v,{personal:true,index:i})));
  if(data.introduction){$('#intro-video').append(videoCard(data.introduction,{personal:true}));}
  // Only actual links are displayed. No placeholder YouTube or newsletter links.
  const fillSocial=(target,links)=>links.forEach(s=>target.append(external(s.url,s.name+' ↗')));
  fillSocial($('#personal-socials'),data.socials.personal.length?data.socials.personal:data.socials.creator);
  const allSocials=[...data.socials.creator,...data.socials.personal].filter((s,i,arr)=>arr.findIndex(x=>x.url===s.url)===i);
  fillSocial($('#footer-socials'),allSocials);

  const dialog=$('#proof-dialog'),proofImage=$('#proof-image');
  data.cases.forEach(c=>{
    const card=el('article','case-card');card.id=c.id;
    const logo=image(c.logo,'');logo.style.background=c.background;
    const brand=add(el('div','case-brand'),logo,el('h3','',c.brand));
    const topline=add(el('div','case-top'),brand,el('span','case-type',c.type));
    const metrics=el('div','case-metrics');
    add(metrics,add(el('div'),el('strong','',c.views),el('span','','Total organic views')),add(el('div'),el('strong','',c.followers),el('span','','Followers '+c.period)));
    const proof=button('','case-proof');add(proof,image(c.proof,''),el('span','','View analytics screenshot'),el('span','','↗'));
    proof.addEventListener('click',()=>{proofImage.src=c.proof;proofImage.alt=c.proofAlt;dialog.showModal();});
    add(card,topline,metrics,el('h4','','Campaign objective'),el('p','',c.objective),el('h4','','Creative approach'),el('p','',c.strategy),el('h4','','Campaign start'),el('p','',c.date),proof);
    if(c.additionalMetrics){Object.entries(c.additionalMetrics).forEach(([label,value])=>{if(value!==null&&value!=='')add(card,el('h4','',label),el('p','',String(value)));});}
    $('#case-grid').append(card);
  });
  $('.dialog-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  $('#venture-status').textContent=data.venture.status;
  $('#venture-title').textContent=data.venture.title;
  $('#venture-description').textContent=data.venture.description;
  if(data.testimonials.length){$('#testimonials').hidden=false;data.testimonials.forEach(t=>{const card=el('article','case-card');add(card,el('p','','“'+t.quote+'”'),el('h4','',t.name),el('p','',[t.role,t.company].filter(Boolean).join(' · ')));$('#testimonial-grid').append(card);});}
  const form=$('#project-form');
  $$('[data-service]').forEach(a=>a.addEventListener('click',()=>{form.elements.service.value=a.dataset.service;}));
  form.addEventListener('submit',e=>{
    e.preventDefault();if(!form.reportValidity())return;
    const f=new FormData(form);
    const body=['Name: '+f.get('name'),'Company: '+f.get('company'),'Email: '+f.get('email'),'Website: '+(f.get('website')||'Not provided'),'Service: '+f.get('service'),'','Project details:',f.get('details')].join('\n');
    const subject='Creative project — '+f.get('company');
    const mailto='mailto:'+data.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    window.location.href=mailto;
    $('#form-note').textContent='Your email should open with these details. If it doesn’t, email '+data.email+' directly. Nothing has been sent yet.';
  });
})();
