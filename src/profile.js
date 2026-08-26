import { getState, updateAvatar, formatTokens } from './state.js';

let _cleanup = [];
let _tab = 'history';

export function render() {
  const s = getState();
  const user = s.user || { name: 'User', avatar: null, id: 0 };
  const profit = s.stats.profit;
  const profitClass = profit >= 0 ? 'positive' : 'negative';
  const profitSign = profit >= 0 ? '+' : '';
  const best = s.stats.bestDrop;

  const avatarHTML = user.avatar
    ? `<img src="${user.avatar}" alt="">`
    : user.name.charAt(0).toUpperCase();

  const bestHTML = best
    ? `${best.image ? `<img class="profile__best-drop-img" src="${best.image}" alt="">` : ''}
       <div style="font-size:13px;font-weight:700">${best.name}</div>
       <div style="font-size:11px;color:var(--text-dim)">${best.wear || ''}</div>
       <div style="display:flex;align-items:center;gap:4px;font-size:16px;font-weight:800;color:var(--primary)"><span class="tk"></span> ${formatTokens(best.value)}</div>`
    : `<div class="profile__best-drop-empty">Will be displayed after first game</div>`;

  const historyHTML = s.history.length
    ? s.history.slice(0, 30).map(h => `
      <div class="profile__history-item">
        ${h.skin.image ? `<img class="profile__history-img" src="${h.skin.image}" alt="" loading="lazy">` : '<div class="profile__history-img"></div>'}
        <div class="profile__history-info">
          <div class="profile__history-name">${h.skin.name}</div>
          <div class="profile__history-meta">${h.chance.toFixed(1)}% chance · Roll: ${h.roll.toFixed(2)}</div>
        </div>
        <div class="profile__history-result ${h.won ? 'win' : 'lose'}">
          ${h.won ? '+' : '-'}<span class="tk tk--sm"></span> ${formatTokens(h.won ? h.payout : h.wager)}
        </div>
      </div>`).join('')
    : '<div style="padding:20px;text-align:center;color:var(--text-muted)">No upgrades yet</div>';

  return `
    <div class="profile">
      <div class="profile__card">
        <div class="profile__user">
          <div class="profile__avatar" id="profile-avatar-btn" title="Change avatar">
            ${avatarHTML}
          </div>
          <div class="profile__name">${user.name}</div>
          <div class="profile__id" style="color:var(--primary)">ID ${user.id}</div>
        </div>

        <div class="profile__balance-section">
          <div class="profile__balance-title">Balance</div>
          <div class="profile__balance-amount">
            <span class="tk tk--lg"></span>
            ${formatTokens(s.balance)}
          </div>
          <button class="profile__topup-btn" id="profile-topup">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M20 6h-2.18c.11-.31.18-.65.18-1a3 3 0 00-5.47-1.72L12 4l-.53-.72A3 3 0 006 4c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2z"/></svg>
            Top up balance
          </button>
        </div>

        <div class="profile__best-drop">
          <div class="profile__best-drop-title">Best drop</div>
          ${bestHTML}
        </div>
      </div>

      <div class="profile__stats">
        <div class="profile__stat">
          <div class="profile__stat-val">${formatTokens(s.stats.deposited)}</div>
          <div class="profile__stat-label">Deposited</div>
        </div>
        <div class="profile__stat">
          <div class="profile__stat-val ${profitClass}">${profitSign}${formatTokens(Math.abs(profit))}</div>
          <div class="profile__stat-label">Profit</div>
        </div>
        <div class="profile__stat">
          <div class="profile__stat-val">${s.stats.upgrades}</div>
          <div class="profile__stat-label">Upgrades</div>
        </div>
        <div class="profile__stat">
          <div class="profile__stat-val">${s.stats.upgrades ? ((s.stats.wins / s.stats.upgrades) * 100).toFixed(1) + '%' : '0%'}</div>
          <div class="profile__stat-label">Win Rate</div>
        </div>
      </div>

      <div class="profile__tabs">
        <button class="profile__tab ${_tab === 'history' ? 'active' : ''}" data-tab="history">Games history</button>
        <button class="profile__tab ${_tab === 'inventory' ? 'active' : ''}" data-tab="inventory">Inventory</button>
      </div>

      <div class="profile__tab-content" id="profile-tab-content">
        ${_tab === 'history' ? historyHTML : '<div style="padding:20px;text-align:center;color:var(--text-muted)">You don\'t have any items yet</div>'}
      </div>
    </div>
    <input type="file" id="avatar-file-input" accept="image/*" style="display:none">
  `;
}

export function init() {
  const avatarBtn = document.getElementById('profile-avatar-btn');
  const fileInput = document.getElementById('avatar-file-input');
  const topupBtn = document.getElementById('profile-topup');

  if (avatarBtn && fileInput) {
    const handler = () => fileInput.click();
    avatarBtn.addEventListener('click', handler);
    _cleanup.push(() => avatarBtn.removeEventListener('click', handler));

    const fileHandler = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        updateAvatar(ev.target.result);
        // re-render
        const main = document.querySelector('.main');
        if (main) {
          main.innerHTML = render();
          init();
        }
        if (window.__updateHeader) window.__updateHeader();
      };
      reader.readAsDataURL(file);
    };
    fileInput.addEventListener('change', fileHandler);
    _cleanup.push(() => fileInput.removeEventListener('change', fileHandler));
  }

  if (topupBtn) {
    const handler = () => {
      if (window.__showTopUp) window.__showTopUp();
    };
    topupBtn.addEventListener('click', handler);
    _cleanup.push(() => topupBtn.removeEventListener('click', handler));
  }

  // tabs
  document.querySelectorAll('[data-tab]').forEach(btn => {
    const handler = () => {
      _tab = btn.dataset.tab;
      document.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === _tab));
      const content = document.getElementById('profile-tab-content');
      if (content) {
        if (_tab === 'history') {
          const s = getState();
          content.innerHTML = s.history.length
            ? s.history.slice(0, 30).map(h => `
              <div class="profile__history-item">
                ${h.skin.image ? `<img class="profile__history-img" src="${h.skin.image}" alt="" loading="lazy">` : '<div class="profile__history-img"></div>'}
                <div class="profile__history-info">
                  <div class="profile__history-name">${h.skin.name}</div>
                  <div class="profile__history-meta">${h.chance.toFixed(1)}% chance · Roll: ${h.roll.toFixed(2)}</div>
                </div>
                <div class="profile__history-result ${h.won ? 'win' : 'lose'}">
                  ${h.won ? '+' : '-'}<span class="tk tk--sm"></span> ${formatTokens(h.won ? h.payout : h.wager)}
                </div>
              </div>`).join('')
            : '<div style="padding:20px;text-align:center;color:var(--text-muted)">No upgrades yet</div>';
        } else {
          content.innerHTML = '<div style="padding:20px;text-align:center;color:var(--text-muted)">You don\'t have any items yet</div>';
        }
      }
    };
    btn.addEventListener('click', handler);
    _cleanup.push(() => btn.removeEventListener('click', handler));
  });
}

export function destroy() {
  _cleanup.forEach(fn => fn());
  _cleanup = [];
}
