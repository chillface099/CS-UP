import verifiedPrices from './prices.json';

const API_URL = 'https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/skins_not_grouped.json';
const CACHE_KEY = 'csup_skins_verified_v8';
const CACHE_TTL = 1000 * 60 * 60 * 6;

let _skins = null;
let _loading = false;
let _loadPromise = null;

// Premium Grails & Katowice 2014 Stickers (Factory New / Mint) with verified CDN images
const ICONIC_GRAILS = [
  {
    id: 'sticker-titan-holo-kato14',
    name: 'Sticker | Titan (Holo) | Katowice 2014',
    weapon: 'Sticker',
    pattern: 'Titan (Holo)',
    wear: 'Factory New',
    category: 'Sticker',
    categoryId: 'sfui_invpanel_filter_stickers',
    rarity: 'Contraband',
    rarityId: 'rarity_contraband',
    rarityColor: '#ffd700',
    stattrak: false,
    image: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJai0ki7VeTHjM-sJnCW8Vli_YTxuAm2FVLll4Lh8x1T4P6hJqZrJfHAXjXGkr0i4rc_GSjixEh35GSAnNr8IyqSbg8kA8ciRrQJshGm0oqwlCzKr50',
    price: verifiedPrices['Sticker | Titan (Holo) | Katowice 2014'] || 1850000
  },
  {
    id: 'sticker-ibp-holo-kato14',
    name: 'Sticker | iBUYPOWER (Holo) | Katowice 2014',
    weapon: 'Sticker',
    pattern: 'iBUYPOWER (Holo)',
    wear: 'Factory New',
    category: 'Sticker',
    categoryId: 'sfui_invpanel_filter_stickers',
    rarity: 'Contraband',
    rarityId: 'rarity_contraband',
    rarityColor: '#ffd700',
    stattrak: false,
    image: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJai0ki7VeTHjM-sJnCW8Vli_YTxuAm2FVL4nIP57S1M6uCRYKthL77KW2XAkr91tLQ-S33iwhly62jcn9yrcy2fOlBxA5JyRuVf40W7xoC2Kaq8sK3FB_Eg',
    price: verifiedPrices['Sticker | iBUYPOWER (Holo) | Katowice 2014'] || 2400000
  },
  {
    id: 'sticker-vox-holo-kato14',
    name: 'Sticker | Vox Eminor (Holo) | Katowice 2014',
    weapon: 'Sticker',
    pattern: 'Vox Eminor (Holo)',
    wear: 'Factory New',
    category: 'Sticker',
    categoryId: 'sfui_invpanel_filter_stickers',
    rarity: 'Contraband',
    rarityId: 'rarity_contraband',
    rarityColor: '#ffd700',
    stattrak: false,
    image: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJai0ki7VeTHjM-sJnCW8Vli_YTxuAm2FVLnkY7l8CtV4OCRYKthL76WWWXIxewvs-c5SirkwE9_4TzTz9j4JCieZgMhCZEhE7IOuxm_k9S0Kaq8sAIJzkJO',
    price: verifiedPrices['Sticker | Vox Eminor (Holo) | Katowice 2014'] || 850000
  },
  {
    id: 'sticker-reason-holo-kato14',
    name: 'Sticker | Reason Gaming (Holo) | Katowice 2014',
    weapon: 'Sticker',
    pattern: 'Reason Gaming (Holo)',
    wear: 'Factory New',
    category: 'Sticker',
    categoryId: 'sfui_invpanel_filter_stickers',
    rarity: 'Contraband',
    rarityId: 'rarity_contraband',
    rarityColor: '#ffd700',
    stattrak: false,
    image: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJai0ki7VeTHjM-sJnCW8Vli_YTxuAm2FVLjm5fz8ixk5_2iZ-o-I6PDX2HFxbsmtORsG3jgxEQm6mWHm9r9In_EbVV0DZciELULsRO-jJS5YC3mluwy',
    price: verifiedPrices['Sticker | Reason Gaming (Holo) | Katowice 2014'] || 1650000
  },
  {
    id: 'sticker-howling-dawn',
    name: 'Sticker | Howling Dawn',
    weapon: 'Sticker',
    pattern: 'Howling Dawn',
    wear: 'Factory New',
    category: 'Sticker',
    categoryId: 'sfui_invpanel_filter_stickers',
    rarity: 'Contraband',
    rarityId: 'rarity_contraband',
    rarityColor: '#ffd700',
    stattrak: false,
    image: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJai0ki7VeTHjMmuOHaC619h7delpVHoVhH4kJHf-SNM4bz9bKY_dPWQWDCUkLxy57g_H3DgkB5w42uAzIv4I3meOAQlApdwFO5YrFDmxUNp_lL7',
    price: verifiedPrices['Sticker | Howling Dawn'] || 280000
  },
  {
    id: 'grail-dlore-fn',
    name: 'AWP | Dragon Lore (Factory New)',
    weapon: 'AWP',
    pattern: 'Dragon Lore',
    wear: 'Factory New',
    category: 'Sniper Rifle',
    categoryId: 'sfui_invpanel_filter_rifle',
    rarity: 'Covert',
    rarityId: 'rarity_ancient',
    rarityColor: '#eb4b4b',
    stattrak: false,
    image: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk4veqYaF7IfysCnWRxuF4j-B-Xxa_nBovp3Pdwtj9cC_GaAd0DZdwQu9fuhS4kNy0NePntVTbjYpCyyT_3CgY5i9j_a9cBkcCWUKV',
    price: verifiedPrices['AWP | Dragon Lore (Factory New)'] || 1150000
  },
  {
    id: 'grail-gungnir-fn',
    name: 'AWP | Gungnir (Factory New)',
    weapon: 'AWP',
    pattern: 'Gungnir',
    wear: 'Factory New',
    category: 'Sniper Rifle',
    categoryId: 'sfui_invpanel_filter_rifle',
    rarity: 'Covert',
    rarityId: 'rarity_ancient',
    rarityColor: '#eb4b4b',
    stattrak: false,
    image: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf-jFk7uW-V6N4LvedB3WvzedxuPUnHnjnzUl0sWrdztitI3rDZgJzAsZ1QOFY4UPqldDgMO_l41HXit9AmTK-0H227dAsvQ',
    price: verifiedPrices['AWP | Gungnir (Factory New)'] || 1380000
  },
  {
    id: 'grail-howl-fn',
    name: 'M4A4 | Howl (Factory New)',
    weapon: 'M4A4',
    pattern: 'Howl',
    wear: 'Factory New',
    category: 'Rifle',
    categoryId: 'sfui_invpanel_filter_rifle',
    rarity: 'Contraband',
    rarityId: 'rarity_contraband',
    rarityColor: '#ffd700',
    stattrak: true,
    image: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwiFO0P_6afVSKP-EAm6extF6ueZhW2exwkl2tmTXwt39eCiUPQR2DMN4TOVetUK8xoLgM-K341eM2otDnC6okGoXufBz_TAB',
    price: verifiedPrices['M4A4 | Howl (Factory New)'] || 950000
  },
  {
    id: 'grail-wild-lotus-fn',
    name: 'AK-47 | Wild Lotus (Factory New)',
    weapon: 'AK-47',
    pattern: 'Wild Lotus',
    wear: 'Factory New',
    category: 'Rifle',
    categoryId: 'sfui_invpanel_filter_rifle',
    rarity: 'Covert',
    rarityId: 'rarity_ancient',
    rarityColor: '#eb4b4b',
    stattrak: false,
    image: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlV61-LPGdCliWzeFkse1WQyC0nQlpsDuGyt-pdnyRPA4hDcYkR-QPuhi-wdPuYbyx5AaMidkQnC_-2ilIuzErvbi4ijV5Mw',
    price: verifiedPrices['AK-47 | Wild Lotus (Factory New)'] || 1450000
  },
  {
    id: 'grail-butterfly-fade',
    name: '★ Butterfly Knife | Fade (Factory New)',
    weapon: 'Butterfly Knife',
    pattern: 'Fade',
    wear: 'Factory New',
    category: 'Knife',
    categoryId: 'sfui_invpanel_filter_melee',
    rarity: 'Covert',
    rarityId: 'rarity_ancient_weapon',
    rarityColor: '#ffd700',
    stattrak: false,
    image: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Z-ua6bbZrLOmsD2avx-9ytd5lRi67gVNwsDvSwtqqc3iXZg4kCZYjReYLtRbum9XgYuvm5wbWjtgUzCn3iSsf8G81tFEeH9rw',
    price: verifiedPrices['★ Butterfly Knife | Fade (Factory New)'] || 420000
  },
  {
    id: 'grail-gloves-pandora',
    name: '★ Sport Gloves | Pandora\'s Box (Factory New)',
    weapon: 'Sport Gloves',
    pattern: 'Pandora\'s Box',
    wear: 'Factory New',
    category: 'Gloves',
    categoryId: 'sfui_invpanel_filter_gloves',
    rarity: 'Extraordinary',
    rarityId: 'rarity_ancient_weapon',
    rarityColor: '#ffd700',
    stattrak: false,
    image: 'https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Tk5UvzWCL2kpn2-DFk_OKherB0H-CGHHecxNF6ueZhW2exk01w4j7cmYn4eHPCbAMhApdwTOIN5BPsx9yyYu605FTeid0Uy3j3kGoXueKyz5wo',
    price: verifiedPrices['★ Sport Gloves | Pandora\'s Box (Factory New)'] || 580000
  }
];

const KNIFE_FN_BASE = {
  'Butterfly Knife': 360000,
  'Karambit': 290000,
  'M9 Bayonet': 250000,
  'Skeleton Knife': 180000,
  'Talon Knife': 150000,
  'Bayonet': 125000,
  'Nomad Knife': 110000,
  'Stiletto Knife': 95000,
  'Flip Knife': 85000,
  'Classic Knife': 75000,
  'Ursus Knife': 65000,
  'Huntsman Knife': 58000,
  'Paracord Knife': 54000,
  'Bowie Knife': 52000,
  'Survival Knife': 48000,
  'Falchion Knife': 44000,
  'Gut Knife': 32000,
  'Shadow Daggers': 28000,
  'Navaja Knife': 25000,
  'Kukri Knife': 110000
};

const FINISH_FN_MULTS = {
  'Fade': 2.5, 'Doppler': 2.3, 'Gamma Doppler': 2.4, 'Marble Fade': 2.2, 'Lore': 2.0,
  'Tiger Tooth': 1.7, 'Crimson Web': 1.8, 'Autotronic': 1.55, 'Slaughter': 1.55,
  'Case Hardened': 1.45, 'Black Laminate': 1.25, 'Freehand': 1.05, 'Bright Water': 0.95,
  'Blue Steel': 1.0, 'Damascus Steel': 0.95, 'Stained': 0.85, 'Rust Coat': 0.8,
  'Urban Masked': 0.7, 'Forest DDPAT': 0.65, 'Safari Mesh': 0.6, 'Night': 0.9
};

const RARITY_FN_BASE = {
  'rarity_common':          { min: 15,    max: 85 },
  'rarity_uncommon':        { min: 80,    max: 450 },
  'rarity_rare':            { min: 350,   max: 1800 },
  'rarity_mythical':        { min: 1400,  max: 6500 },
  'rarity_legendary':       { min: 5500,  max: 32000 },
  'rarity_ancient':         { min: 22000, max: 140000 },
  'rarity_contraband':      { min: 500000, max: 1200000 },
  'rarity_ancient_weapon':  { min: 120000, max: 850000 }
};

function strHash(s) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h;
}

function resolvePrice(skin) {
  const hashName = skin.name.replace(/\s*\([^)]*\)\s*$/, '') + ' (Factory New)';
  
  if (verifiedPrices[hashName]) return verifiedPrices[hashName];

  const cleanName = hashName.replace(/^★\s*/, '');
  const starName = '★ ' + cleanName;
  if (verifiedPrices[cleanName]) return verifiedPrices[cleanName];
  if (verifiedPrices[starName]) return verifiedPrices[starName];

  const name = skin.name || '';
  const weapon = skin.weapon?.name || '';
  const pattern = skin.pattern?.name || '';
  const catId = skin.category?.id || '';
  const rid = skin.rarity?.id || 'rarity_common';

  const isKnife = catId === 'sfui_invpanel_filter_melee' || weapon.toLowerCase().includes('knife') || weapon.toLowerCase().includes('bayonet') || weapon.toLowerCase().includes('karambit') || weapon.toLowerCase().includes('daggers');
  if (isKnife) {
    let base = 85000;
    for (const [km, p] of Object.entries(KNIFE_FN_BASE)) {
      if (weapon.includes(km) || name.includes(km)) { base = p; break; }
    }
    let fMult = 1.0;
    for (const [fin, mult] of Object.entries(FINISH_FN_MULTS)) {
      if (pattern.includes(fin) || name.includes(fin)) { fMult = mult; break; }
    }
    const st = skin.stattrak ? 1.4 : 1.0;
    return Math.round(base * fMult * st);
  }

  const isGlove = catId === 'sfui_invpanel_filter_gloves' || weapon.toLowerCase().includes('gloves') || weapon.toLowerCase().includes('wraps');
  if (isGlove) {
    let base = 140000;
    if (pattern.includes('Vice') || pattern.includes('Pandora') || pattern.includes('Spearmint') || pattern.includes('Hedge Maze')) base = 650000;
    else if (pattern.includes('Crimson') || pattern.includes('King Snake') || pattern.includes('Amphibious') || pattern.includes('Superconductor')) base = 280000;
    return base;
  }

  const rRange = RARITY_FN_BASE[rid] || RARITY_FN_BASE['rarity_common'];
  const h = strHash(skin.id || name);
  const t = (h % 10000) / 10000;
  const base = rRange.min + (rRange.max - rRange.min) * Math.sqrt(t);
  const st = skin.stattrak ? 1.6 : 1.0;

  return Math.max(15, Math.round(base * st));
}

function processSkins(raw) {
  const seenPatterns = new Set();
  const filtered = [];

  for (const s of raw) {
    if (!s.image || !s.name || !s.rarity) continue;

    const wearName = s.wear?.name || '';
    const isKnife = s.category?.id === 'sfui_invpanel_filter_melee' || s.weapon?.name?.toLowerCase().includes('knife') || s.weapon?.name?.toLowerCase().includes('bayonet');
    const isGlove = s.category?.id === 'sfui_invpanel_filter_gloves';
    const isSticker = s.category?.id === 'sfui_invpanel_filter_stickers';

    const isFN = wearName === 'Factory New' || wearName === '' || isKnife || isGlove || isSticker;
    if (!isFN) continue;

    const key = `${s.weapon?.name || ''}|${s.pattern?.name || ''}|${s.stattrak ? 'ST' : ''}`;
    if (seenPatterns.has(key)) continue;
    seenPatterns.add(key);

    const price = resolvePrice(s);
    filtered.push({
      id: s.id,
      name: s.name.replace(/\s*\([^)]*\)\s*$/, '') + ' (Factory New)',
      weapon: s.weapon?.name || '',
      pattern: s.pattern?.name || '',
      wear: 'Factory New',
      category: s.category?.name || '',
      categoryId: s.category?.id || '',
      rarity: s.rarity?.name || '',
      rarityId: s.rarity?.id || '',
      rarityColor: s.rarity?.color || '#b0c3d9',
      stattrak: !!s.stattrak,
      image: s.image,
      price
    });
  }

  return [...ICONIC_GRAILS, ...filtered].sort((a, b) => a.price - b.price);
}

export async function loadSkins() {
  if (_skins && _skins.length > 50) return _skins;
  if (_loadPromise) return _loadPromise;

  _loading = true;
  _loadPromise = (async () => {
    try {
      const cached = localStorage.getItem(CACHE_KEY) || sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        const { data, ts } = JSON.parse(cached);
        if (Date.now() - ts < CACHE_TTL && data?.length > 100) {
          _skins = data;
          _loading = false;
          return _skins;
        }
      }
    } catch {}

    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const raw = await res.json();
      _skins = processSkins(raw);

      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ data: _skins, ts: Date.now() }));
      } catch {}
    } catch (err) {
      console.error('Failed to fetch skins:', err);
      _skins = ICONIC_GRAILS;
    }

    _loading = false;
    return _skins;
  })();

  return _loadPromise;
}

export function getSkins() { return _skins || []; }
export function isLoading() { return _loading; }

export function getAffordable(balance) {
  const skins = getSkins();
  if (balance <= 0) return skins.slice(0, 150);
  return skins.filter(s => s.price <= balance);
}

export function getTargets(wagerPrice) {
  if (!wagerPrice || wagerPrice <= 0) return getSkins().slice(0, 150);
  const minTarget = Math.ceil(wagerPrice * 1.01);
  return getSkins().filter(s => s.price >= minTarget);
}

export function getRarityColor(rid) {
  const map = {
    'rarity_common': '#b0c3d9', 'rarity_uncommon': '#5e98d9',
    'rarity_rare': '#4b69ff', 'rarity_mythical': '#8847ff',
    'rarity_legendary': '#d32ce6', 'rarity_ancient': '#eb4b4b',
    'rarity_ancient_weapon': '#e4ae39', 'rarity_contraband': '#ffd700'
  };
  return map[rid] || '#b0c3d9';
}
