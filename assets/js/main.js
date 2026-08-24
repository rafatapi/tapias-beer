'use strict';
const beers=[
  ['Cream Ale','cream-ale','leve','#f4c991'],['Hop Lager','hop-lager','lupulado','#cde56a'],['Session IPA','session-ipa','lupulado','#92d2ae'],
  ['Porter','porter','escuro','#898384'],['Stout Zero','stout-zero','escuro','#d5d5d5'],['Pilsen','pilsen','leve','#ffe85f'],
  ['Kölsch','kolsch','leve','#d3c34f'],['Rauchbier','rauchbier','especial','#cda45e'],['American Pale Ale','american-pale-ale','lupulado','#65c9ed'],
  ['Red Ale','red-ale','especial','#f17862'],['Weiss','weiss','leve','#eee3a0'],['Bitter','bitter','especial','#e8e8e8'],
  ['Munich Helles','munich-helles','leve','#f1cc37'],['Belgian Dubbel','belgian-dubbel','especial','#bd8a48'],['Belgian Tripel','belgian-tripel','especial','#dfc33a']
];
const grid=document.querySelector('#beer-grid');
grid.innerHTML=beers.map((beer,index)=>`<article class="beer-card reveal" data-category="${beer[2]}" style="--accent:${beer[3]}"><img src="assets/images/garrafas/garrafa-${beer[1]}.png" alt="Garrafa Tapias Beer ${beer[0]}" loading="lazy"><div class="beer-info"><div><span>Tapias Beer</span><h3>${beer[0]}</h3></div><b class="beer-index">${String(index+1).padStart(2,'0')}</b></div></article>`).join('');
const menu=document.querySelector('.nav');const toggle=document.querySelector('.menu-toggle');toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>b.classList.remove('active'));button.classList.add('active');const filter=button.dataset.filter;document.querySelectorAll('.beer-card').forEach(card=>card.classList.toggle('hidden',filter!=='all'&&card.dataset.category!==filter));}));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.06});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
