import https from 'https';
import fs from 'fs';

const API_KEY = 'csmarketapi_key_3xkpfam40278801smx6w';
const existing = JSON.parse(fs.readFileSync('src/prices.json', 'utf8'));

// Specific high priority items to verify
const priorityList = [
  'AWP | Dragon Lore (Factory New)',
  'AWP | Gungnir (Factory New)',
  'AWP | Medusa (Factory New)',
  'AWP | Fade (Factory New)',
  'AWP | Lightning Strike (Factory New)',
  'AWP | Printstream (Factory New)',
  'AWP | Asiimov (Factory New)',
  'AWP | Hyper Beast (Factory New)',
  'AWP | Neo-Noir (Factory New)',
  'AWP | Wildfire (Factory New)',
  'AWP | Oni Taiji (Factory New)',
  'AWP | Graphite (Factory New)',
  'AWP | BOOM (Factory New)',
  'AWP | Redline (Factory New)',
  'AWP | Fever Dream (Factory New)',
  'AWP | Atheris (Factory New)',
  'AWP | Mortis (Factory New)',
  'AWP | Duality (Factory New)',
  'AWP | Chrome Cannon (Factory New)',

  'AK-47 | Wild Lotus (Factory New)',
  'AK-47 | Gold Arabesque (Factory New)',
  'AK-47 | Fire Serpent (Factory New)',
  'AK-47 | Vulcan (Factory New)',
  'AK-47 | Hydroponic (Factory New)',
  'AK-47 | Fuel Injector (Factory New)',
  'AK-47 | Bloodsport (Factory New)',
  'AK-47 | The Empress (Factory New)',
  'AK-47 | Asiimov (Factory New)',
  'AK-47 | Printstream (Factory New)',
  'AK-47 | Inheritance (Factory New)',
  'AK-47 | Neon Rider (Factory New)',
  'AK-47 | Neon Revolution (Factory New)',
  'AK-47 | Case Hardened (Factory New)',
  'AK-47 | Redline (Factory New)',
  'AK-47 | Slate (Factory New)',
  'AK-47 | Frontside Misty (Factory New)',
  'AK-47 | Point Disarray (Factory New)',
  'AK-47 | Nightwish (Factory New)',
  'AK-47 | Head Shot (Factory New)',
  'AK-47 | Ice Coaled (Factory New)',
  'AK-47 | Legion of Anubis (Factory New)',
  'AK-47 | Phantom Disruptor (Factory New)',
  'AK-47 | Cartel (Factory New)',

  'M4A4 | Howl (Factory New)',
  'M4A4 | Poseidon (Factory New)',
  'M4A4 | Eye of Horus (Factory New)',
  'M4A4 | The Coalition (Factory New)',
  'M4A4 | Asiimov (Factory New)',
  'M4A4 | Temukau (Factory New)',
  'M4A4 | The Emperor (Factory New)',
  'M4A4 | Neo-Noir (Factory New)',
  'M4A4 | In Living Color (Factory New)',
  'M4A4 | Hellfire (Factory New)',
  'M4A4 | Desolate Space (Factory New)',
  'M4A4 | Buzz Kill (Factory New)',
  'M4A4 | Cyber Security (Factory New)',
  'M4A4 | Tooth Fairy (Factory New)',
  'M4A4 | Spider Lily (Factory New)',

  'M4A1-S | Welcome to the Jungle (Factory New)',
  'M4A1-S | Imminent Danger (Factory New)',
  'M4A1-S | Knight (Factory New)',
  'M4A1-S | Hot Rod (Factory New)',
  'M4A1-S | Blue Phosphor (Factory New)',
  'M4A1-S | Printstream (Factory New)',
  'M4A1-S | Player Two (Factory New)',
  'M4A1-S | Golden Coil (Factory New)',
  'M4A1-S | Hyper Beast (Factory New)',
  'M4A1-S | Cyrex (Factory New)',
  'M4A1-S | Decimator (Factory New)',
  'M4A1-S | Mecha Industries (Factory New)',
  'M4A1-S | Nightmare (Factory New)',
  'M4A1-S | Chantico\'s Fire (Factory New)',
  'M4A1-S | Black Lotus (Factory New)',
  'M4A1-S | Leaded Glass (Factory New)',

  'Desert Eagle | Blaze (Factory New)',
  'Desert Eagle | Fennec Fox (Factory New)',
  'Desert Eagle | Printstream (Factory New)',
  'Desert Eagle | Ocean Drive (Factory New)',
  'Desert Eagle | Code Red (Factory New)',
  'Desert Eagle | Golden Koi (Factory New)',
  'Desert Eagle | Kumicho Dragon (Factory New)',
  'Desert Eagle | Mecha Industries (Factory New)',
  'Desert Eagle | Conspiracy (Factory New)',
  'Desert Eagle | Trigger Discipline (Factory New)',
  'Desert Eagle | Light Rail (Factory New)',

  'USP-S | Kill Confirmed (Factory New)',
  'USP-S | Printstream (Factory New)',
  'USP-S | The Traitor (Factory New)',
  'USP-S | Neo-Noir (Factory New)',
  'USP-S | Monster Mashup (Factory New)',
  'USP-S | Cortex (Factory New)',
  'USP-S | Cyrex (Factory New)',
  'USP-S | Jawbreaker (Factory New)',
  'USP-S | Blueprint (Factory New)',

  'Glock-18 | Fade (Factory New)',
  'Glock-18 | Gamma Doppler (Factory New)',
  'Glock-18 | Bullet Queen (Factory New)',
  'Glock-18 | Water Elemental (Factory New)',
  'Glock-18 | Vogue (Factory New)',
  'Glock-18 | Wasteland Rebel (Factory New)',
  'Glock-18 | Neo-Noir (Factory New)',
  'Glock-18 | Block-18 (Factory New)',
  'Glock-18 | Franklin (Factory New)',

  '★ Butterfly Knife | Fade (Factory New)',
  '★ Butterfly Knife | Doppler (Factory New)',
  '★ Butterfly Knife | Marble Fade (Factory New)',
  '★ Butterfly Knife | Crimson Web (Factory New)',
  '★ Butterfly Knife | Tiger Tooth (Factory New)',
  '★ Butterfly Knife | Slaughter (Factory New)',
  '★ Butterfly Knife | Autotronic (Factory New)',
  '★ Butterfly Knife | Lore (Factory New)',
  '★ Butterfly Knife | Black Laminate (Factory New)',
  '★ Butterfly Knife | Blue Steel (Factory New)',
  '★ Butterfly Knife | Damascus Steel (Factory New)',
  '★ Butterfly Knife | Stained (Factory New)',
  '★ Butterfly Knife | Urban Masked (Factory New)',
  '★ Butterfly Knife | Safari Mesh (Factory New)',

  '★ Karambit | Fade (Factory New)',
  '★ Karambit | Doppler (Factory New)',
  '★ Karambit | Marble Fade (Factory New)',
  '★ Karambit | Crimson Web (Factory New)',
  '★ Karambit | Tiger Tooth (Factory New)',
  '★ Karambit | Slaughter (Factory New)',
  '★ Karambit | Autotronic (Factory New)',
  '★ Karambit | Lore (Factory New)',
  '★ Karambit | Black Laminate (Factory New)',
  '★ Karambit | Case Hardened (Factory New)',
  '★ Karambit | Blue Steel (Factory New)',
  '★ Karambit | Damascus Steel (Factory New)',

  '★ M9 Bayonet | Fade (Factory New)',
  '★ M9 Bayonet | Doppler (Factory New)',
  '★ M9 Bayonet | Marble Fade (Factory New)',
  '★ M9 Bayonet | Crimson Web (Factory New)',
  '★ M9 Bayonet | Tiger Tooth (Factory New)',
  '★ M9 Bayonet | Lore (Factory New)',
  '★ M9 Bayonet | Slaughter (Factory New)',
  '★ M9 Bayonet | Autotronic (Factory New)',

  '★ Skeleton Knife | Fade (Factory New)',
  '★ Skeleton Knife | Slaughter (Factory New)',
  '★ Skeleton Knife | Crimson Web (Factory New)',
  '★ Skeleton Knife | Case Hardened (Factory New)',
  '★ Skeleton Knife | Blue Steel (Factory New)',

  '★ Talon Knife | Fade (Factory New)',
  '★ Talon Knife | Doppler (Factory New)',
  '★ Talon Knife | Marble Fade (Factory New)',
  '★ Talon Knife | Tiger Tooth (Factory New)',

  '★ Bayonet | Fade (Factory New)',
  '★ Bayonet | Doppler (Factory New)',
  '★ Bayonet | Marble Fade (Factory New)',
  '★ Bayonet | Tiger Tooth (Factory New)',
  '★ Bayonet | Lore (Factory New)',
  '★ Bayonet | Autotronic (Factory New)',

  '★ Stiletto Knife | Fade (Factory New)',
  '★ Stiletto Knife | Doppler (Factory New)',
  '★ Stiletto Knife | Marble Fade (Factory New)',
  '★ Stiletto Knife | Tiger Tooth (Factory New)',

  '★ Nomad Knife | Fade (Factory New)',
  '★ Nomad Knife | Slaughter (Factory New)',
  '★ Nomad Knife | Case Hardened (Factory New)',
  '★ Nomad Knife | Crimson Web (Factory New)',

  '★ Flip Knife | Fade (Factory New)',
  '★ Flip Knife | Doppler (Factory New)',
  '★ Flip Knife | Marble Fade (Factory New)',
  '★ Flip Knife | Tiger Tooth (Factory New)',
  '★ Flip Knife | Lore (Factory New)'
];

const needed = priorityList.filter(name => !existing[name]);
console.log(`Checking ${needed.length} high-priority guns & knives on CSMarketAPI...`);

function fetchPrice(name) {
  return new Promise((resolve) => {
    const url = `https://api.csmarketapi.com/v1/listings/latest/aggregate?market_hash_name=${encodeURIComponent(name)}&key=${API_KEY}`;
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (res.statusCode === 200) {
          try {
            const parsed = JSON.parse(data);
            const listings = parsed.listings || [];
            let minPrice = null;
            for (const l of listings) {
              const p = l.min_price || l.median_price || l.mean_price;
              if (p && typeof p === 'number' && p > 0) {
                if (minPrice === null || p < minPrice) minPrice = p;
              }
            }
            resolve({ success: true, name, tokens: minPrice ? Math.round(minPrice * 100) : null });
          } catch (e) {
            resolve({ success: false, name });
          }
        } else {
          resolve({ success: false, name });
        }
      });
    }).on('error', () => resolve({ success: false, name }));
  });
}

async function run() {
  let added = 0;
  for (const name of needed) {
    const res = await fetchPrice(name);
    if (res.success && res.tokens) {
      existing[name] = res.tokens;
      added++;
    }
    await new Promise(r => setTimeout(r, 60));
  }
  console.log(`Added ${added} verified priority prices directly from CSMarketAPI! Total: ${Object.keys(existing).length}`);
  fs.writeFileSync('src/prices.json', JSON.stringify(existing, null, 2));
}

run();
