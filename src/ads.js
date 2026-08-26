import { addBalance, getState } from './state.js';

let _adRollCounter = 0;

// Initialize and manage ad placements
export function initAds() {
  console.log('[Ads] Initializing web ad placements...');
}

// Banner HTML generators (ready to drop in AdSense/A-Ads/AdinPlay iframe or script tags)
export function getTopBannerAdHTML() {
  return `
    <div class="ad-unit ad-unit--leaderboard" id="ad-top-banner">
      <div class="ad-label">SPONSORED ADVERTISEMENT</div>
      <div class="ad-content">
        <!-- REPLACE WITH YOUR REAL ADSENSE / A-ADS IFRAME OR TAG -->
        <div class="ad-mock ad-mock--728x90">
          <div class="ad-mock__title">🔥 CS2 Skins & Market Trading</div>
          <div class="ad-mock__desc">Instant cashouts, best rates & exclusive bonus cases with code CSUP</div>
          <div class="ad-mock__btn">Visit Sponsor</div>
        </div>
      </div>
    </div>
  `;
}

export function getSidebarAdHTML() {
  return `
    <div class="ad-unit ad-unit--sidebar" id="ad-sidebar">
      <div class="ad-label">ADVERTISEMENT</div>
      <div class="ad-content">
        <!-- REPLACE WITH YOUR REAL 300x250 AD TAG -->
        <div class="ad-mock ad-mock--300x250">
          <div class="ad-mock__badge">PROMO</div>
          <div class="ad-mock__title">🎮 Level Up Your Loadout</div>
          <div class="ad-mock__desc">Claim $5.00 Free Balance on CS-Market with code <strong>CSUP</strong></div>
          <div class="ad-mock__btn">Claim Bonus</div>
        </div>
      </div>
    </div>
  `;
}

export function getBottomBannerAdHTML() {
  return `
    <div class="ad-unit ad-unit--leaderboard" id="ad-bottom-banner">
      <div class="ad-label">SPONSORED ADVERTISEMENT</div>
      <div class="ad-content">
        <!-- REPLACE WITH YOUR REAL 728x90 AD TAG -->
        <div class="ad-mock ad-mock--728x90">
          <div class="ad-mock__title">⚡ Instant High-Speed CS2 Servers & Tools</div>
          <div class="ad-mock__desc">Host 128-tick private match & practice servers with 1-click install</div>
          <div class="ad-mock__btn">Explore Now</div>
        </div>
      </div>
    </div>
  `;
}

// Rewarded Video Ad Modal: "Watch short ad for +1,000 Free Tokens"
export function triggerRewardedAd(onComplete) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay ad-modal-overlay';
  let timeLeft = 6;

  overlay.innerHTML = `
    <div class="modal ad-modal">
      <div class="ad-modal__header">
        <div class="ad-label" style="margin:0">SPONSORED REWARD VIDEO</div>
        <div class="ad-modal__timer" id="ad-timer">Reward in ${timeLeft}s</div>
      </div>
      
      <div class="ad-modal__screen">
        <div class="ad-modal__video-mock">
          <div class="ad-modal__spinner"></div>
          <div class="ad-modal__video-text">Playing Sponsor Video...</div>
          <div class="ad-mock__title" style="margin-top:10px;font-size:16px">🏆 Open Premium CS2 Cases</div>
          <div class="ad-mock__desc">Use Promo Code <strong>CSUP</strong> for +100% Deposit Bonus</div>
        </div>
      </div>

      <div class="ad-modal__footer">
        <button class="ad-modal__skip-btn" id="ad-skip-btn" disabled>Skip in ${timeLeft}s</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const timerEl = overlay.querySelector('#ad-timer');
  const skipBtn = overlay.querySelector('#ad-skip-btn');

  const interval = setInterval(() => {
    timeLeft--;
    if (timeLeft > 0) {
      if (timerEl) timerEl.textContent = `Reward in ${timeLeft}s`;
      if (skipBtn) skipBtn.textContent = `Skip in ${timeLeft}s`;
    } else {
      clearInterval(interval);
      if (timerEl) timerEl.textContent = 'Reward Ready!';
      if (skipBtn) {
        skipBtn.disabled = false;
        skipBtn.textContent = 'Claim +1,000 Tokens & Close';
        skipBtn.classList.add('ready');
      }
    }
  }, 1000);

  skipBtn.addEventListener('click', () => {
    if (timeLeft <= 0) {
      addBalance(1000);
      overlay.remove();
      if (window.__updateHeader) window.__updateHeader();
      if (onComplete) onComplete(1000);
    }
  });
}

// Interstitial Ad Triggered After Every 6 Upgrades
export function trackRollForInterstitial() {
  _adRollCounter++;
  if (_adRollCounter >= 6) {
    _adRollCounter = 0;
    setTimeout(() => {
      triggerInterstitialAd();
    }, 1200);
  }
}

function triggerInterstitialAd() {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay ad-modal-overlay';
  let timeLeft = 4;

  overlay.innerHTML = `
    <div class="modal ad-modal ad-modal--interstitial">
      <div class="ad-modal__header">
        <div class="ad-label" style="margin:0">ADVERTISEMENT</div>
        <div class="ad-modal__timer" id="interstitial-timer">Skip in ${timeLeft}s</div>
      </div>
      
      <div class="ad-modal__screen">
        <div class="ad-mock ad-mock--300x250" style="width:100%;height:220px">
          <div class="ad-mock__badge">SPONSORED</div>
          <div class="ad-mock__title" style="font-size:18px">⚔️ Trade & Upgrade CS2 Skins</div>
          <div class="ad-mock__desc" style="font-size:13px">Get +15% balance bonus on your first skin deposit with code CSUP</div>
          <div class="ad-mock__btn" style="margin-top:12px;padding:8px 24px">Learn More</div>
        </div>
      </div>

      <div class="ad-modal__footer">
        <button class="ad-modal__skip-btn" id="interstitial-close" disabled>Skip Ad (${timeLeft}s)</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const timerEl = overlay.querySelector('#interstitial-timer');
  const closeBtn = overlay.querySelector('#interstitial-close');

  const interval = setInterval(() => {
    timeLeft--;
    if (timeLeft > 0) {
      if (timerEl) timerEl.textContent = `Skip in ${timeLeft}s`;
      if (closeBtn) closeBtn.textContent = `Skip Ad (${timeLeft}s)`;
    } else {
      clearInterval(interval);
      if (timerEl) timerEl.textContent = 'Ad Finished';
      if (closeBtn) {
        closeBtn.disabled = false;
        closeBtn.textContent = 'Continue to Game';
        closeBtn.classList.add('ready');
      }
    }
  }, 1000);

  closeBtn.addEventListener('click', () => {
    if (timeLeft <= 0) {
      overlay.remove();
    }
  });
}
