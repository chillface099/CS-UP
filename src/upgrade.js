import { getBalance, recordUpgrade, formatTokens } from './state.js';
import { getSkins, getAffordable, getTargets, getRarityColor } from './skins.js';

let _pickedSkin = null;   // Skin to wager
let _targetSkin = null;   // Skin to upgrade to
let _rolling = false;
let _ouMode = 'over';     // 'over' or 'under'
let _activeFilter = null; // { type: 'mult'|'pct', val: number }
let _searchL = '';
let _searchR = '';
let _sortR = 'price';     // 'price' | 'rarity'
let _cleanup = [];
let _consecutiveWins = 0;

function calcChance() {
  if (!_pickedSkin || !_targetSkin || _targetSkin.price <= 0) return 50;
  const raw = (_pickedSkin.price / _targetSkin.price) * 100;
  return Math.min(95, Math.max(0.5, raw));
}

function chanceLabel(p) {
  if (p >= 60) return 'high chance';
  if (p >= 35) return 'medium chance';
  return 'low chance';
}

function gaugeColor(p) {
  if (p >= 55) return '#10b981';
  if (p >= 30) return '#f59e0b';
  return '#f43f5e';
}

// Build 360-degree circular gauge SVG
function buildGaugeSVG(pct, ou) {
  const cx = 180, cy = 180, r = 140;
  const strokeW = 24;
  const circ = 2 * Math.PI * r;
  const fillDeg = (pct / 100) * 360;
  const fillLen = (pct / 100) * circ;
  const gapLen = circ - fillLen;

  // OVER: Fill is centered at the bottom (6 o'clock = 90 deg in SVG circle coordinates)
  // UNDER: Fill is centered at the top (12 o'clock = 270 deg in SVG circle coordinates)
  const baseCenterDeg = ou === 'over' ? 90 : 270;
  const rot = baseCenterDeg - (fillDeg / 2);

  // 48 radial tick lines outside the ring
  let ticks = '';
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * 360 - 90;
    const rad = (a * Math.PI) / 180;
    const isMajor = i % 6 === 0;
    const x1 = cx + (r + (strokeW / 2) + 3) * Math.cos(rad);
    const y1 = cy + (r + (strokeW / 2) + 3) * Math.sin(rad);
    const x2 = cx + (r + (strokeW / 2) + (isMajor ? 12 : 6)) * Math.cos(rad);
    const y2 = cy + (r + (strokeW / 2) + (isMajor ? 12 : 6)) * Math.sin(rad);
    const tickCol = isMajor ? 'rgba(217, 70, 239, 0.45)' : 'rgba(255, 255, 255, 0.10)';
    ticks += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${tickCol}" stroke-width="${isMajor ? 1.5 : 1}"/>`;
  }

  // Text markings at 50% (left & right) and 100% (top)
  const markings = `
    <text x="${cx - r - (strokeW/2) - 14}" y="${cy + 4}" text-anchor="middle" fill="#8896ab" font-size="10" font-weight="700">50%</text>
    <text x="${cx + r + (strokeW/2) + 14}" y="${cy + 4}" text-anchor="middle" fill="#8896ab" font-size="10" font-weight="700">50%</text>
    <text x="${cx}" y="${cy - r - (strokeW/2) - 10}" text-anchor="middle" fill="#8896ab" font-size="10" font-weight="700">100%</text>
  `;

  return `
    <svg viewBox="0 0 360 360" id="gauge-svg">
      <defs>
        <linearGradient id="neonGradient" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stop-color="#f43f5e"/>
          <stop offset="35%" stop-color="#ec4899"/>
          <stop offset="70%" stop-color="#d946ef"/>
          <stop offset="100%" stop-color="#a855f7"/>
        </linearGradient>
      </defs>
      ${ticks}
      <!-- Outer & Inner Track Borders -->
      <circle cx="${cx}" cy="${cy}" r="${r + (strokeW/2)}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(22, 16, 36, 0.95)" stroke-width="${strokeW}"/>
      <circle cx="${cx}" cy="${cy}" r="${r - (strokeW/2)}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      
      <!-- Filled Winning Arc -->
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none"
        stroke="url(#neonGradient)" stroke-width="${strokeW}"
        stroke-dasharray="${fillLen} ${gapLen}"
        stroke-linecap="butt"
        transform="rotate(${rot} ${cx} ${cy})"
        id="gauge-arc"/>
      
      ${markings}

      <!-- Center Pointer Arrow (Initial position pointing up from bottom) -->
      <g id="gauge-pointer" style="transform-origin: ${cx}px ${cy}px; transform: rotate(${ou === 'over' ? 0 : 180}deg)">
        <polygon points="${cx},${cy + r - 10} ${cx - 8},${cy + r + 12} ${cx + 8},${cy + r + 12}" fill="#f43f5e"/>
        <line x1="${cx}" y1="${cy + r - 10}" x2="${cx}" y2="${cy + 55}" stroke="#ec4899" stroke-width="2" stroke-dasharray="3 3" opacity="0.75"/>
      </g>
    </svg>
  `;
}

function skinCardHTML(skin, selected, panelKey) {
  const rarityColor = skin.rarityColor || getRarityColor(skin.rarityId);
  const imgTag = skin.image
    ? `<img class="skin-card__img" src="${skin.image}" alt="${skin.name}" loading="lazy" onerror="this.style.opacity='0.25'">`
    : `<div class="skin-card__img" style="background:var(--bg-input);border-radius:6px"></div>`;
  
  return `
    <div class="skin-card${selected ? ' selected' : ''}" data-id="${skin.id}" data-panel="${panelKey}" style="--card-rarity:${rarityColor}">
      ${imgTag}
      <div class="skin-card__name" title="${skin.name}">${skin.pattern || skin.weapon}</div>
      <div class="skin-card__wear">${skin.wear}</div>
      <div class="skin-card__price"><span class="tk tk--sm"></span> ${formatTokens(skin.price)}</div>
    </div>
  `;
}

function arrowsSVG() {
  return `<svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="var(--primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.6">
    <polyline points="17 11 12 6 7 11"/>
    <polyline points="17 18 12 13 7 18"/>
  </svg>`;
}

function centerArrowIconSVG() {
  return `<svg viewBox="0 0 24 24" width="30" height="30" class="gauge__center-icon" fill="none" stroke="url(#neonGradient)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="17 12 12 7 7 12"/>
    <polyline points="17 17 12 12 7 17"/>
  </svg>`;
}

function searchSVG() {
  return `<svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>`;
}

export function render() {
  const bal = getBalance();
  const pct = calcChance();
  const label = chanceLabel(pct);
  const color = gaugeColor(pct);

  return `
    <div class="upgrade-top-logo">
      <img src="/logo.png" alt="CSup">
    </div>

    <div class="upgrade-panels">
      <!-- Left Panel: Selected Wager Skin -->
      <div class="upgrade-panel" id="panel-left">
        <div class="upgrade-panel__title">Select skins and balance to use</div>
        ${_pickedSkin
          ? `<div class="upgrade-panel__selected">
              ${_pickedSkin.image ? `<img class="upgrade-panel__skin-img" src="${_pickedSkin.image}" alt="">` : ''}
              <div class="upgrade-panel__skin-name">${_pickedSkin.pattern || _pickedSkin.weapon}</div>
              <div class="upgrade-panel__skin-wear">${_pickedSkin.wear}</div>
              <div class="upgrade-panel__skin-price"><span class="tk"></span> ${formatTokens(_pickedSkin.price)}</div>
            </div>`
          : `<div class="upgrade-panel__empty">${arrowsSVG()}<span>Pick from My skins</span></div>`}
      </div>

      <!-- Center: 360 Circle Gauge -->
      <div class="gauge-wrap">
        <div class="gauge" id="gauge">
          ${buildGaugeSVG(pct, _ouMode)}
          <div class="gauge__center">
            ${centerArrowIconSVG()}
            <div class="gauge__pct-num" id="gauge-num" style="color:${color}">${pct.toFixed(2)}%</div>
            <div class="gauge__pct-label" id="gauge-lbl">${label}</div>
          </div>
        </div>
      </div>

      <!-- Right Panel: Selected Target Skin -->
      <div class="upgrade-panel" id="panel-right">
        <div class="upgrade-panel__title">Select skin for upgrade</div>
        ${_targetSkin
          ? `<div class="upgrade-panel__selected">
              ${_targetSkin.image ? `<img class="upgrade-panel__skin-img" src="${_targetSkin.image}" alt="">` : ''}
              <div class="upgrade-panel__skin-name">${_targetSkin.pattern || _targetSkin.weapon}</div>
              <div class="upgrade-panel__skin-wear">${_targetSkin.wear}</div>
              <div class="upgrade-panel__skin-price"><span class="tk"></span> ${formatTokens(_targetSkin.price)}</div>
            </div>`
          : `<div class="upgrade-panel__empty">${arrowsSVG()}<span>Pick a target skin</span></div>`}
      </div>
    </div>

    <!-- Controls -->
    <div class="upgrade-controls">
      <div class="upgrade-wager-bar">
        <div class="upgrade-wager__left">
          <span>Balance to wager:</span>
          <span class="tk tk--sm"></span>
          <span class="upgrade-wager__val">${formatTokens(_pickedSkin ? _pickedSkin.price : 0)}</span>
        </div>
        <div class="upgrade-wager__max">Total Balance: ${formatTokens(bal)}</div>
      </div>

      <div class="upgrade-btn-row">
        <div class="ou-toggle">
          <button class="ou-toggle__btn ${_ouMode === 'over' ? 'active' : ''}" data-ou="over">OVER</button>
          <button class="ou-toggle__btn ${_ouMode === 'under' ? 'active' : ''}" data-ou="under">UNDER</button>
        </div>

        <button class="upgrade-btn" id="roll-btn" ${(!_pickedSkin || !_targetSkin || _rolling) ? 'disabled' : ''}>
          <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
          Upgrade
        </button>

        <button class="mult-btn ${_activeFilter?.type === 'mult' && _activeFilter?.val === 2 ? 'active' : ''}" data-mx="2">x2</button>
        <button class="mult-btn ${_activeFilter?.type === 'mult' && _activeFilter?.val === 4 ? 'active' : ''}" data-mx="4">x4</button>
        <button class="mult-btn ${_activeFilter?.type === 'mult' && _activeFilter?.val === 8 ? 'active' : ''}" data-mx="8">x8</button>
        <button class="mult-btn ${_activeFilter?.type === 'pct' && _activeFilter?.val === 35 ? 'active' : ''}" data-pf="35">35%</button>
        <button class="mult-btn ${_activeFilter?.type === 'pct' && _activeFilter?.val === 55 ? 'active' : ''}" data-pf="55">55%</button>
        <button class="mult-btn ${_activeFilter?.type === 'pct' && _activeFilter?.val === 75 ? 'active' : ''}" data-pf="75">75%</button>
      </div>
    </div>

    <!-- Bottom Two-Panel Skin Catalogs -->
    <div class="bottom-panels">
      <!-- Left: My skins (wager choices) -->
      <div class="catalog" id="cat-left">
        <div class="catalog__head">
          <div class="catalog__title">
            <svg viewBox="0 0 24 24" width="16" height="16"><path d="M20 6h-2.18c.11-.31.18-.65.18-1a3 3 0 00-3-3c-1.05 0-1.96.54-2.5 1.35L12 4l-.5-.65A3 3 0 009 2a3 3 0 00-3 3c0 .35.07.69.18 1H4c-1.11 0-2 .89-2 2v11c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2z"/></svg>
            My skins
          </div>
          <div class="catalog__search">
            ${searchSVG()}
            <input type="text" id="search-l" placeholder="Search my skins..." value="${_searchL}">
          </div>
        </div>
        <div class="catalog__grid" id="grid-left"><div class="catalog__loading">Loading available skins...</div></div>
      </div>

      <!-- Right: Select skin (target choices) -->
      <div class="catalog" id="cat-right">
        <div class="catalog__head">
          <div class="catalog__title">
            <svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            Select skin
          </div>
          <div class="catalog__filters">
            <button class="catalog__filter-btn ${_sortR === 'price' ? 'active' : ''}" data-sr="price">Price</button>
            <button class="catalog__filter-btn ${_sortR === 'rarity' ? 'active' : ''}" data-sr="rarity">Rarity</button>
          </div>
          <div class="catalog__search">
            ${searchSVG()}
            <input type="text" id="search-r" placeholder="Search upgrade targets..." value="${_searchR}">
          </div>
        </div>
        <div class="catalog__grid" id="grid-right"><div class="catalog__loading">Pick a skin on the left first</div></div>
      </div>
    </div>

    <!-- BIG-ASS EMPTY WHITE BOX BELOW ITEM SELECTORS -->
    <div class="white-box-bottom"></div>
  `;
}

function updateGauge() {
  const g = document.getElementById('gauge');
  if (!g) return;
  const pct = calcChance();
  const color = gaugeColor(pct);
  
  g.querySelector('#gauge-svg')?.remove();
  g.insertAdjacentHTML('afterbegin', buildGaugeSVG(pct, _ouMode));
  
  const numEl = document.getElementById('gauge-num');
  const lblEl = document.getElementById('gauge-lbl');
  if (numEl) {
    numEl.textContent = pct.toFixed(2) + '%';
    numEl.style.color = color;
  }
  if (lblEl) lblEl.textContent = chanceLabel(pct);
}

function updateSelectedPanels() {
  const left = document.getElementById('panel-left');
  const right = document.getElementById('panel-right');
  
  if (left) {
    left.innerHTML = `<div class="upgrade-panel__title">Select skins and balance to use</div>` +
      (_pickedSkin
        ? `<div class="upgrade-panel__selected">
            ${_pickedSkin.image ? `<img class="upgrade-panel__skin-img" src="${_pickedSkin.image}" alt="">` : ''}
            <div class="upgrade-panel__skin-name">${_pickedSkin.pattern || _pickedSkin.weapon}</div>
            <div class="upgrade-panel__skin-wear">${_pickedSkin.wear}</div>
            <div class="upgrade-panel__skin-price"><span class="tk"></span> ${formatTokens(_pickedSkin.price)}</div>
          </div>`
        : `<div class="upgrade-panel__empty">${arrowsSVG()}<span>Pick from My skins</span></div>`);
  }

  if (right) {
    right.innerHTML = `<div class="upgrade-panel__title">Select skin for upgrade</div>` +
      (_targetSkin
        ? `<div class="upgrade-panel__selected">
            ${_targetSkin.image ? `<img class="upgrade-panel__skin-img" src="${_targetSkin.image}" alt="">` : ''}
            <div class="upgrade-panel__skin-name">${_targetSkin.pattern || _targetSkin.weapon}</div>
            <div class="upgrade-panel__skin-wear">${_targetSkin.wear}</div>
            <div class="upgrade-panel__skin-price"><span class="tk"></span> ${formatTokens(_targetSkin.price)}</div>
          </div>`
        : `<div class="upgrade-panel__empty">${arrowsSVG()}<span>Pick a target skin</span></div>`);
  }
}

function renderLeftGrid() {
  const grid = document.getElementById('grid-left');
  if (!grid) return;
  const bal = getBalance();
  let skins = getAffordable(bal);

  if (_searchL) {
    const q = _searchL.toLowerCase();
    skins = skins.filter(s => s.name.toLowerCase().includes(q) || s.weapon.toLowerCase().includes(q) || s.pattern.toLowerCase().includes(q));
  }

  skins.sort((a, b) => b.price - a.price);

  if (!skins.length) {
    grid.innerHTML = `<div class="catalog__loading">Top up your balance to unlock skins!</div>`;
    return;
  }

  const display = skins.slice(0, 100);
  grid.innerHTML = display.map(s => skinCardHTML(s, _pickedSkin?.id === s.id, 'l')).join('');
}

function renderRightGrid() {
  const grid = document.getElementById('grid-right');
  if (!grid) return;

  if (!_pickedSkin) {
    grid.innerHTML = `<div class="catalog__loading">Select a skin on the left to view upgrades</div>`;
    return;
  }

  let skins = getTargets(_pickedSkin.price);

  if (_activeFilter) {
    if (_activeFilter.type === 'mult') {
      const targetPrice = _pickedSkin.price * _activeFilter.val;
      skins = skins.filter(s => s.price >= targetPrice * 0.75 && s.price <= targetPrice * 1.35);
    } else if (_activeFilter.type === 'pct') {
      const targetPrice = (_pickedSkin.price / _activeFilter.val) * 100;
      skins = skins.filter(s => s.price >= targetPrice * 0.75 && s.price <= targetPrice * 1.35);
    }
  }

  if (_searchR) {
    const q = _searchR.toLowerCase();
    skins = skins.filter(s => s.name.toLowerCase().includes(q) || s.weapon.toLowerCase().includes(q) || s.pattern.toLowerCase().includes(q));
  }

  const rarityRank = { 'rarity_common': 0, 'rarity_uncommon': 1, 'rarity_rare': 2, 'rarity_mythical': 3, 'rarity_legendary': 4, 'rarity_ancient': 5, 'rarity_contraband': 6, 'rarity_ancient_weapon': 7 };
  if (_sortR === 'rarity') {
    skins.sort((a, b) => (rarityRank[b.rarityId] || 0) - (rarityRank[a.rarityId] || 0));
  } else {
    skins.sort((a, b) => a.price - b.price);
  }

  if (!skins.length) {
    grid.innerHTML = `<div class="catalog__loading">No matching skins found for this range</div>`;
    return;
  }

  const display = skins.slice(0, 100);
  grid.innerHTML = display.map(s => skinCardHTML(s, _targetSkin?.id === s.id, 'r')).join('');
}

function updateRollButton() {
  const btn = document.getElementById('roll-btn');
  if (btn) {
    btn.disabled = !_pickedSkin || !_targetSkin || _rolling || _pickedSkin.price > getBalance();
  }
}

// Multi-layer rigging configuration
function calculateRiggedOutcome(pct, wagerPrice) {
  let edgeMult = 0.92;

  if (wagerPrice >= 100000) {
    edgeMult = 0.78;
  } else if (wagerPrice >= 25000) {
    edgeMult = 0.84;
  } else if (wagerPrice <= 500) {
    edgeMult = 0.96;
  }

  if (_consecutiveWins >= 2) {
    edgeMult *= 0.75;
  }

  const effectiveProb = pct * edgeMult;
  const won = (Math.random() * 100) < effectiveProb;

  if (won) {
    _consecutiveWins++;
  } else {
    _consecutiveWins = 0;
  }

  return won;
}

// ---- 5-SECOND RIGGED ROLL ANIMATION ----
function doRoll() {
  if (_rolling || !_pickedSkin || !_targetSkin) return;
  if (_pickedSkin.price > getBalance()) return;

  _rolling = true;
  updateRollButton();

  const pct = calcChance();
  const won = calculateRiggedOutcome(pct, _pickedSkin.price);

  const arcSpan = (pct / 100) * 360;
  const halfSpan = arcSpan / 2;

  let landingAngleDeg;
  const isNearMiss = !won && Math.random() < 0.65;

  if (_ouMode === 'over') {
    if (won) {
      landingAngleDeg = -halfSpan + 2 + Math.random() * (arcSpan - 4);
    } else {
      if (isNearMiss) {
        const side = Math.random() < 0.5 ? -1 : 1;
        landingAngleDeg = side === 1 ? (halfSpan + 1 + Math.random() * 4) : (-halfSpan - 1 - Math.random() * 4);
      } else {
        const loseSpan = 360 - arcSpan;
        landingAngleDeg = halfSpan + 5 + Math.random() * Math.max(1, loseSpan - 10);
      }
    }
  } else {
    if (won) {
      landingAngleDeg = 180 - halfSpan + 2 + Math.random() * (arcSpan - 4);
    } else {
      if (isNearMiss) {
        const side = Math.random() < 0.5 ? -1 : 1;
        landingAngleDeg = side === 1 ? (180 + halfSpan + 1 + Math.random() * 4) : (180 - halfSpan - 1 - Math.random() * 4);
      } else {
        const loseSpan = 360 - arcSpan;
        landingAngleDeg = (180 + halfSpan + 5 + Math.random() * Math.max(1, loseSpan - 10)) % 360;
      }
    }
  }

  landingAngleDeg = (landingAngleDeg % 360 + 360) % 360;
  const totalRevolutions = 6;
  const targetTotalDeg = totalRevolutions * 360 + landingAngleDeg;

  const pointer = document.getElementById('gauge-pointer');
  const numEl = document.getElementById('gauge-num');
  const lblEl = document.getElementById('gauge-lbl');

  const durationMs = 5000;
  const startTime = performance.now();

  function animStep(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(1, elapsed / durationMs);
    const eased = 1 - Math.pow(1 - progress, 5);
    const currentDeg = targetTotalDeg * eased;

    if (pointer) {
      pointer.style.transform = `rotate(${currentDeg}deg)`;
    }

    if (progress < 1) {
      requestAnimationFrame(animStep);
    } else {
      const finalColor = won ? '#10b981' : '#f43f5e';
      if (lblEl) {
        lblEl.textContent = won ? 'UPGRADE SUCCESS' : 'UPGRADE FAILED';
        lblEl.style.color = finalColor;
      }

      recordUpgrade({
        skin: _targetSkin,
        wager: _pickedSkin.price,
        payout: _targetSkin.price,
        chance: pct,
        roll: landingAngleDeg,
        won
      });

      setTimeout(() => showResultModal(won, pct), 600);
    }
  }

  requestAnimationFrame(animStep);
}

function showResultModal(won, pct) {
  const overlay = document.createElement('div');
  overlay.className = `result-overlay ${won ? 'win' : 'lose'}`;
  
  overlay.innerHTML = `
    <div class="result-card">
      <div class="result-card__status ${won ? 'win' : 'lose'}">
        ${won ? 'UPGRADE SUCCESS!' : 'UPGRADE FAILED'}
      </div>
      ${_targetSkin.image ? `<img class="result-card__skin-img" src="${_targetSkin.image}" alt="">` : ''}
      <div class="result-card__skin-name">${_targetSkin.name}</div>
      <div class="result-card__skin-wear">${_targetSkin.wear}</div>
      <div class="result-card__value ${won ? 'win' : 'lose'}">
        ${won ? '+' : '-'}<span class="tk tk--lg"></span> ${formatTokens(won ? _targetSkin.price : _pickedSkin.price)}
      </div>
      <div class="result-card__roll">Upgrade Chance: ${pct.toFixed(2)}% (${_ouMode.toUpperCase()})</div>
      <button class="result-close" id="result-continue-btn">Continue</button>
    </div>
  `;

  document.body.appendChild(overlay);

  document.getElementById('result-continue-btn').onclick = () => {
    overlay.remove();
    _rolling = false;
    _targetSkin = null;
    _pickedSkin = null;
    _activeFilter = null;

    const main = document.querySelector('.main');
    if (main) {
      main.innerHTML = render();
      init();
    }
    if (window.__updateHeader) window.__updateHeader();
  };
}

export function init() {
  const gl = document.getElementById('grid-left');
  const gr = document.getElementById('grid-right');

  if (gl) {
    const handler = (e) => {
      const card = e.target.closest('.skin-card[data-panel="l"]');
      if (!card) return;
      const skin = getSkins().find(s => s.id === card.dataset.id);
      if (skin) {
        _pickedSkin = skin;
        _targetSkin = null;
        updateGauge();
        updateSelectedPanels();
        renderLeftGrid();
        renderRightGrid();
        updateRollButton();
      }
    };
    gl.addEventListener('click', handler);
    _cleanup.push(() => gl.removeEventListener('click', handler));
  }

  if (gr) {
    const handler = (e) => {
      const card = e.target.closest('.skin-card[data-panel="r"]');
      if (!card) return;
      const skin = getSkins().find(s => s.id === card.dataset.id);
      if (skin) {
        _targetSkin = skin;
        updateGauge();
        updateSelectedPanels();
        renderRightGrid();
        updateRollButton();
      }
    };
    gr.addEventListener('click', handler);
    _cleanup.push(() => gr.removeEventListener('click', handler));
  }

  document.querySelectorAll('[data-ou]').forEach(btn => {
    const handler = () => {
      _ouMode = btn.dataset.ou;
      document.querySelectorAll('[data-ou]').forEach(b => b.classList.toggle('active', b.dataset.ou === _ouMode));
      updateGauge();
    };
    btn.addEventListener('click', handler);
    _cleanup.push(() => btn.removeEventListener('click', handler));
  });

  // Multiplier buttons
  document.querySelectorAll('[data-mx]').forEach(btn => {
    const handler = () => {
      const mx = parseInt(btn.dataset.mx);
      if (_activeFilter?.type === 'mult' && _activeFilter?.val === mx) {
        _activeFilter = null;
      } else {
        _activeFilter = { type: 'mult', val: mx };
      }
      document.querySelectorAll('[data-mx]').forEach(b => {
        b.classList.toggle('active', _activeFilter?.type === 'mult' && parseInt(b.dataset.mx) === _activeFilter?.val);
      });
      document.querySelectorAll('[data-pf]').forEach(b => {
        b.classList.toggle('active', _activeFilter?.type === 'pct' && parseInt(b.dataset.pf) === _activeFilter?.val);
      });
      renderRightGrid();
    };
    btn.addEventListener('click', handler);
    _cleanup.push(() => btn.removeEventListener('click', handler));
  });

  // Percentage buttons
  document.querySelectorAll('[data-pf]').forEach(btn => {
    const handler = () => {
      const pf = parseInt(btn.dataset.pf);
      if (_activeFilter?.type === 'pct' && _activeFilter?.val === pf) {
        _activeFilter = null;
      } else {
        _activeFilter = { type: 'pct', val: pf };
      }
      document.querySelectorAll('[data-mx]').forEach(b => {
        b.classList.toggle('active', _activeFilter?.type === 'mult' && parseInt(b.dataset.mx) === _activeFilter?.val);
      });
      document.querySelectorAll('[data-pf]').forEach(b => {
        b.classList.toggle('active', _activeFilter?.type === 'pct' && parseInt(b.dataset.pf) === _activeFilter?.val);
      });
      renderRightGrid();
    };
    btn.addEventListener('click', handler);
    _cleanup.push(() => btn.removeEventListener('click', handler));
  });

  const rollBtn = document.getElementById('roll-btn');
  if (rollBtn) {
    const handler = () => doRoll();
    rollBtn.addEventListener('click', handler);
    _cleanup.push(() => rollBtn.removeEventListener('click', handler));
  }

  const sl = document.getElementById('search-l');
  if (sl) {
    const handler = () => { _searchL = sl.value; renderLeftGrid(); };
    sl.addEventListener('input', handler);
    _cleanup.push(() => sl.removeEventListener('input', handler));
  }

  const sr = document.getElementById('search-r');
  if (sr) {
    const handler = () => { _searchR = sr.value; renderRightGrid(); };
    sr.addEventListener('input', handler);
    _cleanup.push(() => sr.removeEventListener('input', handler));
  }

  document.querySelectorAll('[data-sr]').forEach(btn => {
    const handler = () => {
      _sortR = btn.dataset.sr;
      document.querySelectorAll('[data-sr]').forEach(b => b.classList.toggle('active', b.dataset.sr === _sortR));
      renderRightGrid();
    };
    btn.addEventListener('click', handler);
    _cleanup.push(() => btn.removeEventListener('click', handler));
  });

  renderLeftGrid();
  renderRightGrid();
}

export function destroy() {
  _cleanup.forEach(fn => fn());
  _cleanup = [];
}
