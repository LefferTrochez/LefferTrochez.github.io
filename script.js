(() => {
  'use strict';
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('.navlinks');
  menu.addEventListener('click', () => { const opened=nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(opened)); });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
  document.querySelectorAll('.lang a').forEach(a=>a.addEventListener('click',()=>{ if(location.hash && /^#[a-z-]+$/.test(location.hash)) a.href=a.href.split('#')[0]+location.hash; }));
  const data = JSON.parse(document.getElementById('gallery-data').textContent);
  const dialog=document.querySelector('.media-dialog'), stage=dialog.querySelector('.media-stage'), title=dialog.querySelector('h2'), counter=dialog.querySelector('.dialog-counter');
  let group='',index=0,opener=null;
  function show() {
    stage.replaceChildren(); const items=data[group].items; const item=items[index];
    const el=document.createElement(item.type==='video'?'video':'img');
    if(item.type==='video'){el.controls=true;el.playsInline=true;el.muted=true;el.preload='metadata';el.poster=item.poster;el.setAttribute('aria-label',data[group].title);}
    else{el.alt=data[group].title+' — '+(index+1);}
    el.src=item.src;stage.append(el);title.textContent=data[group].title;counter.textContent=(index+1)+' / '+items.length;
    dialog.querySelector('[data-prev]').disabled=items.length<2;dialog.querySelector('[data-next]').disabled=items.length<2;
  }
  function open(g,i,trigger){if(!data[g])return;group=g;index=Math.max(0,Math.min(i,data[g].items.length-1));opener=trigger;show();if(!dialog.open)dialog.showModal();document.body.classList.add('no-scroll');dialog.querySelector('.dialog-close').focus();}
  function move(delta){if(!group)return;const n=data[group].items.length;index=(index+delta+n)%n;show();}
  document.querySelectorAll('[data-gallery]').forEach(b=>b.addEventListener('click',()=>open(b.dataset.gallery,Number(b.dataset.index||0),b)));
  dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());dialog.querySelector('[data-prev]').addEventListener('click',()=>move(-1));dialog.querySelector('[data-next]').addEventListener('click',()=>move(1));
  dialog.addEventListener('close',()=>{stage.replaceChildren();document.body.classList.remove('no-scroll');if(opener)opener.focus();});
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
  dialog.addEventListener('keydown',e=>{if(e.target.tagName==='VIDEO')return;if(e.key==='ArrowRight'){e.preventDefault();move(1);}else if(e.key==='ArrowLeft'){e.preventDefault();move(-1);}});
  const filters=document.querySelectorAll('[data-filter]'), cards=document.querySelectorAll('.gallery-card');
  filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));cards.forEach(card=>{card.hidden=btn.dataset.filter!=='all'&&card.dataset.category!==btn.dataset.filter;});}));
})();
