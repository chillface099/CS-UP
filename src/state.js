const KEY = 'csup_data';

const defaults = {
  user: null,
  balance: 0,
  stats: {
    deposited: 0,
    profit: 0,
    upgrades: 0,
    wins: 0,
    losses: 0,
    bestDrop: null
  },
  history: []
};

let _state = null;
let _listeners = [];

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    _state = raw ? { ...defaults, ...JSON.parse(raw) } : { ...defaults };
    _state.stats = { ...defaults.stats, ...(_state.stats || {}) };
  } catch {
    _state = { ...defaults };
  }
  return _state;
}

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(_state));
  } catch { /* quota */ }
  _listeners.forEach(fn => fn(_state));
}

export function getState() {
  if (!_state) loadState();
  return _state;
}

export function onStateChange(fn) {
  _listeners.push(fn);
  return () => { _listeners = _listeners.filter(l => l !== fn); };
}

export function setUser(name, avatar) {
  const s = getState();
  s.user = { name, avatar: avatar || null, id: Math.floor(Math.random() * 900000) + 100000 };
  persist();
}

export function updateAvatar(avatar) {
  const s = getState();
  if (s.user) s.user.avatar = avatar;
  persist();
}

export function addBalance(tokens) {
  const s = getState();
  s.balance += tokens;
  s.stats.deposited += tokens;
  persist();
}

export function deductBalance(tokens) {
  const s = getState();
  s.balance = Math.max(0, s.balance - tokens);
  persist();
}

export function recordUpgrade(result) {
  const s = getState();
  s.stats.upgrades++;
  if (result.won) {
    s.stats.wins++;
    s.balance += result.payout;
    s.stats.profit += (result.payout - result.wager);
    if (!s.stats.bestDrop || result.payout > s.stats.bestDrop.value) {
      s.stats.bestDrop = {
        name: result.skin.name,
        image: result.skin.image,
        wear: result.skin.wear,
        value: result.payout
      };
    }
  } else {
    s.stats.losses++;
    s.balance = Math.max(0, s.balance - result.wager);
    s.stats.profit -= result.wager;
  }
  s.history.unshift({
    skin: { name: result.skin.name, image: result.skin.image, wear: result.skin.wear },
    wager: result.wager,
    payout: result.won ? result.payout : 0,
    chance: result.chance,
    roll: result.roll,
    won: result.won,
    ts: Date.now()
  });
  if (s.history.length > 100) s.history.length = 100;
  persist();
}

export function getBalance() {
  return getState().balance;
}

export function formatTokens(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(2) + 'M';
  if (n >= 10000) return (n / 1000).toFixed(1) + 'K';
  return n.toLocaleString('en-US', { maximumFractionDigits: 2 });
}
