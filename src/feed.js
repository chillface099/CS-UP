import { getSkins } from './skins.js';
import { formatTokens } from './state.js';

let _interval = null;
let _feedEl = null;

function rand(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function genItem() {
  const skins = getSkins();
  if (!skins.length) return null;
  const skin = rand(skins);
  const pct = (3 + Math.random() * 92).toFixed(1);
  const won = Math.random() < (parseFloat(pct) / 100) * 0.88;
  return { skin, pct, won };
}

function renderItem(item) {
  const el = document.createElement('div');
  el.className = 'feed__item';
  el.innerHTML = `
    <img class="feed__item-img" src="${item.skin.image}" alt="" loading="lazy" onerror="this.style.display='none'">
    <div class="feed__item-info">
      <div class="feed__item-skin" style="color:${item.skin.rarityColor}">${item.skin.pattern || item.skin.weapon}</div>
      <div class="feed__item-price"><span class="tk tk--sm"></span> ${formatTokens(item.skin.price)}</div>
    </div>
    <div class="feed__item-pct ${item.won ? 'win' : 'lose'}">${item.won ? '↑' : '↓'}${item.pct}%</div>
  `;
  return el;
}

export function initFeed(el) {
  _feedEl = el;
  if (!_feedEl) return;
  const skins = getSkins();
  if (skins.length) {
    for (let i = 0; i < 18; i++) {
      const item = genItem();
      if (item) _feedEl.appendChild(renderItem(item));
    }
  }
  startFeed();
}

function startFeed() {
  if (_interval) return;
  _interval = setInterval(() => {
    if (!_feedEl || !getSkins().length) return;
    const item = genItem();
    if (!item) return;
    _feedEl.prepend(renderItem(item));
    while (_feedEl.children.length > 30) _feedEl.removeChild(_feedEl.lastChild);
  }, 1800 + Math.random() * 3200);
}

export function stopFeed() {
  if (_interval) { clearInterval(_interval); _interval = null; }
}
