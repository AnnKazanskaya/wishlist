const API = 'https://gobskuuufruwhkuovzzf.supabase.co/rest/v1/rpc/';
const KEY = 'sb_publishable_dUqkwOcFBUENInN9L9FRZA_5RbHW6k5'; // публичный ключ, секретов здесь нет
const $ = s => document.querySelector(s);
const items = window.GIFTS.flatMap(g => g.items);
const reserved = new Set();
const busy = new Set();
let loaded = false;

// метка телефона: по ней база понимает, кто может снять бронь
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} }
};
let token = store.get('wishlist-token');
if (!token) {
  token = [...crypto.getRandomValues(new Uint8Array(24))].map(b => b.toString(16).padStart(2, '0')).join('');
  store.set('wishlist-token', token);
}
let mine;
try { mine = new Set(JSON.parse(store.get('wishlist-mine') || '[]')); } catch { mine = new Set(); }
const saveMine = () => store.set('wishlist-mine', JSON.stringify([...mine]));

async function rpc(name, body = {}) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 12000);
  try {
    const r = await fetch(API + name, {
      method: 'POST', signal: ctl.signal,
      headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body)
    });
    if (!r.ok) throw new Error(r.status);
    return await r.json();
  } finally { clearTimeout(timer); }
}

const price = g => g.priceText || (g.price ? (g.approx ? '≈ ' : '') + g.price.toLocaleString('ru-RU') + ' <span class="rub">₽</span>' : 'Цена в магазине');
const link = g => `href="${g.url}" target="_blank" rel="noopener"`;

function card(g) {
  return `<article class="card ${g.tone}${g.wide ? ' wide' : ''}${g.cover ? ' cover' : ''}${g.close ? ' close' : ''}" id="${g.id}">
    <a class="pic" ${link(g)} tabindex="-1" aria-hidden="true"><img src="img/${g.img || g.id}.webp?v=4" alt="" loading="lazy" decoding="async"><span class="stamp">Забронирован</span></a>
    <div class="info">
      ${g.wide ? '' : `<p class="price${g.price ? '' : ' ask'}">${price(g)}</p>`}
      <h3><a ${link(g)}>${g.name}</a></h3>
      ${g.note ? `<p class="note">${g.note}</p>` : ''}
      ${g.wide ? `<p class="price">${price(g)}</p>` : ''}
    </div>
    <div class="acts">
      <button class="btn book" type="button" data-id="${g.id}" aria-label="Забронировать: ${g.name}">${g.book || 'Забронировать'}</button>
      <a class="btn go" ${link(g)} aria-label="${g.name}, открыть: ${g.shop}">${g.shop}<svg viewBox="0 0 7 12" aria-hidden="true"><path d="m1 1 5 5-5 5"/></svg></a>
      <p class="err" role="alert" hidden></p>
    </div>
  </article>`;
}
$('#list').innerHTML = window.GIFTS.map(s => `<section><h2>${s.group}</h2><div class="grid" style="--n:${s.items.length}">${s.items.map(card).join('')}</div></section>`).join('');

// предметы в нарисованной коробке: [id, слева %, сверху %, ширина %, поворот, номер слева %, номер сверху %]
[
  ['charger', 6, 31, 60, -3, 3, -5],
  ['patchwork', 68, 33, 23, 7, -8, 104],
  ['dryer', 40, 56, 15.5, 10, 88, 1],
  ['star-planner', 8, 61, 24, -5, 4, -9],
  ['punch', 71, 70, 21, 4, 58, -9],
  ['seneca', 55, 69, 16, -7, 0, -13]
].forEach(([id, l, t, w, r, bl, bt], i) => {
  const g = items.find(x => x.id === id);
  $('#box').insertAdjacentHTML('beforeend',
    `<a class="toy" href="#${id}" aria-label="${g.name}" style="left:${l}%;top:${t}%;width:${w}%"><img src="img/${id}.webp?v=3" alt="" style="rotate:${r}deg"><b style="left:${bl}%;top:${bt}%">( 0${i + 1} )</b></a>`);
});

function paint() {
  for (const g of items) {
    const el = document.getElementById(g.id), b = el.querySelector('.book');
    const t = reserved.has(g.id), m = t && mine.has(g.id);
    el.classList.toggle('taken', t);
    el.classList.toggle('mine', m);
    const label = busy.has(g.id) ? 'Секунду' : m ? 'Отменить бронь' : t ? (g.taken || 'Уже занят') : (g.book || 'Забронировать');
    if (b.textContent !== label) b.textContent = label;
    b.setAttribute('aria-label', `${label}: ${g.name}`);
    b.disabled = t && !m;
    el.querySelector('.stamp').textContent = m ? 'Дарю я' : 'Забронирован';
  }
  if (loaded) $('#count').textContent = `Свободно ${items.length - reserved.size} из ${items.length}`;
}

async function refresh() {
  if (busy.size) return;
  try {
    const list = await rpc('wl_list');
    if (busy.size) return; // пока грузили, человек уже нажал кнопку
    reserved.clear();
    list.forEach(id => reserved.add(id));
    mine.forEach(id => reserved.has(id) || mine.delete(id));
    saveMine();
    loaded = true;
    $('#offline').hidden = true;
  } catch {
    if (!loaded) { $('#offline').hidden = false; $('#count').textContent = `Подарков: ${items.length}`; }
  }
  paint();
}

$('#list').addEventListener('click', async e => {
  const b = e.target.closest('.book');
  if (!b) return;
  const id = b.dataset.id, err = b.parentElement.querySelector('.err');
  if (busy.has(id)) return;
  err.hidden = true;
  busy.add(id); paint();
  try {
    if (mine.has(id)) {
      await rpc('wl_release', { p_gift: id, p_token: token });
      mine.delete(id); reserved.delete(id);
    } else {
      const ok = await rpc('wl_reserve', { p_gift: id, p_token: token });
      reserved.add(id);
      if (ok) mine.add(id);
      else { err.textContent = 'Этот подарок только что забронировали'; err.hidden = false; }
    }
    saveMine();
  } catch {
    err.textContent = 'Не получилось, нажми ещё раз'; err.hidden = false;
  }
  busy.delete(id); paint();
});
$('#onlyFree').addEventListener('change', e => $('#list').classList.toggle('only-free', e.target.checked));

refresh();
setInterval(() => document.hidden || refresh(), 20000);
document.addEventListener('visibilitychange', () => document.hidden || refresh());
