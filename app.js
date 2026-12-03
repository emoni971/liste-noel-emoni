{
const $ = (s) => document.querySelector(s);
const root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;

/* ================= ouverture ================= */
const intro = $('#intro'), zoom = $('#zoom'), music = $('#music'), mute = $('#mute');
root.classList.add('locked');
mute.classList.add('gone');
{
  let g = '';
  for (let x = -1300; x < 1700; x += 18 + rnd() * 14) { const y = 596 + rnd() * 22, k = .55 + rnd() * .5; g += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${k.toFixed(2)})"><use href="#t"/></g>`; }
  $('#forest').innerHTML = '<path d="M-1300 610Q200 580 1700 606V700H-1300Z" fill="#eaf1f6"/>' + g;
  const h = $('#h1');
  h.innerHTML = h.textContent.split(' ').map((w, i) => `<span style="transition-delay:${(1.8 + i * .16).toFixed(2)}s">${esc(w)}</span>`).join(' ');
  requestAnimationFrame(() => requestAnimationFrame(() => { zoom.classList.remove('pre'); zoom.classList.add('lit'); intro.classList.add('shown'); }));
  const L = $('#lights');
  [[160,196,236,192],[146,258,252,250],[128,330,268,322],[110,410,286,400]].forEach(([x1,y1,x2,y2]) => {
    for (let t = .08; t < 1; t += .14) { const x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * 14;
      L.insertAdjacentHTML('beforeend', `<circle class="tw" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" style="animation-delay:${(rnd() * 2.4).toFixed(2)}s"/>`); }
  });
}

/* écran large (ordinateur) : on montre toute la vallée au lieu de zoomer */
{
  const sc = document.querySelector('#intro .scene');
  const fit = () => { const wide = innerWidth / innerHeight > .62; sc.setAttribute('preserveAspectRatio', wide ? 'xMidYMax meet' : 'xMidYMax slice'); sc.style.overflow = wide ? 'visible' : ''; };
  fit(); addEventListener('resize', fit);
}
/* neige : une fonction pour les deux toiles, en pause quand on ne la voit pas */
const snow = (cv, n) => {
  const ctx = cv.getContext('2d'); let W = 0, H = 0, on = true, vis = true; const fl = [];
  const size = () => { const d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); if (still) draw(); };
  for (let i = 0; i < n; i++) { const z = Math.random(); fl.push({ x: Math.random(), y: Math.random(), r: .7 + z * 2.6, v: .2 + z * .6, p: Math.random() * 6, a: .45 + z * .5 }); }
  const draw = () => { ctx.clearRect(0, 0, W, H); for (const f of fl) { ctx.fillStyle = `rgba(255,255,255,${f.a})`; ctx.beginPath(); ctx.arc(f.x * W + Math.sin(f.p) * 8, f.y * H, f.r, 0, 7); ctx.fill(); } };
  const ro = new ResizeObserver(size); ro.observe(cv); size();
  const io = new IntersectionObserver((e) => { vis = e[0].isIntersecting; }); io.observe(cv);
  const tick = () => { if (!on) return; if (vis && !document.hidden) { for (const f of fl) { f.y += f.v / H * 1.5; f.p += .01; if (f.y > 1.02) { f.y = -.02; f.x = Math.random(); } } draw(); } requestAnimationFrame(tick); };
  still ? draw() : requestAnimationFrame(tick);
  return () => { on = false; ro.disconnect(); io.disconnect(); };
};
const stopIntroSnow = snow($('#snowI'), 90);
snow($('#snow'), 60);

/* musique : un vrai fichier audio, lancé au toucher (fonctionne aussi en mode silencieux sur iPhone) */
let muted = false;
const play = () => { const p = music.play(); if (p) p.catch(() => {}); };
const setMuted = (m) => { muted = m; mute.setAttribute('aria-pressed', m); mute.setAttribute('aria-label', m ? 'Remettre la musique' : 'Couper la musique'); m ? music.pause() : play(); };
mute.addEventListener('click', () => setMuted(!muted));
document.addEventListener('visibilitychange', () => { if (document.hidden) music.pause(); else if (!muted && entered) play(); });

let entered = false;
const enter = () => {
  if (entered) return; entered = true;
  music.volume = .7; play();
  const r = $('#door').getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  zoom.style.transformOrigin = `${cx}px ${cy}px`;
  intro.style.setProperty('--ox', cx + 'px'); intro.style.setProperty('--oy', cy + 'px');
  intro.classList.add('into'); zoom.style.transform = 'scale(14)';
  setTimeout(() => { intro.classList.add('fade'); root.classList.remove('locked'); mute.classList.remove('gone'); }, still ? 0 : 1500);
  setTimeout(() => { intro.classList.add('gone'); stopIntroSnow(); }, still ? 20 : 2200);
};
$('#go').addEventListener('click', enter);
$('#skip').addEventListener('click', enter);

/* ================= la liste ================= */
const pin = (q) => 'https://www.pinterest.fr/search/pins/?q=' + encodeURIComponent(q);
const ggl = (q) => 'https://www.google.com/search?q=' + encodeURIComponent(q);
const visual = (g, i) => (g.photos && g.photos.length)
  ? `<img src="${esc(g.photos[0])}" alt="" loading="lazy" style="object-position:${esc(g.cadrage || '50% 50%')}">`
  : window.illustration(g.illustration);
const ballHTML = (g, i) => `<div class="ball v${i % 4}">${visual(g, i)}</div>`;
let DATA = { cadeaux: [], idees: [] };

const renderList = () => {
  $('#nb').textContent = DATA.cadeaux.length;
  $('#nbi').textContent = DATA.idees.length;
  $('#boules').innerHTML = DATA.cadeaux.map((g, i) => `
    <button class="boule" type="button" data-i="${i}">
      <div class="orn" style="animation-delay:${(-i * .9).toFixed(1)}s"><span class="capb"></span>${ballHTML(g, i)}</div>
      <span class="bname">${esc(g.nom)}</span><span class="bprice">${esc(g.prix)}</span>
    </button>`).join('');
};
$('#boules').addEventListener('click', (e) => { const b = e.target.closest('.boule'); if (b) openSheet(DATA.cadeaux[+b.dataset.i], +b.dataset.i, b); });

/* ================= fiche détail ================= */
const sheet = $('#sheet'); let lastFocus = null;
const openSheet = (g, i, from) => {
  lastFocus = from || document.activeElement;
  const photos = g.photos || [];
  $('#sGal').innerHTML = photos.length
    ? photos.map((p, k) => `<img src="${esc(p)}" alt="Inspiration : ${esc(g.nom)}"${k ? '' : ` style="object-position:${esc(g.cadrage || '50% 50%')}"`}>`).join('')
    : `<div class="ill v${i % 4}">${window.illustration(g.illustration)}</div>`;
  const old = sheet.querySelector('.gdots'); if (old) old.remove();
  if (photos.length > 1) {
    $('#sGal').insertAdjacentHTML('afterend', `<div class="gdots">${photos.map((_, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</div>`);
  }
  $('#sTitle').textContent = g.nom;
  $('#sPrice').textContent = g.prix || '';
  $('#sDesc').textContent = g.description || '';
  const btns = [];
  if (g.lien) btns.push(`<a class="btn" href="${esc(g.lien)}" target="_blank" rel="noopener">Voir le produit</a>`);
  if (g.inspiration) btns.push(`<a class="btn${g.lien ? ' alt' : ''}" href="${esc(pin(g.inspiration))}" target="_blank" rel="noopener">Voir l'inspiration sur Pinterest</a>`);
  if (g.recherche && !g.lien) btns.push(`<a class="btn${btns.length ? ' alt' : ''}" href="${esc(ggl(g.recherche))}" target="_blank" rel="noopener">Chercher en ligne</a>`);
  $('#sBtns').innerHTML = btns.join('');
  sheet.hidden = false;
  sheet.querySelector('.panel').scrollTop = 0; $('#sGal').scrollLeft = 0;
  sheet.querySelector('.close').focus({ preventScroll: true });
};
const closeSheet = () => { sheet.hidden = true; if (lastFocus) lastFocus.focus({ preventScroll: true }); };
sheet.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeSheet(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sheet.hidden) closeSheet(); });
$('#sGal').addEventListener('scroll', () => {
  const g = $('#sGal'), k = Math.round(g.scrollLeft / g.clientWidth);
  sheet.querySelectorAll('.gdots i').forEach((d, j) => d.classList.toggle('on', j === k));
}, { passive: true });

/* ================= le jeu de la lutine ================= */
const Q = [
  { t: 'Quel budget as-tu en tête ?', k: 'budget', o: [['petit', 'Moins de 30 €'], ['moyen', 'Entre 30 et 80 €'], ['grand', 'Plus de 80 €', 'Parfait pour un cadeau commun'], ['any', 'Peu importe']] },
  { t: 'Plutôt un objet ou un moment ?', k: 'genre', o: [['objet', 'Un objet à déballer'], ['moment', 'Un moment à vivre'], ['any', 'Les deux me vont']] },
  { t: 'Quelle ambiance te tente ?', k: 'ambiance', o: [['cocooning', 'Cocooning', 'Doux, chaud, réconfortant'], ['bien-etre', 'Bien-être', 'Prendre soin de soi'], ['pratique', 'Pratique', 'Utile tous les jours'], ['elegant', 'Élégant', 'Joli et raffiné']] },
  { t: 'Tu offres seul·e ou à plusieurs ?', k: 'qui', o: [['seul', 'Seul·e'], ['plusieurs', 'À plusieurs']] }
];
const lutine = document.querySelector('.nini');
const bubble = $('#bubble'), answers = $('#answers'), results = $('#results'), dots = [...document.querySelectorAll('#dots i')];
let step = 0, picks = {};
const cheer = () => { lutine.classList.remove('happy'); void lutine.getBoundingClientRect(); lutine.classList.add('happy'); };
const ask = () => {
  const q = Q[step];
  dots.forEach((d, i) => d.classList.toggle('on', i <= step));
  bubble.textContent = q.t;
  answers.innerHTML = q.o.map(([v, l, s]) => `<button type="button" class="ans" data-v="${v}"><span>${esc(l)}${s ? `<small>${esc(s)}</small>` : ''}</span></button>`).join('');
};
const near = { petit: ['moyen'], moyen: ['petit', 'grand'], grand: ['moyen'] };
const score = (g) => {
  let s = rnd() * .5;
  if (picks.budget === 'any') s += 1; else if (g.budget === picks.budget) s += 3; else if (near[picks.budget].includes(g.budget)) s += 1;
  if (picks.genre === 'any' || g.genre === picks.genre) s += 2;
  if (g.ambiance === picks.ambiance) s += 2.5;
  if (picks.qui === 'plusieurs') s += g.aPlusieurs ? 2.5 : 0;
  else { if (!g.aPlusieurs) s += 1; if (g.budget === 'grand' && picks.budget !== 'grand') s -= 1; }
  return s;
};
const finish = () => {
  seed = (Date.now() % 100000) + 7;
  const top = DATA.cadeaux.map((g, i) => ({ g, i, s: score(g) })).sort((a, b) => b.s - a.s).slice(0, 3);
  const pool = DATA.idees.filter((d) => d.ambiance === picks.ambiance);
  const list = pool.length ? pool : DATA.idees;
  const surprise = list[Math.floor(rnd() * list.length)];
  dots.forEach((d) => d.classList.add('on'));
  bubble.textContent = 'Voilà mes 3 idées préférées pour toi, et une petite surprise en plus !';
  cheer();
  results.innerHTML = top.map(({ g, i }, k) => `
    <button class="rcard" type="button" data-i="${i}" style="animation-delay:${k * .12}s">${ballHTML(g, i)}<div><em>Idée n°${k + 1}</em><b>${esc(g.nom)}</b><span>${esc(g.prix)}</span></div></button>`).join('')
    + (surprise ? `<button class="rcard surprise" type="button" data-s="${DATA.idees.indexOf(surprise)}" style="animation-delay:.36s"><div class="ball v2">${window.illustration(surprise.illustration)}</div><div><em>La surprise de Nini</em><b>${esc(surprise.nom)}</b><span>${esc(surprise.prix)}</span></div></button>` : '');
  answers.innerHTML = '<button type="button" class="ans main" id="again">Rejouer</button>';
};
answers.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'start' || b.id === 'again') { step = 0; picks = {}; results.innerHTML = ''; ask(); return; }
  picks[Q[step].k] = b.dataset.v; step++;
  if (step < Q.length) { cheer(); ask(); } else finish();
});
results.addEventListener('click', (e) => {
  const b = e.target.closest('.rcard'); if (!b) return;
  if (b.dataset.i != null) openSheet(DATA.cadeaux[+b.dataset.i], +b.dataset.i, b);
  else { const d = DATA.idees[+b.dataset.s]; openSheet({ ...d, photos: [], illustration: d.illustration }, 2, b); }
});

/* ================= les paquets ================= */
const papers = [['#b0263f','#8a1a2f','#f3d79a'],['#fffaf2','#eadbc4','#b0263f'],['#2f7d57','#1d5a40','#f3d79a'],['#f4bfb6','#df958a','#1d5a40'],['#e2b05e','#b9843a','#b0263f'],['#d9e7f2','#a9c2d8','#b0263f']];
const box = (i) => { const [a, b, r] = papers[i % papers.length]; return `
  <svg viewBox="0 0 160 160" aria-hidden="true">
    <ellipse cx="80" cy="152" rx="62" ry="6" fill="#3a1220" opacity=".12"/>
    <rect x="22" y="66" width="116" height="84" rx="5" fill="${a}"/><rect x="86" y="66" width="52" height="84" rx="5" fill="${b}"/>
    <rect x="72" y="66" width="16" height="84" fill="${r}"/>
    <g class="plid"><rect x="14" y="48" width="132" height="24" rx="5" fill="${a}"/><rect x="88" y="48" width="58" height="24" rx="5" fill="${b}"/><rect x="72" y="48" width="16" height="24" fill="${r}"/>
      <path d="M80 48C60 18 36 26 46 42 52 52 70 50 80 48ZM80 48C100 18 124 26 114 42 108 52 90 50 80 48Z" fill="${r}"/><circle cx="80" cy="47" r="7" fill="${r}"/></g>
  </svg>`; };
const renderIdeas = () => {
  $('#paquets').innerHTML = DATA.idees.map((d, i) => `
    <div class="paquet">
      <div class="pcard" aria-live="polite">${window.illustration(d.illustration)}<b>${esc(d.nom)}</b><p>${esc(d.description)}</p><span class="pp">${esc(d.prix)}</span>${d.recherche ? `<a href="${esc(ggl(d.recherche))}" target="_blank" rel="noopener">Chercher en ligne</a>` : ''}</div>
      <button class="pbtn" type="button" aria-label="Ouvrir le paquet ${i + 1}">${box(i)}<span>Paquet n°${i + 1}</span></button>
    </div>`).join('');
};
$('#paquets').addEventListener('click', (e) => { const b = e.target.closest('.pbtn'); if (b) b.parentElement.classList.add('open'); });

/* ================= chargement des données ================= */
fetch('gifts.json', { cache: 'no-cache' }).then((r) => r.json()).then((d) => {
  DATA = { cadeaux: d.cadeaux || [], idees: d.idees || [] };
  renderList(); renderIdeas();
}).catch(() => { $('#boules').innerHTML = '<p class="wait">Oups, la liste n\'a pas pu se charger. Recharge la page.</p>'; });
}
