import https from 'https';
import fs from 'fs';

const API_KEY = 'csmarketapi_key_3xkpfam40278801smx6w';

// Read FN names
const skins = JSON.parse(fs.readFileSync('fn_names.json', 'utf8'));

// Top prioritized weapons & knives to query
const priorityWeapons = ['AK-47', 'M4A4', 'M4A1-S', 'AWP', 'Desert Eagle', 'USP-S', 'Glock-18', 'Butterfly Knife', 'Karambit', 'M9 Bayonet', 'Skeleton Knife', 'Bayonet', 'Talon Knife', 'Nomad Knife', 'Stiletto Knife', 'Flip Knife', 'Classic Knife', 'Ursus Knife', 'Huntsman Knife', 'Bowie Knife', 'Survival Knife', 'Sport Gloves', 'Specialist Gloves', 'Driver Gloves', 'Hand Wraps', 'Moto Gloves', 'Hydra Gloves', 'Broken Fang Gloves', 'Bloodhound Gloves', 'Galil AR', 'FAMAS', 'SG 553', 'AUG', 'SSG 08', 'MP9', 'MAC-10', 'P90', 'UMP-45', 'P250', 'Five-SeveN', 'CZ75-Auto', 'Tec-9', 'Dual Berettas', 'R8 Revolver'];

// Filter priority skins
const targetSkins = [];
const seen = new Set();

for (const s of skins) {
  const isPrio = priorityWeapons.some(w => s.weapon && s.weapon.includes(w)) || (s.name && (s.name.includes('Knife') || s.name.includes('Bayonet') || s.name.includes('Karambit') || s.name.includes('Gloves')));
  if (isPrio && !seen.has(s.name)) {
    seen.add(s.name);
    targetSkins.push(s);
  }
}

// Limit to 500 verified requests (to stay safely under the 1k monthly quota)
const queue = targetSkins.slice(0, 500);
console.log(`Starting verified CSMarketAPI price fetching for ${queue.length} items...`);

function fetchPrice(marketHashName) {
  return new Promise((resolve) => {
    const url = `https://api.csmarketapi.com/v1/listings/latest/aggregate?market_hash_name=${encodeURIComponent(marketHashName)}&key=${API_KEY}`;
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (res.statusCode === 200) {
          try {
            const parsed = JSON.parse(data);
            const listings = parsed.listings || [];
            let minPrice = null;
            let avgPrice = null;
            let count = 0;
            let sum = 0;

            for (const l of listings) {
              const p = l.min_price || l.median_price || l.mean_price;
              if (p && typeof p === 'number' && p > 0) {
                if (minPrice === null || p < minPrice) minPrice = p;
                sum += p;
                count++;
              }
            }
            if (count > 0) avgPrice = sum / count;

            resolve({
              success: true,
              name: marketHashName,
              minUsd: minPrice,
              avgUsd: avgPrice,
              tokens: minPrice ? Math.round(minPrice * 100) : null
            });
          } catch (e) {
            resolve({ success: false, name: marketHashName, err: e.message });
          }
        } else {
          resolve({ success: false, name: marketHashName, status: res.statusCode, body: data });
        }
      });
    }).on('error', (err) => resolve({ success: false, name: marketHashName, err: err.message }));
  });
}

// Concurrent batch execution (concurrency: 5)
async function run() {
  const results = {};
  const CONCURRENCY = 5;
  let index = 0;
  let successful = 0;

  async function worker() {
    while (index < queue.length) {
      const item = queue[index++];
      const res = await fetchPrice(item.name);
      if (res.success && res.tokens) {
        results[item.name] = res.tokens;
        successful++;
        if (successful % 25 === 0 || successful === queue.length) {
          console.log(`Verified [${successful}/${queue.length}] prices from CSMarketAPI...`);
        }
      }
      // Small sleep to avoid burst rate limiting
      await new Promise(r => setTimeout(r, 60));
    }
  }

  const workers = Array.from({ length: CONCURRENCY }, () => worker());
  await Promise.all(workers);

  console.log(`Done! Successfully verified and fetched ${Object.keys(results).length} skin prices directly from CSMarketAPI.`);
  fs.writeFileSync('src/prices.json', JSON.stringify(results, null, 2));
  console.log('Saved to src/prices.json!');
}

run();
