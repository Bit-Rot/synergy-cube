const $ = selector => document.querySelector(selector);
const query = $('#query');
const controls = $('.controls');
const small = matchMedia('(max-width: 479px)');
function setHint() {
  query.placeholder = small.matches ? 'Card, keyword, or archetype' : 'Search by card, keyword, or archetype';
}
small.addEventListener('change', setHint);
setHint();
const palette = $('#palette');
const filter = $('#filter');
const viewer = $('#viewer');
const colors = { W: 'White', U: 'Blue', B: 'Black', R: 'Red', G: 'Green' };
const selected = new Set();
const normalize = text => text.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9+]+/g, ' ').trim();
const colorWords = new Map(Object.entries(colors).map(([key, name]) => [normalize(name), key]));
const mana = key => `<img src="assets/mana/${key}.svg" width="22" height="22" alt="${colors[key]}">`;
const local = new Set(decks.flatMap(d => d.cards.split('|').slice(0, 5)));
let opened = null;
let slides = [];
let current = 0;

function toggle(section, expand) {
  section.classList.toggle('open', expand);
  section.querySelector('button').setAttribute('aria-expanded', expand);
  section.querySelector('.fold').inert = !expand;
}

$('#primer-button').onclick = event => {
  const section = event.currentTarget.closest('section');
  toggle(section, !section.classList.contains('open'));
};

$('#more-button').onclick = event => {
  const group = event.currentTarget.parentElement;
  const expand = !group.classList.contains('open');
  toggle(group, expand);
  event.currentTarget.querySelector('span').textContent = expand ? 'Fewer draft tips' : 'More draft tips';
};

function showCard(index) {
  current = (index + slides.length) % slides.length;
  const name = slides[current];
  const {id} = cards[name];
  $('#card-name').textContent = name;
  $('#position').textContent = `${current + 1} / ${slides.length}`;
  const scan = new Image();
  scan.alt = name;
  scan.onerror = () => {
    const link = document.createElement('a');
    link.textContent = 'View ' + name + ' on Scryfall ↗';
    link.href = 'https://scryfall.com/search?q=' + encodeURIComponent('!"' + name + '"');
    link.target = '_blank';
    link.rel = 'noopener';
    scan.replaceWith(link);
  };
  scan.src = local.has(name) ? 'assets/cards/' + id + '.webp'
    : `https://assets.cubecobra.com/cardimages/${id}/normal.webp`;
  $('#scan').replaceChildren(scan);
}

$('#dismiss').onclick = () => viewer.close();
$('#prev').onclick = () => showCard(current - 1);
$('#next').onclick = () => showCard(current + 1);
viewer.onkeydown = event => {
  if (event.key === 'ArrowLeft') showCard(current - 1);
  if (event.key === 'ArrowRight') showCard(current + 1);
};
viewer.onclick = event => {
  if (event.target === viewer) viewer.close();
};
let startX;
$('#scan').ontouchstart = e => { startX = e.touches.length === 1 ? e.touches[0].clientX : null; };
$('#scan').ontouchend = e => {
  if (startX == null) return;
  const distance = e.changedTouches[0].clientX - startX;
  if (Math.abs(distance) > 50) showCard(current - Math.sign(distance));
  startX = null;
};

function renderCards(entry) {
  const {panel, picks, matches} = entry;
  const extras = matches.filter(name => !picks.includes(name)).slice(0, 5);
  const group = [...picks, ...extras];
  const strip = panel.querySelector('.strip');
  const support = panel.querySelector('.support');
  support.hidden = !extras.length;
  support.replaceChildren('Also matches ');
  strip.replaceChildren();
  group.forEach((name, i) => {
    const btn = document.createElement('button');
    btn.onclick = () => {
      slides = group;
      showCard(i);
      viewer.showModal();
    };
    if (i >= picks.length) {
      btn.textContent = name;
      support.append(btn);
    } else {
      btn.setAttribute('aria-label', 'Enlarge ' + name);
      if (matches.includes(name)) btn.classList.add('match');
      const img = new Image();
      img.alt = name;
      img.src = 'assets/cards/' + cards[name].id + '.webp';
      btn.append(img);
      strip.append(btn);
    }
  });
}

function expand(entry) {
  const old = opened;
  if (old) toggle(old.panel, false);
  opened = old === entry ? null : entry;
  if (!opened) return;
  renderCards(entry);
  toggle(entry.panel, true);
  // Measure after both folds settle, including when transitions are disabled.
  const animations = [old, entry].filter(Boolean).flatMap(item =>
    item.panel.querySelector('.fold').getAnimations().map(animation => animation.finished));
  Promise.allSettled(animations).then(() => {
    if (opened !== entry) return;
    const rect = entry.panel.getBoundingClientRect();
    const top = controls.offsetHeight + 5;
    if (rect.top < top || rect.bottom > innerHeight) {
      const offset = Math.min(rect.top - top, rect.bottom - innerHeight + 10);
      window.scrollBy({top:rect.top < top ? rect.top - top : offset,
        behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    }
  });
}

const fetchColors = {
  'Flooded Strand':'WU', 'Polluted Delta':'UB', 'Bloodstained Mire':'BR', 'Wooded Foothills':'RG',
  'Windswept Heath':'GW', 'Marsh Flats':'WB', 'Scalding Tarn':'UR', 'Verdant Catacombs':'BG',
  'Arid Mesa':'RW', 'Misty Rainforest':'GU'
};
const cardNames = new Map(Object.keys(cards).map(name => [normalize(name), name]));
const fixing = Object.keys(cards).filter(n => cards[n].fixing || fetchColors[n]);
const entries = decks.map((deck, index) => {
  const panel = document.createElement('article');
  panel.className = 'deck';
  panel.innerHTML = `
    <h3>
      <button class="title" aria-expanded="false" aria-controls="details-${index}">
        <span class="art"><img src="assets/art/${cards[deck.art].id}.webp" alt="" loading="${index < 5 ? 'eager' : 'lazy'}" style="object-position:center ${deck.focus || 42}%"></span>
        <span class="copy"><span class="name">${deck.name}</span><span class="summary">${deck.summary}</span></span>
        <span class="mana">${[...deck.colors].map(mana).join('')}</span>
        <svg class="chevron" aria-hidden="true"><use href="#down"/></svg>
      </button>
    </h3>
    <div id="details-${index}" class="fold" inert><div>
      <div class="body">
        <ul>${deck.tips.map(tip => '<li>' + tip + '</li>').join('')}</ul>
        <h4>Key cards</h4>
        <div class="strip"></div>
        <div class="support"></div>
      </div>
    </div></div>`;
  const names = deck.cards.split('|');
  // Include on-color fixing even if it isn't a signature card.
  const lands = fixing.filter(n => {
    const pair = cards[n].fixing || fetchColors[n];
    return [...deck.colors].filter(c => pair.includes(c)).length >= 2;
  });
  const pool = [...new Set([...names, ...lands])];
  const keywords = new Set(pool.flatMap(n => cards[n].keywords));
  const text = [deck.name, deck.tags, deck.summary, ...deck.tips, ...deck.colors.split('').map(c=>colors[c]),
    ...keywords, ...pool].map(normalize).join(' ');
  const entry = {deck, panel, text, pool, picks:names.slice(0, 5), matches:[], rank:0};
  panel.querySelector('.title').onclick = () => expand(entry);
  $('#list').append(panel);
  return entry;
});

function update() {
  const term = normalize(query.value);
  const words = term.split(' ');
  const exact = cardNames.get(term);
  let count = 0;
  for (const entry of entries) {
    const {deck, text, panel, pool} = entry;
    const relevant = exact ? pool.includes(exact) : words.every(w =>
      colorWords.has(w) ? deck.colors.includes(colorWords.get(w)) : text.includes(w));
    const visible = relevant && [...selected].every(c => deck.colors.includes(c));
    panel.hidden = !visible;
    if (visible) count++;
    entry.matches = visible && term.length > 2 ? (exact ? [exact] : pool.filter(n => normalize(n).includes(term))) : [];
    const title = normalize(deck.name);
    entry.rank = title === term ? 3 : title.includes(term) ? 2 : entry.matches.some(n => entry.picks.includes(n)) ? 1 : 0;
    if (opened === entry) {
      if (!visible) expand(entry);
      else renderCards(entry);
    }
  }
  // Reorder the DOM so keyboard navigation follows the visible results.
  const list = $('#list');
  const ranked = entries.slice().sort((a,b) => b.rank - a.rank);
  ranked.forEach(({panel}, i) => {
    if (list.children[i] !== panel) list.insertBefore(panel, list.children[i]);
  });
  $('#empty').hidden = count > 0;
  $('#count').textContent = count === decks.length ? count : count + ' of ' + decks.length;
  $('#clear').hidden = !query.value;
  $('#reset').hidden = !selected.size;
  filter.classList.toggle('active', selected.size > 0);
  for (const btn of $('#colors').children) btn.setAttribute('aria-pressed', selected.has(btn.value));
  if ($('.explorer').getBoundingClientRect().top < 0) {
    window.scrollBy(0, $('#list').getBoundingClientRect().top - controls.offsetHeight - 6);
  }
}

for (const key in colors) {
  const button = document.createElement('button');
  button.value = key;
  button.setAttribute('aria-label', colors[key]);
  button.title = 'Include ' + colors[key].toLowerCase();
  button.innerHTML = mana(key);
  button.onclick = () => {
    if (selected.has(key)) selected.delete(key);
    else selected.add(key);
    update();
  };
  $('#colors').append(button);
}
query.oninput = update;
$('.query').onclick = e => { if (!e.target.closest('button')) query.focus(); };
query.onkeydown = e => { if (e.key === 'Enter') query.blur(); };
$('#clear').onclick = () => { query.value = ''; update(); query.focus(); };
$('#reset').onclick = () => { selected.clear(); update(); };
$('#reset-all').onclick = () => { selected.clear(); query.value = ''; update(); query.focus(); };
filter.onclick = () => filter.setAttribute('aria-expanded', palette.classList.toggle('visible'));
update();
