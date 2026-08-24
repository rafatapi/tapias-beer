'use strict';

const ageGate = document.querySelector('#age-gate');
const ageConfirm = document.querySelector('#age-confirm');
const ageDeny = document.querySelector('#age-deny');
const ageStorageKey = 'tapiasBeerAgeConfirmed';

if (localStorage.getItem(ageStorageKey) !== 'true') {
  ageGate.hidden = false;
  document.body.classList.add('age-locked');
  requestAnimationFrame(() => ageGate.classList.add('active'));
  ageConfirm.focus();
}

ageConfirm.addEventListener('click', () => {
  localStorage.setItem(ageStorageKey, 'true');
  ageGate.classList.remove('active');
  document.body.classList.remove('age-locked');
  setTimeout(() => { ageGate.hidden = true; }, 300);
});

ageDeny.addEventListener('click', () => {
  ageGate.querySelector('.age-actions').hidden = true;
  ageGate.querySelector('.age-warning').hidden = false;
  ageGate.querySelector('#age-description').textContent = 'O acesso à página não será liberado.';
});

const beers = [
  { name:'Cream Ale', slug:'cream-ale', category:'leve', color:'#f4c991', ibu:'8–20', abv:'4,2–5,6%', description:'Clara, suave e equilibrada, com perfil limpo e alta facilidade de beber.' },
  { name:'Hop Lager', slug:'hop-lager', category:'lupulado', color:'#cde56a', ibu:'50–70', abv:'5,6–7,9%', description:'Base de lager com presença marcante de lúpulo e final seco e refrescante.' },
  { name:'Session IPA', slug:'session-ipa', category:'lupulado', color:'#92d2ae', ibu:'20–55', abv:'3,0–5,0%', description:'Aromática e lupulada, com corpo mais leve e equilíbrio voltado à drinkability.' },
  { name:'Porter', slug:'porter', category:'escuro', color:'#898384', ibu:'18–35', abv:'4,0–6,5%', description:'Escura e maltada, com notas que remetem a tostado, chocolate e caramelo.' },
  { name:'Stout Zero', slug:'stout-zero', category:'escuro', color:'#d5d5d5', ibu:'Variável', abv:'até 0,5%', description:'Interpretação sem álcool de uma stout, preservando o perfil escuro e tostado.' },
  { name:'Pilsen', slug:'pilsen', category:'leve', color:'#ffe85f', ibu:'25–45', abv:'4,2–5,8%', description:'Clara, brilhante e refrescante, com amargor presente e final limpo.' },
  { name:'Kölsch', slug:'kolsch', category:'leve', color:'#d3c34f', ibu:'18–30', abv:'4,4–5,2%', description:'Delicada, clara e seca, com frutado sutil e acabamento muito limpo.' },
  { name:'Rauchbier', slug:'rauchbier', category:'especial', color:'#cda45e', ibu:'20–30', abv:'4,8–6,0%', description:'Cerveja de perfil maltado cuja assinatura é o caráter defumado.' },
  { name:'American Pale Ale', slug:'american-pale-ale', category:'lupulado', color:'#65c9ed', ibu:'30–50', abv:'4,5–6,2%', description:'Equilíbrio entre malte e lúpulos americanos, com aroma cítrico e amargor firme.' },
  { name:'Red Ale', slug:'red-ale', category:'especial', color:'#f17862', ibu:'18–28', abv:'3,8–5,0%', description:'Avermelhada e maltada, com notas de caramelo e tostado em destaque.' },
  { name:'Weiss', slug:'weiss', category:'leve', color:'#eee3a0', ibu:'8–15', abv:'4,3–5,6%', description:'Cerveja de trigo leve e aromática, com perfil frutado e condimentado.' },
  { name:'Bitter', slug:'bitter', category:'especial', color:'#e8e8e8', ibu:'25–35', abv:'3,2–4,6%', description:'Ale inglesa equilibrada, com malte presente, amargor elegante e corpo moderado.' },
  { name:'Munich Helles', slug:'munich-helles', category:'leve', color:'#f1cc37', ibu:'16–22', abv:'4,7–5,4%', description:'Lager dourada de perfil maltado, macio e sutilmente adocicado.' },
  { name:'Belgian Dubbel', slug:'belgian-dubbel', category:'especial', color:'#bd8a48', ibu:'15–25', abv:'6,0–7,6%', description:'Ale belga escura e complexa, com notas de frutas secas, caramelo e especiarias.' },
  { name:'Belgian Tripel', slug:'belgian-tripel', category:'especial', color:'#dfc33a', ibu:'20–40', abv:'7,5–9,5%', description:'Clara, forte e seca, com caráter frutado, condimentado e alta complexidade.' }
];

const grid = document.querySelector('#beer-grid');
grid.innerHTML = beers.map((beer, index) => `
  <article class="beer-card reveal" data-category="${beer.category}" style="--accent:${beer.color}">
    <img src="assets/images/garrafas/garrafa-${beer.slug}-v2.png" alt="Garrafa Tapias Beer ${beer.name}" loading="lazy">
    <div class="beer-body">
      <div class="beer-heading"><div><span>Tapias Beer</span><h3>${beer.name}</h3></div><b class="beer-index">${String(index + 1).padStart(2,'0')}</b></div>
      <p>${beer.description}</p>
      <div class="beer-stats"><div><small>IBU</small><strong>${beer.ibu}</strong></div><div><small>ABV</small><strong>${beer.abv}</strong></div></div>
      <small class="reference-note">Faixa de referência do estilo</small>
    </div>
  </article>
`).join('');

const menu = document.querySelector('.nav');
const toggle = document.querySelector('.menu-toggle');
toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => menu.classList.remove('open')));

document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  document.querySelectorAll('.beer-card').forEach(card => card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter));
}));

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  }
}), { threshold:.06 });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
