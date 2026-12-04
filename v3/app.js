'use strict';

const paths = {
  search:'<circle cx="10.8" cy="10.8" r="6.6"/><path d="m16 16 4.4 4.4"/>',
  grid:'<rect x="3.5" y="3.5" width="7" height="7"/><rect x="13.5" y="3.5" width="7" height="7"/><rect x="3.5" y="13.5" width="7" height="7"/><rect x="13.5" y="13.5" width="7" height="7"/>',
  heart:'<path d="M20.8 8.5c0 4.8-8.8 9.7-8.8 9.7S3.2 13.3 3.2 8.5a4.6 4.6 0 0 1 8.8-1.8 4.6 4.6 0 0 1 8.8 1.8Z"/>',
  compare:'<path d="M12 3v17M8 20h8M5 7h14M5 7l-3 7h6L5 7Zm14 0-3 7h6l-3-7Z"/>',
  moon:'<path d="M20.6 15A8.9 8.9 0 0 1 9 3.4 9.1 9.1 0 1 0 20.6 15Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',down:'<path d="m6 9 6 6 6-6"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>', plus:'<path d="M12 5v14M5 12h14"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',
  pause:'<path d="M9 5v14m6-14v14"/>',play:'<path d="m9 5 10 7-10 7Z"/>',
  list:'<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 9h6m-6 4h6m-6 4h3"/>',
  home:'<path d="m3 11 9-8 9 8v9h-6v-6H9v6H3Z"/>',
  chat:'<path d="M5.5 19.2 3 21l.9-4.1a9 9 0 1 1 1.6 2.3Z"/><path d="M8.2 7.6c-2.3 2.6 3.2 8.2 6.4 8.5l1.7-1.6-2.6-1.7-1.1.9a8.9 8.9 0 0 1-2.8-2.8l.8-1.2-1.5-2.3Z"/>',
  factory:'<path d="M3 21V11l6 3v-4l6 4V6h4l2 15H3Zm4-3h1m4 0h1m4 0h1"/>',
  ruler:'<path d="m3 15 12-12 6 6L9 21Zm6-6 2 2m1-5 2 2m-8 4 2 2"/>',
  box:'<path d="m12 3 9 4.5v9L12 21l-9-4.5v-9L12 3Zm-9 4.5 9 4.5 9-4.5M12 12v9M7.5 5.3l9 4.5"/>',
  bolt:'<path d="m12 2-8 12h7l-1 8 10-13h-8l1-7Z"/>',
  sign:'<path d="m12 3 9 8-9 8-9-8Zm0 4v5m0 3v.1"/>'
};

const panel = document.querySelector('#panel');
const body = document.querySelector('#panel-body');
const site = 'https://legends-general-actual-preview.onrender.com';
const whatsapp = message => 'https://wa.me/994502991022?text=' + encodeURIComponent(message);
const media = file => 'assets/' + file;
const saved = key => { try { return JSON.parse(localStorage.getItem('legends-v3-' + key)); } catch { return null; } };
const save = (key,value) => { try { localStorage.setItem('legends-v3-' + key,JSON.stringify(value)); } catch {} };
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let lang = ['az','ru','en'].includes(saved('lang')) ? saved('lang') : 'az';
let theme = saved('theme') === 'dark' ? 'dark' : 'light';
let slide = 0;
let playing = !reduceMotion.matches;
let timer, toastTimer, activePanel, panelOrigin;
let comparison = ['stellaj-120','stellaj-500','stellaj-1500'];
const lists = Object.fromEntries(['request','favorite','compare'].map(key=>[
  key,new Set(Array.isArray(saved(key)) ? saved(key).filter(id=>products.some(p=>p.id===id)) : [])
]));
const filter = {query:'',category:'all',min:0,sort:'default'};
const choose = values => values[['az','ru','en'].indexOf(lang)];
const t = key => choose(content[key]);
const svg = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[name]+'</svg>';
const get = id => products.find(p=>p.id===id);
const n = value => new Intl.NumberFormat(lang === 'az' ? 'az-AZ' : lang)
  .formatToParts(value).map(part=>part.type==='group'?' ':part.value).join('');
const productName = p => p.name ? choose(p.name) : choose(categories[0][3])+' '+n(p.load)+' '+t('kg')+'/'+t('shelf');
const catName = id => choose(categories.find(c=>c[0]===id)[3]);
const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iconControl = (icon,label,attrs='') => '<button type="button" class="icon-btn" aria-label="'+escape(label)+'" title="'+escape(label)+'" '+attrs+'>'+svg(icon)+'</button>';
const findBtn = category => '<button class="text-button" data-catalog="'+category+'">'+catName(category)+' '+svg('arrow')+'</button>';

function paintStatic(root=document) {
  root.querySelectorAll('[data-i]').forEach(el=>el.textContent=t(el.dataset.i));
  root.querySelectorAll('[data-ph]').forEach(el=>el.placeholder=t(el.dataset.ph));
  root.querySelectorAll('[data-label]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.label)));
  root.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=svg(el.dataset.icon));
  root.querySelectorAll('[data-lang]').forEach(el=>el.value=lang.toUpperCase());
}

function paintTheme() {
  document.documentElement.dataset.theme=theme;
  document.querySelectorAll('[data-theme-toggle]').forEach(el=>{
    el.innerHTML=svg(theme==='dark'?'sun':'moon');
    el.setAttribute('aria-pressed',String(theme==='dark'));
  });
}

function paintHero() {
  const s=slides[slide], p=get(s.id);
  document.querySelector('#hero-slide').innerHTML=`<div class="hero-slide">
    <div class="hero-copy"><span class="marker">${catName(p.category)}</span>
      <h1>${choose(s.title)}</h1><p>${choose(s.intro)}</p>
      <div class="hero-spec"><strong class="mono">${p.load?n(p.load)+' '+t('kg')+'/'+t('shelf'):t('madeToOrder')}</strong>${p.total?'<small>'+t('totalLoad')+' · '+n(p.total)+' '+t('kg')+'</small>':''}</div>
      <div class="hero-actions">
        <button class="btn btn-accent" data-add="${p.id}">${t('add')} ${svg('plus')}</button>
        <button class="btn btn-outline" data-product="${p.id}">${t('detail')} ${svg('arrow')}</button>
      </div>
    </div>
    <figure class="hero-visual"><img src="${media(s.img)}" alt="${escape(catName(p.category))}" width="650" height="475"><figcaption>${t('example')}</figcaption></figure>
  </div>`;
  document.querySelector('#slide-number').textContent='0'+(slide+1)+' / 0'+slides.length;
  document.querySelector('#slide-tabs').innerHTML=slides.map((_,i)=>`<button class="slide-tab" data-slide="${i}" aria-current="${i===slide}" aria-label="${t('slide')} ${i+1}"></button>`).join('');
  const pause=document.querySelector('#pause');
  pause.innerHTML=svg(playing?'pause':'play');
  pause.setAttribute('aria-label',t(playing?'pause':'play'));
  pause.title=t(playing?'pause':'play');
}

function restartTimer() {
  clearInterval(timer);
  if (playing) timer=setInterval(()=>{
    const hero=document.querySelector('.hero');
    if (!document.hidden && !panel.open && !hero.matches(':hover,:focus-within')) goSlide(slide+1);
  },8500);
}

function goSlide(index) {
  const focused=document.activeElement?.dataset.slide;
  slide=(index+slides.length)%slides.length;
  paintHero();
  if(focused!==undefined) document.querySelector('[data-slide="'+slide+'"]').focus();
  restartTimer();
}

function productCard(p) {
  const name=productName(p);
  const spec=p.total?t('totalLoad')+' · '+n(p.total)+' '+t('kg'):choose(p.description);
  return `<article class="product">
    <button class="product-visual" data-product="${p.id}" aria-label="${escape(name)}"><img src="${media(p.img)}" alt="" width="340" height="193"></button>
    <div class="product-tools">
      ${iconControl('heart',t('favorites')+' · '+name,'data-toggle="favorite" data-id="'+p.id+'" aria-pressed="'+lists.favorite.has(p.id)+'"')}
      ${iconControl('compare',t('compare')+' · '+name,'data-toggle="compare" data-id="'+p.id+'" aria-pressed="'+lists.compare.has(p.id)+'"')}
    </div>
    <div class="product-info"><small>Legends General · ${catName(p.category)}</small>
      <h3><button data-product="${p.id}">${name}</button></h3><p>${spec}</p>
      <div class="product-action"><strong>${t('madeToOrder')}</strong>${iconControl('plus',t('add')+' · '+name,'data-add="'+p.id+'"')}</div>
    </div></article>`;
}

function renderCompare(ids,selectable=true) {
  const models=ids.map(get);
  const head=models.map((p,i)=>`<th scope="col"><img src="${media(p.img)}" alt="" width="280" height="116">
    ${selectable?`<select data-compare-slot="${i}" aria-label="${t('model')} ${i+1}">${racks.map(model=>`<option value="${model.id}" ${p.id===model.id?'selected':''}>${productName(model)}</option>`).join('')}</select>`:productName(p)}</th>`).join('');
  const row=(label,field)=>{
    const max=Math.max(...models.map(p=>p[field]||0));
    return `<tr><th scope="row">${t(label)}</th>${models.map(p=>`<td class="${max>0&&p[field]===max?'best':''}">${p[field]?n(p[field])+' '+t('kg'):'—'}</td>`).join('')}</tr>`;
  };
  return `<table aria-label="${t('compare')}"><thead><tr><th scope="col">${t('spec')}</th>${head}</tr></thead>
    <tbody>${row('perShelf','load')}${row('totalLoad','total')}</tbody></table>`;
}

function paintHome() {
  document.documentElement.lang=lang;
  paintStatic();
  paintTheme();
  paintHero();
  document.querySelector('#benefits').innerHTML=benefits.map(([icon,title,sub])=>`<div class="benefit"><span class="benefit-icon">${svg(icon)}</span><div><strong>${choose(title)}</strong><p>${choose(sub)}</p></div></div>`).join('');
  document.querySelector('#categories').innerHTML=categories.map(([id,img,icon,title,sub])=>`<button class="category" data-catalog="${id}"><img src="${media(img)}" alt="" width="205" height="145"><span class="cat-icon">${svg(icon)}</span><span class="category-copy"><strong>${choose(title)}</strong><small>${choose(sub)}</small></span></button>`).join('');
  document.querySelector('#storage-links').innerHTML=categories.slice(0,2).map(c=>findBtn(c[0])).join('');
  document.querySelector('#industry-links').innerHTML=categories.slice(2).map(c=>findBtn(c[0])).join('');
  document.querySelector('#compare-table').innerHTML=renderCompare(comparison);
  document.querySelector('#popular-cards').innerHTML=racks.map(productCard).join('');
  document.querySelector('#partners').innerHTML=partners.map(([file,name])=>`<div class="partner"><img src="${media(file)}" alt="${name}" width="120" height="35"></div>`).join('');
  document.querySelector('#guide').innerHTML=guidance.map(([icon,title,copy])=>`<article class="guide"><span class="guide-icon">${svg(icon)}</span><h3>${choose(title)}</h3><p>${choose(copy)}</p></article>`).join('');
  refreshLists();
}

function refreshLists() {
  document.querySelectorAll('.request-count').forEach(el=>el.textContent=lists.request.size);
  document.querySelectorAll('[data-toggle]').forEach(el=>el.setAttribute('aria-pressed',String(lists[el.dataset.toggle].has(el.dataset.id))));
}

function show(type,id) {
  if(!panel.open) panelOrigin=document.activeElement;
  activePanel={type,id};
  paintPanel();
  if(!panel.open) panel.showModal();
  body.scrollTop=0;
  panel.scrollTop=0;
  document.querySelector('#close').focus();
}

function paintCatalog() {
  const expected=filter.query.trim().toLocaleLowerCase(lang);
  const matched=products.filter(p=>
    (filter.category==='all'||p.category===filter.category) &&
    (!filter.min||p.load>=filter.min)&&
    (!expected||[productName(p),catName(p.category),p.load,p.total].join(' ').toLocaleLowerCase(lang).includes(expected)));
  if(filter.sort!=='default') matched.sort((a,b)=>((a.load||0)-(b.load||0))*(filter.sort==='asc'?1:-1));
  const opt=(value,label,current)=>`<option value="${value}" ${value===current?'selected':''}>${label}</option>`;
  return `<div class="catalog-view"><form class="catalog-filters" id="catalog-filters">
    <label>${t('search')}<input name="query" type="search" value="${escape(filter.query)}"></label>
    <label>${t('category')}<select name="category">${opt('all',t('all'),filter.category)}${categories.map(c=>opt(c[0],choose(c[3]),filter.category)).join('')}</select></label>
    <label>${t('loadLabel')}<input name="min" type="number" min="0" value="${filter.min||''}"></label>
    <label>${t('sort')}<select name="sort">${opt('default',t('recommended'),filter.sort)}${opt('asc',t('ascending'),filter.sort)}${opt('desc',t('descending'),filter.sort)}</select></label>
    <button class="btn btn-primary">${t('find')}</button><button type="button" class="text-button" data-clear>${t('clear')}</button>
  </form><div><p class="catalog-count">${matched.length} ${t('results')}</p>
    ${matched.length?'<div class="product-grid">'+matched.map(productCard).join('')+'</div>':'<p>'+t('none')+'</p>'}
  </div></div>`;
}

function paintPanel() {
  const {type,id}=activePanel;
  let markup='';
  let title='';
  if(type==='catalog') { title=t('catalog'); markup=paintCatalog(); }
  if(type==='product') {
    const p=get(id);
    title=productName(p);
    markup=`<div class="dialog-product"><img src="${media(p.img)}" alt="${escape(title)}"><div>
      <p><strong>${t('madeToOrder')}</strong> · ${t('example')}</p>
      ${p.load?`<p>${t('perShelf')} · <b>${n(p.load)} ${t('kg')}</b></p><p>${t('totalLoad')} · <b>${n(p.total)} ${t('kg')}</b></p>`:`<p>${choose(p.description)}</p>`}
      <p>${t('verifySpec')}</p><div class="dialog-links"><button class="btn btn-primary" data-add="${p.id}">${t('add')}</button>
      <a class="text-button" href="${site+p.path}" target="_blank" rel="noopener">${t('actual')} ${svg('arrow')}</a></div>
    </div></div>`;
  }
  if (type==='menu') {
    title=t('menu');
    const links=[['#cooperation','partners'],['#corporate','forCompanies'],['#contact','contact']];
    markup=categories.map(c=>`<div class="menu-item">${findBtn(c[0])}</div>`).join('')+
      links.map(([href,label])=>`<a class="menu-item" data-close href="${href}">${t(label)} ${svg('arrow')}</a>`).join('')+
      `<div class="menu-item"><span>${t('language')}</span><select class="lang" data-lang aria-label="${t('language')}"><option>AZ</option><option>RU</option><option>EN</option></select></div>
      <div class="menu-item"><button data-action="favorite">${t('favorites')}</button><button data-action="compare">${t('compare')}</button></div>`;
  }
  if (type in lists) {
    title=t({request:'list',favorite:'favorites',compare:'compare'}[type]);
    const ids=[...lists[type]];
    markup=ids.length?ids.map(id=>`<div class="request-item"><button data-product="${id}">${productName(get(id))}</button>
      ${iconControl('close',t('remove')+' · '+productName(get(id)),'data-remove="'+type+'" data-id="'+id+'"')}</div>`).join(''):`<p class="dialog-note">${t('empty')}</p>`;
    if(type==='compare'&&ids.length>1) markup+='<div class="compare-frame">'+renderCompare(ids,false)+'</div>';
    if(type==='request'&&ids.length) {
      const message=t('requestIntro')+'\n'+ids.map(id=>'• '+productName(get(id))).join('\n');
      markup+=`<div class="dialog-links"><a class="btn btn-primary" href="${whatsapp(message)}" target="_blank" rel="noopener">${t('requestQuote')} ${svg('chat')}</a></div>`;
    }
    if(!ids.length) markup+=`<button class="btn btn-primary" data-catalog="all">${t('catalog')}</button>`;
  }
  document.querySelector('#panel-title').textContent=title;
  body.innerHTML=markup;
  paintStatic(body);
}

function notify(message) {
  const toast=document.querySelector('.toast');
  toast.textContent=message;
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.textContent='',2700);
}

function setList(type,id,operation) {
  operation(lists[type],id);
  save(type,[...lists[type]]);
  refreshLists();
}

function openCatalog(category='all',query='',min=0) {
  Object.assign(filter,{category,query,min,sort:'default'});
  document.querySelectorAll('.nav-menu[open]').forEach(el=>el.open=false);
  show('catalog');
}

document.addEventListener('click', event=>{
  const el=event.target.closest('button,a');
  if (!el) return;
  const d=el.dataset;
  if ('themeToggle' in d) { theme=theme==='light'?'dark':'light';save('theme',theme);paintTheme(); }
  if ('catalog' in d) openCatalog(d.catalog);
  if ('product' in d) show('product',d.product);
  if ('slide' in d) goSlide(Number(d.slide));
  if ('action' in d) show(d.action);
  if ('toggle' in d) setList(d.toggle,d.id,(set,id)=>set.has(id)?set.delete(id):set.add(id));
  if ('add' in d) { setList('request',d.add,(set,id)=>set.add(id)); show('request'); notify(t('added')); }
  if ('remove' in d) { setList(d.remove,d.id,(set,id)=>set.delete(id));paintPanel();document.querySelector('#close').focus(); }
  if ('clear' in d) openCatalog();
  if ('close' in d || el.id==='close') panel.close();
  if (el.id==='prev') goSlide(slide-1);
  if (el.id==='next') goSlide(slide+1);
  if (el.id==='pause') { playing=!playing;paintHero();restartTimer(); }
  if (el.id==='mobile-search') {
    const open=document.querySelector('#search').classList.toggle('open');
    el.setAttribute('aria-expanded',String(open));
    if(open) document.querySelector('#q').focus();
  }
});

panel.addEventListener('click',event=>{ if(event.target===panel) panel.close(); });
panel.addEventListener('close',()=>{
  activePanel=null;
  if(panelOrigin?.isConnected) panelOrigin.focus();
});
document.addEventListener('change',event=>{
  const el=event.target;
  if('lang' in el.dataset) {
    lang=el.value.toLowerCase();save('lang',lang);paintHome();
    if(panel.open) { paintPanel();body.querySelector('[data-lang]')?.focus(); }
  }
  if('compareSlot' in el.dataset) {
    comparison[Number(el.dataset.compareSlot)]=el.value;
    document.querySelector('#compare-table').innerHTML=renderCompare(comparison);
    document.querySelector('[data-compare-slot="'+el.dataset.compareSlot+'"]').focus();
  }
});

document.addEventListener('submit',event=>{
  const form=event.target;
  event.preventDefault();
  const data=new FormData(form);
  if(form.id==='search') {
    document.querySelector('#search').classList.remove('open');
    document.querySelector('#mobile-search').setAttribute('aria-expanded','false');
    openCatalog('all',String(data.get('q')||''));
  }
  if(form.id==='load') openCatalog('refler','',Number(data.get('weight')));
  if(form.id==='catalog-filters') {
    Object.assign(filter,{query:data.get('query'),category:data.get('category'),min:Number(data.get('min')),sort:data.get('sort')});
    paintPanel();document.querySelector('#close').focus();
  }
  if(form.id==='fit') {
    const dimensions=[['h','height'],['w','width'],['d','depth']].filter(([name])=>data.get(name)).map(([name,label])=>t(label)+' '+data.get(name));
    if(!dimensions.length) { notify(t('fitMissing'));return; }
    const need=document.querySelector('#corporate-form textarea');
    need.value=[need.value,dimensions.join(' · ')].filter(Boolean).join('\n');
    need.focus({preventScroll:true});
    document.querySelector('#corporate').scrollIntoView();
    notify(t('fitSuccess'));
  }
  if(form.id==='corporate-form') {
    const message=[t('requestIntro'),...['company','phone','need'].map(key=>t(key)+' — '+data.get(key))].join('\n');
    window.open(whatsapp(message),'_blank','noopener,noreferrer');
  }
});

paintHome();
restartTimer();
