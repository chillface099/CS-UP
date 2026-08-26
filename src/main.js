import { loadState, getState, setUser, addBalance, onStateChange, formatTokens } from './state.js';
import { loadSkins } from './skins.js';
import { initFeed } from './feed.js';
import * as upgradePage from './upgrade.js';
import * as profilePage from './profile.js';
import * as tosPage from './tos.js';

const pages = {
  upgrade: upgradePage,
  profile: profilePage,
  tos: tosPage
};

let currentPage = null;
let onlineCount = 1480 + Math.floor(Math.random() * 150);
let upgradeCount = 4845000 + Math.floor(Math.random() * 30000);

function getRoute() {
  const hash = location.hash.replace('#', '').replace('/', '') || 'upgrade';
  return pages[hash] ? hash : 'upgrade';
}

function shellHTML() {
  const s = getState();
  const u = s.user;
  const avatarTag = u?.avatar
    ? `<img src="${u.avatar}" alt="">`
    : (u?.name?.charAt(0)?.toUpperCase() || '?');

  return `
    <header class="header">
      <a class="header__brand" href="#upgrade">
        <img src="/logo.png" alt="CSup" class="brand-logo-img">
      </a>

      <div class="header__stats">
        <div class="header__stat-item">
          <div class="header__stat-label">Online</div>
          <div class="header__stat-val" id="s-online">${onlineCount.toLocaleString()}</div>
        </div>
        <div class="header__stat-item">
          <div class="header__stat-label">Upgrades</div>
          <div class="header__stat-val" id="s-upgrades">${upgradeCount.toLocaleString()}</div>
        </div>
      </div>

      <div class="header__spacer"></div>

      <div class="white-box-header">
        <iframe data-aa='2453426' src='//acceptable.a-ads.com/2453426/?size=Adaptive' style='border:0; padding:0; width:100%; height:100%; overflow:hidden; display:block; margin:auto'></iframe>
      </div>

      <div class="header__balance">
        <span class="tk"></span>
        <span id="bal-display">${formatTokens(s.balance)}</span>
      </div>

      <button class="header__topup" id="topup-btn">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M20 6h-2.18c.11-.31.18-.65.18-1a3 3 0 00-5.47-1.72L12 4l-.53-.72A3 3 0 006 4c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2z"/></svg>
        Top Up
      </button>

      <a class="header__nav-link" href="#profile">Profile</a>

      <div class="header__avatar" id="hdr-avatar" title="${u?.name || ''}">${avatarTag}</div>
    </header>

    <div class="layout">
      <aside class="feed">
        <div class="feed__head">Live Feed</div>
        <div class="feed__list" id="feed-list"></div>
      </aside>

      <div class="main" id="main-content"></div>
    </div>

    <div class="disclaimer">YOU CAN NOT DEPOSIT OR WITHDRAW HERE, THIS SITE IS PURELY FOR TESTING</div>

    <footer class="footer">
      <span>CS-UP &copy; 2026</span>
      <a href="#tos">Terms of Service</a>
    </footer>
  `;
}

function renderPage() {
  const route = getRoute();
  const page = pages[route];
  const main = document.getElementById('main-content');
  if (!main) return;

  if (currentPage?.destroy) currentPage.destroy();
  currentPage = page;
  main.innerHTML = page.render();
  if (page.init) page.init();

  document.querySelectorAll('.header__nav-link').forEach(link => {
    const href = link.getAttribute('href')?.replace('#', '') || '';
    link.classList.toggle('active', href === route);
  });
}

function updateHeader() {
  const s = getState();
  const b = document.getElementById('bal-display');
  if (b) b.textContent = formatTokens(s.balance);

  const av = document.getElementById('hdr-avatar');
  if (av && s.user) {
    av.innerHTML = s.user.avatar ? `<img src="${s.user.avatar}" alt="">` : s.user.name.charAt(0).toUpperCase();
    av.title = s.user.name;
  }
}
window.__updateHeader = updateHeader;

function showTopUp() {
  let selectedAmt = 0;

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal">
      <button class="modal__close" id="tu-close">&times;</button>
      <div class="modal__title">Top Up Virtual Balance</div>

      <div class="topup-presets">
        <div class="topup-preset" data-usd="5">
          <div class="topup-preset__usd">$5</div>
          <div class="topup-preset__tokens">500 tokens</div>
        </div>
        <div class="topup-preset" data-usd="30">
          <div class="topup-preset__usd">$30</div>
          <div class="topup-preset__tokens">3,000 tokens</div>
        </div>
        <div class="topup-preset" data-usd="100">
          <div class="topup-preset__usd">$100</div>
          <div class="topup-preset__tokens">10,000 tokens</div>
        </div>
        <div class="topup-preset" data-usd="250">
          <div class="topup-preset__usd">$250</div>
          <div class="topup-preset__tokens">25,000 tokens</div>
        </div>
      </div>

      <div class="topup-custom">
        <label>Custom Amount ($):</label>
        <input type="number" id="tu-custom" min="1" max="500" placeholder="1 – 500">
      </div>

      <div class="topup-conversion" id="tu-conv">
        Select a preset or enter a custom amount<br>
        <strong>0</strong> tokens
      </div>

      <button class="topup-submit" id="tu-submit" disabled>Top Up Balance</button>
    </div>
  `;
  document.body.appendChild(overlay);

  const customInput = overlay.querySelector('#tu-custom');
  const convBox = overlay.querySelector('#tu-conv');
  const submitBtn = overlay.querySelector('#tu-submit');
  const presetBoxes = overlay.querySelectorAll('.topup-preset');

  function updateConversion() {
    const tokens = selectedAmt * 100;
    convBox.innerHTML = `$${selectedAmt} USD = <strong>${tokens.toLocaleString()}</strong> tokens`;
    submitBtn.disabled = selectedAmt <= 0 || selectedAmt > 500;
  }

  presetBoxes.forEach(p => {
    p.addEventListener('click', () => {
      selectedAmt = parseInt(p.dataset.usd);
      customInput.value = selectedAmt;
      presetBoxes.forEach(pp => pp.classList.remove('active'));
      p.classList.add('active');
      updateConversion();
    });
  });

  customInput.addEventListener('input', () => {
    let val = parseInt(customInput.value) || 0;
    val = Math.min(500, Math.max(0, val));
    selectedAmt = val;
    presetBoxes.forEach(p => p.classList.toggle('active', parseInt(p.dataset.usd) === val));
    updateConversion();
  });

  submitBtn.addEventListener('click', () => {
    if (selectedAmt <= 0 || selectedAmt > 500) return;
    addBalance(selectedAmt * 100);
    overlay.remove();
    updateHeader();
    renderPage();
  });

  overlay.querySelector('#tu-close').addEventListener('click', () => overlay.remove());
  overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.remove(); });
}
window.__showTopUp = showTopUp;

function showLogin() {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal modal--login">
      <div class="login-header">
        <img src="/logo.png" alt="CSup" class="login-logo-img">
        <div class="modal__title" style="margin-top:14px;margin-bottom:6px">Welcome to CS-UP</div>
        <div style="font-size:13px;color:var(--text-muted);margin-bottom:20px">Enter a nickname to begin playing</div>
      </div>
      <div class="login-form">
        <input type="text" id="ln-name" placeholder="Enter username..." maxlength="16" autocomplete="off" autofocus>
        <button class="login-submit" id="ln-submit" disabled>Play Now</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const nameInput = overlay.querySelector('#ln-name');
  const submitBtn = overlay.querySelector('#ln-submit');

  const handleSubmit = () => {
    const name = nameInput.value.trim();
    if (!name) return;
    setUser(name, null);
    overlay.remove();
    bootApp();
  };

  nameInput.addEventListener('input', () => {
    submitBtn.disabled = !nameInput.value.trim();
  });

  nameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && nameInput.value.trim()) {
      handleSubmit();
    }
  });

  submitBtn.addEventListener('click', handleSubmit);
}

function startLiveCounters() {
  setInterval(() => {
    onlineCount += Math.floor(Math.random() * 5) - 2;
    onlineCount = Math.max(900, Math.min(2200, onlineCount));
    upgradeCount += Math.floor(Math.random() * 12) + 2;

    const el1 = document.getElementById('s-online');
    const el2 = document.getElementById('s-upgrades');
    if (el1) el1.textContent = onlineCount.toLocaleString();
    if (el2) el2.textContent = upgradeCount.toLocaleString();
  }, 3000);
}

async function bootApp() {
  const app = document.getElementById('app');
  app.innerHTML = shellHTML();

  await loadSkins();
  initFeed(document.getElementById('feed-list'));

  renderPage();
  startLiveCounters();

  document.getElementById('topup-btn')?.addEventListener('click', showTopUp);
  document.getElementById('hdr-avatar')?.addEventListener('click', () => { location.hash = 'profile'; });
  window.addEventListener('hashchange', renderPage);
  onStateChange(updateHeader);
}

function main() {
  loadState();
  const s = getState();
  if (!s.user) {
    showLogin();
  } else {
    bootApp();
  }
}

main();
