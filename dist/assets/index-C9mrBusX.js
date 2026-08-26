(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&n(c)}).observe(document,{childList:!0,subtree:!0});function o(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(r){if(r.ep)return;r.ep=!0;const a=o(r);fetch(r.href,a)}})();const pe="csup_data",O={user:null,balance:0,stats:{deposited:0,profit:0,upgrades:0,wins:0,losses:0,bestDrop:null},history:[]};let T=null,V=[];function me(){try{const e=localStorage.getItem(pe);T=e?{...O,...JSON.parse(e)}:{...O},T.stats={...O.stats,...T.stats||{}}}catch{T={...O}}return T}function Z(){try{localStorage.setItem(pe,JSON.stringify(T))}catch{}V.forEach(e=>e(T))}function k(){return T||me(),T}function Ce(e){return V.push(e),()=>{V=V.filter(t=>t!==e)}}function Le(e,t){const o=k();o.user={name:e,avatar:null,id:Math.floor(Math.random()*9e5)+1e5},Z()}function Pe(e){const t=k();t.user&&(t.user.avatar=e),Z()}function Ke(e){const t=k();t.balance+=e,t.stats.deposited+=e,Z()}function Be(e){const t=k();t.stats.upgrades++,e.won?(t.stats.wins++,t.balance+=e.payout,t.stats.profit+=e.payout-e.wager,(!t.stats.bestDrop||e.payout>t.stats.bestDrop.value)&&(t.stats.bestDrop={name:e.skin.name,image:e.skin.image,wear:e.skin.wear,value:e.payout})):(t.stats.losses++,t.balance=Math.max(0,t.balance-e.wager),t.stats.profit-=e.wager),t.history.unshift({skin:{name:e.skin.name,image:e.skin.image,wear:e.skin.wear},wager:e.wager,payout:e.won?e.payout:0,chance:e.chance,roll:e.roll,won:e.won,ts:Date.now()}),t.history.length>100&&(t.history.length=100),Z()}function J(){return k().balance}function w(e){return e>=1e6?(e/1e6).toFixed(2)+"M":e>=1e4?(e/1e3).toFixed(1)+"K":e.toLocaleString("en-US",{maximumFractionDigits:2})}const m={"★ Hand Wraps | Badlands (Factory New)":81669,"★ Hand Wraps | Spruce DDPAT (Factory New)":70984,"★ Hand Wraps | Duct Tape (Factory New)":53433,"★ Hand Wraps | Desert Shamagh (Factory New)":17518,"★ Hand Wraps | Cobalt Skulls (Factory New)":117468,"★ Hand Wraps | Overprint (Factory New)":38371,"★ Hand Wraps | Giraffe (Factory New)":20269,"★ Hand Wraps | Arboreal (Factory New)":17439,"★ Hand Wraps | Leather (Factory New)":109702,"★ Hand Wraps | Constrictor (Factory New)":24664,"★ Hand Wraps | Slaughter (Factory New)":125834,"★ Moto Gloves | Turtle (Factory New)":39800,"★ Moto Gloves | Eclipse (Factory New)":84500,"★ Moto Gloves | Blood Pressure (Factory New)":63905,"★ Moto Gloves | Finish Line (Factory New)":42e3,"★ Moto Gloves | POW! (Factory New)":55999,"★ Moto Gloves | 3rd Commando Company (Factory New)":24336,"★ Moto Gloves | Spearmint (Factory New)":625431,"★ Moto Gloves | Boom! (Factory New)":95e3,"★ Moto Gloves | Cool Mint (Factory New)":181e3,"★ Moto Gloves | Smoke Out (Factory New)":59935,"★ Moto Gloves | Polygon (Factory New)":54999,"★ Moto Gloves | Transport (Factory New)":23500,"★ Driver Gloves | Snow Leopard (Factory New)":2e5,"★ Driver Gloves | Lunar Weave (Factory New)":112e3,"★ Driver Gloves | Queen Jaguar (Factory New)":36657,"★ Driver Gloves | Imperial Plaid (Factory New)":88255,"★ Driver Gloves | Convoy (Factory New)":66790,"★ Driver Gloves | Rezan the Red (Factory New)":58e3,"★ Driver Gloves | King Snake (Factory New)":229887,"★ Driver Gloves | Crimson Weave (Factory New)":255131,"★ Driver Gloves | Diamondback (Factory New)":68217,"★ Driver Gloves | Overtake (Factory New)":31e3,"★ Driver Gloves | Black Tie (Factory New)":118585,"★ Driver Gloves | Racing Green (Factory New)":20500,"★ Specialist Gloves | Forest DDPAT (Factory New)":65429,"★ Specialist Gloves | Emerald Web (Factory New)":371950,"★ Specialist Gloves | Fade (Factory New)":161983,"★ Specialist Gloves | Field Agent (Factory New)":92562,"★ Specialist Gloves | Crimson Kimono (Factory New)":837869,"★ Specialist Gloves | Buckshot (Factory New)":22656,"★ Specialist Gloves | Marble Fade (Factory New)":163029,"★ Specialist Gloves | Foundation (Factory New)":173500,"★ Specialist Gloves | Lt. Commander (Factory New)":53e3,"★ Specialist Gloves | Tiger Strike (Factory New)":94e3,"★ Specialist Gloves | Crimson Web (Factory New)":120995,"★ Specialist Gloves | Mogul (Factory New)":52481,"★ Sport Gloves | Omega (Factory New)":142046,"★ Sport Gloves | Vice (Factory New)":628323,"★ Sport Gloves | Hedge Maze (Factory New)":2713809,"★ Sport Gloves | Scarlet Shamagh (Factory New)":101611,"★ Sport Gloves | Big Game (Factory New)":70033,"★ Sport Gloves | Nocts (Factory New)":258765,"★ Sport Gloves | Superconductor (Factory New)":848834,"★ Sport Gloves | Arid (Factory New)":324640,"★ Sport Gloves | Amphibious (Factory New)":222500,"★ Sport Gloves | Bronze Morph (Factory New)":42044,"★ Sport Gloves | Pandora's Box (Factory New)":23e5,"★ Sport Gloves | Slingshot (Factory New)":280185,"★ Bloodhound Gloves | Charred (Factory New)":45690,"★ Bloodhound Gloves | Guerrilla (Factory New)":44979,"★ Bloodhound Gloves | Bronzed (Factory New)":56457,"★ Bloodhound Gloves | Snakebite (Factory New)":38972,"★ Broken Fang Gloves | Needle Point (Factory New)":15500,"★ Broken Fang Gloves | Jade (Factory New)":57191,"★ Broken Fang Gloves | Yellow-banded (Factory New)":25083,"★ Broken Fang Gloves | Unhinged (Factory New)":26425,"★ Hydra Gloves | Emerald (Factory New)":14112,"★ Hydra Gloves | Case Hardened (Factory New)":32988,"★ Hydra Gloves | Mangrove (Factory New)":12213,"★ Hydra Gloves | Rattler (Factory New)":11500,"AK-47 | Searing Rage (Factory New)":1963,"StatTrak™ AK-47 | Searing Rage (Factory New)":2899,"AK-47 | The Oligarch (Factory New)":26900,"StatTrak™ AK-47 | The Oligarch (Factory New)":45407,"AK-47 | The Outsiders (Factory New)":6575,"StatTrak™ AK-47 | The Outsiders (Factory New)":7381,"AK-47 | Inheritance (Factory New)":9200,"StatTrak™ AK-47 | Inheritance (Factory New)":24973,"AK-47 | Hydroponic (Factory New)":398179,"AK-47 | Cartel (Factory New)":5210,"StatTrak™ AK-47 | Cartel (Factory New)":7999,"AK-47 | Case Hardened (Factory New)":33262,"StatTrak™ AK-47 | Case Hardened (Factory New)":87917,"AK-47 | Phantom Disruptor (Factory New)":2025,"StatTrak™ AK-47 | Phantom Disruptor (Factory New)":2500,"AK-47 | Neon Revolution (Factory New)":22700,"StatTrak™ AK-47 | Neon Revolution (Factory New)":19314,"AK-47 | Legion of Anubis (Factory New)":4500,"StatTrak™ AK-47 | Legion of Anubis (Factory New)":5626,"AK-47 | Asiimov (Factory New)":28417,"StatTrak™ AK-47 | Asiimov (Factory New)":46767,"AK-47 | Uncharted (Factory New)":245,"StatTrak™ AK-47 | Uncharted (Factory New)":400,"AK-47 | Ice Coaled (Factory New)":1220,"StatTrak™ AK-47 | Ice Coaled (Factory New)":3061,"AK-47 | Aquamarine Revenge (Factory New)":15e3,"StatTrak™ AK-47 | Aquamarine Revenge (Factory New)":27777,"AK-47 | Elite Build (Factory New)":833,"StatTrak™ AK-47 | Elite Build (Factory New)":2470,"AK-47 | Nightwish (Factory New)":9500,"StatTrak™ AK-47 | Nightwish (Factory New)":12363,"AK-47 | Point Disarray (Factory New)":5660,"StatTrak™ AK-47 | Point Disarray (Factory New)":7964,"AK-47 | Vulcan (Factory New)":54549,"StatTrak™ AK-47 | Vulcan (Factory New)":139777,"AK-47 | Frontside Misty (Factory New)":12157,"StatTrak™ AK-47 | Frontside Misty (Factory New)":16e3,"AK-47 | Head Shot (Factory New)":8353,"StatTrak™ AK-47 | Head Shot (Factory New)":8512,"AK-47 | Wild Lotus (Factory New)":142e4,"AK-47 | Panthera onca (Factory New)":37958,"Souvenir AK-47 | Panthera onca (Factory New)":57213,"AK-47 | Neon Rider (Factory New)":18843,"StatTrak™ AK-47 | Neon Rider (Factory New)":34e3,"AK-47 | X-Ray (Factory New)":22e4,"StatTrak™ AK-47 | Fire Serpent (Factory New)":499999,"AK-47 | Fire Serpent (Factory New)":222693,"AK-47 | Crossfade (Factory New)":450,"AK-47 | First Class (Factory New)":18818,"AK-47 | B the Monster (Factory New)":36761,"AK-47 | Jaguar (Factory New)":45e3,"StatTrak™ AK-47 | Jaguar (Factory New)":84025,"AK-47 | Emerald Pinstripe (Factory New)":1557,"AK-47 | Wasteland Rebel (Factory New)":35500,"StatTrak™ AK-47 | Wasteland Rebel (Factory New)":139900,"AK-47 | Jet Set (Factory New)":107299,"AK-47 | Leet Museo (Factory New)":50169,"StatTrak™ AK-47 | Leet Museo (Factory New)":24711,"AK-47 | Bloodsport (Factory New)":13811,"StatTrak™ AK-47 | Bloodsport (Factory New)":34499,"AK-47 | The Empress (Factory New)":17500,"StatTrak™ AK-47 | The Empress (Factory New)":3e4,"AK-47 | Gold Arabesque (Factory New)":206348,"Souvenir AK-47 | Gold Arabesque (Factory New)":210749,"AK-47 | Rat Rod (Factory New)":7083,"StatTrak™ AK-47 | Rat Rod (Factory New)":4002,"AK-47 | Slate (Factory New)":1336,"StatTrak™ AK-47 | Slate (Factory New)":4e3,"AK-47 | Steel Delta (Factory New)":1300,"Souvenir AK-47 | Steel Delta (Factory New)":1322,"AK-47 | Fuel Injector (Factory New)":37099,"StatTrak™ AK-47 | Fuel Injector (Factory New)":76e3,"AK-47 | Orbit Mk01 (Factory New)":9305,"StatTrak™ AK-47 | Orbit Mk01 (Factory New)":8826,"AK-47 | Olive Polycam (Factory New)":33,"AK-47 | Blue Laminate (Factory New)":3197,"AK-47 | Black Laminate (Factory New)":26991,"StatTrak™ AK-47 | Blue Laminate (Factory New)":4084,"Souvenir AK-47 | Black Laminate (Factory New)":48888,"AK-47 | Green Laminate (Factory New)":4500,"Souvenir AK-47 | Green Laminate (Factory New)":2705,"AK-47 | Red Laminate (Factory New)":47355,"StatTrak™ AK-47 | Red Laminate (Factory New)":102926,"Souvenir AK-47 | Safety Net (Factory New)":3916,"AK-47 | Safety Net (Factory New)":1629,"AK-47 | Baroque Purple (Factory New)":7157,"AK-47 | Nouveau Rouge (Factory New)":5641,"AK-47 | Midnight Laminate (Factory New)":1399,"AK-47 | Wintergreen (Factory New)":400,"AK-47 | VariCamo Grey (Factory New)":35,"AK-47 | Safari Mesh (Factory New)":650,"Souvenir AK-47 | Safari Mesh (Factory New)":2177,"AK-47 | Jungle Spray (Factory New)":15200,"AK-47 | Predator (Factory New)":8945,"AUG | Amber Fade (Factory New)":468,"AUG | Death by Puppy (Factory New)":957,"StatTrak™ AUG | Death by Puppy (Factory New)":1334,"StatTrak™ AUG | Ricochet (Factory New)":213,"AUG | Ricochet (Factory New)":235,"AUG | Midnight Lily (Factory New)":28300,"AUG | Random Access (Factory New)":880,"AUG | Surveillance (Factory New)":145,"Souvenir AUG | Random Access (Factory New)":722,"Souvenir AUG | Carved Jade (Factory New)":927,"AUG | Carved Jade (Factory New)":3895,"AUG | Flame Jörmungandr (Factory New)":30247,"AUG | Anodized Navy (Factory New)":2643,"AUG | Hot Rod (Factory New)":32900,"AUG | Steel Sentinel (Factory New)":134,"Souvenir AUG | Steel Sentinel (Factory New)":156,"AUG | Luxe Trim (Factory New)":239,"StatTrak™ AUG | Luxe Trim (Factory New)":356,"StatTrak™ AUG | Trigger Discipline (Factory New)":163,"AUG | Trigger Discipline (Factory New)":63,"AUG | Akihabara Accept (Factory New)":341506,"AUG | Chameleon (Factory New)":7400,"StatTrak™ AUG | Chameleon (Factory New)":8e3,"AUG | Momentum (Factory New)":3658,"StatTrak™ AUG | Momentum (Factory New)":5352,"AUG | Triqua (Factory New)":139,"StatTrak™ AUG | Triqua (Factory New)":190,"StatTrak™ AUG | Torque (Factory New)":950,"AUG | Torque (Factory New)":700,"AUG | Fleet Flock (Factory New)":2435,"StatTrak™ AUG | Fleet Flock (Factory New)":2676,"AUG | Arctic Wolf (Factory New)":1284,"StatTrak™ AUG | Arctic Wolf (Factory New)":1489,"AUG | Eye of Zapems (Factory New)":748,"Souvenir AUG | Eye of Zapems (Factory New)":2449,"StatTrak™ AUG | Aristocrat (Factory New)":576,"AUG | Aristocrat (Factory New)":491,"AUG | Plague (Factory New)":372,"StatTrak™ AUG | Plague (Factory New)":343,"Souvenir AUG | Sand Storm (Factory New)":998,"AUG | Sand Storm (Factory New)":3500,"AUG | Stymphalian (Factory New)":835,"StatTrak™ AUG | Stymphalian (Factory New)":1003,"AUG | Syd Mead (Factory New)":2383,"StatTrak™ AUG | Syd Mead (Factory New)":2120,"AUG | Tom Cat (Factory New)":80,"AUG | Lil' Pig (Factory New)":7821,"StatTrak™ AUG | Tom Cat (Factory New)":100,"AUG | Amber Slipstream (Factory New)":122,"StatTrak™ AUG | Amber Slipstream (Factory New)":83,"Souvenir AUG | Spalted Wood (Factory New)":87,"AUG | Spalted Wood (Factory New)":150,"AUG | Snake Pit (Factory New)":12,"AUG | Wings (Factory New)":998,"StatTrak™ AUG | Wings (Factory New)":1660,"Souvenir AUG | Snake Pit (Factory New)":30,"AUG | Commando Company (Factory New)":3,"AUG | Navy Murano (Factory New)":1377,"StatTrak™ AUG | Bengal Tiger (Factory New)":12500,"AUG | Bengal Tiger (Factory New)":7069,"AUG | Contractor (Factory New)":94,"AUG | Colony (Factory New)":1999,"Souvenir AUG | Contractor (Factory New)":626,"Souvenir AUG | Colony (Factory New)":929,"AUG | Storm (Factory New)":114,"Souvenir AUG | Storm (Factory New)":944,"AUG | Daedalus (Factory New)":591,"Souvenir AUG | Condemned (Factory New)":8e3,"AUG | Condemned (Factory New)":526,"Souvenir AUG | Sweeper (Factory New)":19,"AUG | Sweeper (Factory New)":6,"AUG | Radiation Hazard (Factory New)":620,"Souvenir AUG | Radiation Hazard (Factory New)":515,"AWP | Fade (Factory New)":71450,"AWP | PAW (Factory New)":595,"StatTrak™ AWP | PAW (Factory New)":1022,"AWP | Graphite (Factory New)":12198,"StatTrak™ AWP | Graphite (Factory New)":30284,"AWP | Lightning Strike (Factory New)":40757,"StatTrak™ AWP | Lightning Strike (Factory New)":84105,"AWP | Silk Tiger (Factory New)":53204,"AWP | Worm God (Factory New)":408,"StatTrak™ AWP | Worm God (Factory New)":668,"AWP | Ice Coaled (Factory New)":2700,"StatTrak™ AWP | Ice Coaled (Factory New)":5999,"AWP | LongDog (Factory New)":54110,"AWP | Printstream (Factory New)":14881,"StatTrak™ AWP | Printstream (Factory New)":31755,"AWP | Chrome Cannon (Factory New)":6444,"StatTrak™ AWP | Chrome Cannon (Factory New)":13899,"StatTrak™ AWP | Chromatic Aberration (Factory New)":4222,"AWP | Chromatic Aberration (Factory New)":5900,"AWP | Oni Taiji (Factory New)":53900,"StatTrak™ AWP | Oni Taiji (Factory New)":88707,"AWP | Hyper Beast (Factory New)":13864,"StatTrak™ AWP | Hyper Beast (Factory New)":21275,"AWP | Elite Build (Factory New)":7508,"StatTrak™ AWP | Elite Build (Factory New)":8559,"AWP | Neo-Noir (Factory New)":4500,"StatTrak™ AWP | Neo-Noir (Factory New)":7500,"AWP | Fever Dream (Factory New)":1780,"StatTrak™ AWP | Fever Dream (Factory New)":2600,"AWP | Capillary (Factory New)":847,"StatTrak™ AWP | Capillary (Factory New)":879,"AWP | Atheris (Factory New)":3653,"StatTrak™ AWP | Atheris (Factory New)":3369,"AWP | Containment Breach (Factory New)":42389,"StatTrak™ AWP | Containment Breach (Factory New)":68181,"AWP | Wildfire (Factory New)":13299,"StatTrak™ AWP | Wildfire (Factory New)":23e3,"AWP | Corticera (Factory New)":12254,"StatTrak™ AWP | Corticera (Factory New)":1e4,"AWP | Dragon Lore (Factory New)":111e4,"Souvenir AWP | Dragon Lore (Factory New)":1193e3,"AWP | Medusa (Factory New)":420205,"AWP | Crakow! (Factory New)":8085,"Souvenir AWP | Crakow! (Factory New)":13989,"AWP | Green Energy (Factory New)":3800,"AWP | Mortis (Factory New)":1289,"StatTrak™ AWP | Mortis (Factory New)":1500,"AWP | The Prince (Factory New)":219514,"AWP | Exoskeleton (Factory New)":3849,"StatTrak™ AWP | Exoskeleton (Factory New)":2712,"AWP | Gungnir (Factory New)":1147700,"AWP | Desert Hydra (Factory New)":149893,"Souvenir AWP | Desert Hydra (Factory New)":151700,"AWP | Duality (Factory New)":1150,"StatTrak™ AWP | Duality (Factory New)":1903,"AWP | Phobos (Factory New)":690,"StatTrak™ AWP | Phobos (Factory New)":680,"AWP | Black Nile (Factory New)":2208,"Souvenir AWP | Black Nile (Factory New)":2523,"AWP | CMYK (Factory New)":69e3,"StatTrak™ AWP | BOOM (Factory New)":69326,"AWP | BOOM (Factory New)":35e3,"AWP | Pink DDPAT (Factory New)":14380,"Souvenir AWP | Pink DDPAT (Factory New)":48392,"StatTrak™ AWP | Electric Hive (Factory New)":8318,"AWP | Acheron (Factory New)":150,"AWP | Electric Hive (Factory New)":8616,"Souvenir AWP | Acheron (Factory New)":2512,"AWP | POP AWP (Factory New)":4297,"AWP | Arsenic Spill (Factory New)":72,"AWP | Sun in Leo (Factory New)":7213,"AWP | Safari Mesh (Factory New)":800,"Souvenir AWP | Safari Mesh (Factory New)":2262,"AWP | Snake Camo (Factory New)":34438,"★ Bayonet | Fade (Factory New)":30904,"★ Bayonet | Doppler (Factory New)":36825,"★ StatTrak™ Bayonet | Doppler (Factory New)":34032,"★ Bayonet | Gamma Doppler (Factory New)":41e3,"★ StatTrak™ Bayonet | Fade (Factory New)":38868,"★ StatTrak™ Bayonet | Gamma Doppler (Factory New)":50917,"★ Bayonet | Marble Fade (Factory New)":31414,"★ StatTrak™ Bayonet | Marble Fade (Factory New)":31914,"★ Bayonet | Freehand (Factory New)":17559,"★ StatTrak™ Bayonet | Freehand (Factory New)":23856,"★ Bayonet | Slaughter (Factory New)":34499,"★ StatTrak™ Bayonet | Slaughter (Factory New)":42e3,"★ Bayonet | Tiger Tooth (Factory New)":25299,"★ StatTrak™ Bayonet | Tiger Tooth (Factory New)":30400,"★ Bayonet | Blue Steel (Factory New)":38699,"★ StatTrak™ Bayonet | Blue Steel (Factory New)":9e4,"★ Bayonet | Damascus Steel (Factory New)":17e3,"★ StatTrak™ Bayonet | Damascus Steel (Factory New)":28160,"★ Bayonet | Stained (Factory New)":28811,"★ Bayonet | Case Hardened (Factory New)":46500,"★ StatTrak™ Bayonet | Case Hardened (Factory New)":46848,"★ Bayonet | Lore (Factory New)":4e4,"★ StatTrak™ Bayonet | Lore (Factory New)":48700,"M4A4 | Howl (Factory New)":626677,"M4A4 | Poseidon (Factory New)":170581,"M4A4 | Eye of Horus (Factory New)":74353,"M4A4 | The Coalition (Factory New)":12e4,"M4A4 | Temukau (Factory New)":9e3,"M4A4 | The Emperor (Factory New)":24999,"M4A4 | Neo-Noir (Factory New)":9600,"M4A4 | In Living Color (Factory New)":7500,"M4A4 | Hellfire (Factory New)":34e3,"M4A4 | Desolate Space (Factory New)":6800,"M4A4 | Buzz Kill (Factory New)":50800,"M4A4 | Cyber Security (Factory New)":14300,"M4A4 | Tooth Fairy (Factory New)":1372,"M4A4 | Spider Lily (Factory New)":5983,"M4A1-S | Welcome to the Jungle (Factory New)":158997,"M4A1-S | Imminent Danger (Factory New)":129755,"M4A1-S | Knight (Factory New)":247779,"M4A1-S | Hot Rod (Factory New)":140182,"M4A1-S | Blue Phosphor (Factory New)":54340,"M4A1-S | Printstream (Factory New)":38832,"M4A1-S | Player Two (Factory New)":13871,"M4A1-S | Golden Coil (Factory New)":24169,"M4A1-S | Hyper Beast (Factory New)":27299,"M4A1-S | Cyrex (Factory New)":16499,"M4A1-S | Decimator (Factory New)":4194,"M4A1-S | Mecha Industries (Factory New)":22154,"M4A1-S | Nightmare (Factory New)":21796,"M4A1-S | Chantico's Fire (Factory New)":24572,"M4A1-S | Black Lotus (Factory New)":1199,"M4A1-S | Leaded Glass (Factory New)":4407,"Desert Eagle | Blaze (Factory New)":54771,"Desert Eagle | Fennec Fox (Factory New)":43214,"Desert Eagle | Printstream (Factory New)":6853,"Desert Eagle | Ocean Drive (Factory New)":26279,"Desert Eagle | Code Red (Factory New)":15464,"Desert Eagle | Golden Koi (Factory New)":2e4,"Desert Eagle | Kumicho Dragon (Factory New)":7099,"Desert Eagle | Mecha Industries (Factory New)":1699,"Desert Eagle | Conspiracy (Factory New)":1890,"Desert Eagle | Trigger Discipline (Factory New)":691,"Desert Eagle | Light Rail (Factory New)":1234,"USP-S | Kill Confirmed (Factory New)":21485,"USP-S | Printstream (Factory New)":9694,"USP-S | The Traitor (Factory New)":8741,"USP-S | Neo-Noir (Factory New)":9113,"USP-S | Monster Mashup (Factory New)":8537,"USP-S | Cortex (Factory New)":3199,"USP-S | Cyrex (Factory New)":4494,"USP-S | Jawbreaker (Factory New)":1802,"USP-S | Blueprint (Factory New)":9175,"Glock-18 | Fade (Factory New)":129900,"Glock-18 | Gamma Doppler (Factory New)":11100,"Glock-18 | Bullet Queen (Factory New)":10900,"Glock-18 | Water Elemental (Factory New)":5787,"Glock-18 | Vogue (Factory New)":1252,"Glock-18 | Wasteland Rebel (Factory New)":10085,"Glock-18 | Neo-Noir (Factory New)":16834,"Glock-18 | Block-18 (Factory New)":169,"Glock-18 | Franklin (Factory New)":13999,"★ Butterfly Knife | Fade (Factory New)":189987,"★ Butterfly Knife | Doppler (Factory New)":197400,"★ Butterfly Knife | Marble Fade (Factory New)":121802,"★ Butterfly Knife | Crimson Web (Factory New)":478586,"★ Butterfly Knife | Tiger Tooth (Factory New)":99900,"★ Butterfly Knife | Slaughter (Factory New)":123900,"★ Butterfly Knife | Autotronic (Factory New)":132706,"★ Butterfly Knife | Lore (Factory New)":190284,"★ Butterfly Knife | Black Laminate (Factory New)":84e3,"★ Butterfly Knife | Blue Steel (Factory New)":110035,"★ Butterfly Knife | Damascus Steel (Factory New)":80500,"★ Butterfly Knife | Stained (Factory New)":77680,"★ Butterfly Knife | Urban Masked (Factory New)":103056,"★ Butterfly Knife | Safari Mesh (Factory New)":69900,"★ Karambit | Fade (Factory New)":179500,"★ Karambit | Doppler (Factory New)":122562,"★ Karambit | Marble Fade (Factory New)":88e3,"★ Karambit | Crimson Web (Factory New)":769459,"★ Karambit | Tiger Tooth (Factory New)":71690,"★ Karambit | Slaughter (Factory New)":106968,"★ Karambit | Autotronic (Factory New)":157900,"★ Karambit | Lore (Factory New)":1e5,"★ Karambit | Black Laminate (Factory New)":100494,"★ Karambit | Case Hardened (Factory New)":159800,"★ Karambit | Blue Steel (Factory New)":97e3,"★ Karambit | Damascus Steel (Factory New)":64e3,"★ M9 Bayonet | Fade (Factory New)":88300,"★ M9 Bayonet | Doppler (Factory New)":88399,"★ M9 Bayonet | Marble Fade (Factory New)":62900,"★ M9 Bayonet | Crimson Web (Factory New)":36e4,"★ M9 Bayonet | Tiger Tooth (Factory New)":55900,"★ M9 Bayonet | Lore (Factory New)":111987,"★ M9 Bayonet | Slaughter (Factory New)":77043,"★ M9 Bayonet | Autotronic (Factory New)":113618,"★ Skeleton Knife | Fade (Factory New)":47099,"★ Skeleton Knife | Slaughter (Factory New)":36192,"★ Skeleton Knife | Crimson Web (Factory New)":136764,"★ Skeleton Knife | Case Hardened (Factory New)":4e4,"★ Skeleton Knife | Blue Steel (Factory New)":35544,"★ Talon Knife | Fade (Factory New)":74164,"★ Talon Knife | Doppler (Factory New)":75989,"★ Talon Knife | Marble Fade (Factory New)":49499,"★ Talon Knife | Tiger Tooth (Factory New)":42099,"★ Bayonet | Autotronic (Factory New)":51702,"★ Stiletto Knife | Fade (Factory New)":38699,"★ Stiletto Knife | Doppler (Factory New)":43028,"★ Stiletto Knife | Marble Fade (Factory New)":25999,"★ Stiletto Knife | Tiger Tooth (Factory New)":23287,"★ Nomad Knife | Fade (Factory New)":25680,"★ Nomad Knife | Slaughter (Factory New)":21899,"★ Nomad Knife | Case Hardened (Factory New)":32300,"★ Nomad Knife | Crimson Web (Factory New)":71777,"★ Flip Knife | Fade (Factory New)":25799,"★ Flip Knife | Doppler (Factory New)":28819,"★ Flip Knife | Marble Fade (Factory New)":21499,"★ Flip Knife | Tiger Tooth (Factory New)":18500,"★ Flip Knife | Lore (Factory New)":24987},We="https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/skins_not_grouped.json",X="csup_skins_verified_v8",xe=1e3*60*60*6;let S=null,Q=!1,q=null;const we=[{id:"sticker-titan-holo-kato14",name:"Sticker | Titan (Holo) | Katowice 2014",weapon:"Sticker",pattern:"Titan (Holo)",wear:"Factory New",category:"Sticker",categoryId:"sfui_invpanel_filter_stickers",rarity:"Contraband",rarityId:"rarity_contraband",rarityColor:"#ffd700",stattrak:!1,image:"https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJai0ki7VeTHjM-sJnCW8Vli_YTxuAm2FVLll4Lh8x1T4P6hJqZrJfHAXjXGkr0i4rc_GSjixEh35GSAnNr8IyqSbg8kA8ciRrQJshGm0oqwlCzKr50",price:m["Sticker | Titan (Holo) | Katowice 2014"]||185e4},{id:"sticker-ibp-holo-kato14",name:"Sticker | iBUYPOWER (Holo) | Katowice 2014",weapon:"Sticker",pattern:"iBUYPOWER (Holo)",wear:"Factory New",category:"Sticker",categoryId:"sfui_invpanel_filter_stickers",rarity:"Contraband",rarityId:"rarity_contraband",rarityColor:"#ffd700",stattrak:!1,image:"https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJai0ki7VeTHjM-sJnCW8Vli_YTxuAm2FVL4nIP57S1M6uCRYKthL77KW2XAkr91tLQ-S33iwhly62jcn9yrcy2fOlBxA5JyRuVf40W7xoC2Kaq8sK3FB_Eg",price:m["Sticker | iBUYPOWER (Holo) | Katowice 2014"]||24e5},{id:"sticker-vox-holo-kato14",name:"Sticker | Vox Eminor (Holo) | Katowice 2014",weapon:"Sticker",pattern:"Vox Eminor (Holo)",wear:"Factory New",category:"Sticker",categoryId:"sfui_invpanel_filter_stickers",rarity:"Contraband",rarityId:"rarity_contraband",rarityColor:"#ffd700",stattrak:!1,image:"https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJai0ki7VeTHjM-sJnCW8Vli_YTxuAm2FVLnkY7l8CtV4OCRYKthL76WWWXIxewvs-c5SirkwE9_4TzTz9j4JCieZgMhCZEhE7IOuxm_k9S0Kaq8sAIJzkJO",price:m["Sticker | Vox Eminor (Holo) | Katowice 2014"]||85e4},{id:"sticker-reason-holo-kato14",name:"Sticker | Reason Gaming (Holo) | Katowice 2014",weapon:"Sticker",pattern:"Reason Gaming (Holo)",wear:"Factory New",category:"Sticker",categoryId:"sfui_invpanel_filter_stickers",rarity:"Contraband",rarityId:"rarity_contraband",rarityColor:"#ffd700",stattrak:!1,image:"https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJai0ki7VeTHjM-sJnCW8Vli_YTxuAm2FVLjm5fz8ixk5_2iZ-o-I6PDX2HFxbsmtORsG3jgxEQm6mWHm9r9In_EbVV0DZciELULsRO-jJS5YC3mluwy",price:m["Sticker | Reason Gaming (Holo) | Katowice 2014"]||165e4},{id:"sticker-howling-dawn",name:"Sticker | Howling Dawn",weapon:"Sticker",pattern:"Howling Dawn",wear:"Factory New",category:"Sticker",categoryId:"sfui_invpanel_filter_stickers",rarity:"Contraband",rarityId:"rarity_contraband",rarityColor:"#ffd700",stattrak:!1,image:"https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJai0ki7VeTHjMmuOHaC619h7delpVHoVhH4kJHf-SNM4bz9bKY_dPWQWDCUkLxy57g_H3DgkB5w42uAzIv4I3meOAQlApdwFO5YrFDmxUNp_lL7",price:m["Sticker | Howling Dawn"]||28e4},{id:"grail-dlore-fn",name:"AWP | Dragon Lore (Factory New)",weapon:"AWP",pattern:"Dragon Lore",wear:"Factory New",category:"Sniper Rifle",categoryId:"sfui_invpanel_filter_rifle",rarity:"Covert",rarityId:"rarity_ancient",rarityColor:"#eb4b4b",stattrak:!1,image:"https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk4veqYaF7IfysCnWRxuF4j-B-Xxa_nBovp3Pdwtj9cC_GaAd0DZdwQu9fuhS4kNy0NePntVTbjYpCyyT_3CgY5i9j_a9cBkcCWUKV",price:m["AWP | Dragon Lore (Factory New)"]},{id:"grail-gungnir-fn",name:"AWP | Gungnir (Factory New)",weapon:"AWP",pattern:"Gungnir",wear:"Factory New",category:"Sniper Rifle",categoryId:"sfui_invpanel_filter_rifle",rarity:"Covert",rarityId:"rarity_ancient",rarityColor:"#eb4b4b",stattrak:!1,image:"https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf-jFk7uW-V6N4LvedB3WvzedxuPUnHnjnzUl0sWrdztitI3rDZgJzAsZ1QOFY4UPqldDgMO_l41HXit9AmTK-0H227dAsvQ",price:m["AWP | Gungnir (Factory New)"]},{id:"grail-howl-fn",name:"M4A4 | Howl (Factory New)",weapon:"M4A4",pattern:"Howl",wear:"Factory New",category:"Rifle",categoryId:"sfui_invpanel_filter_rifle",rarity:"Contraband",rarityId:"rarity_contraband",rarityColor:"#ffd700",stattrak:!0,image:"https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwiFO0P_6afVSKP-EAm6extF6ueZhW2exwkl2tmTXwt39eCiUPQR2DMN4TOVetUK8xoLgM-K341eM2otDnC6okGoXufBz_TAB",price:m["M4A4 | Howl (Factory New)"]},{id:"grail-wild-lotus-fn",name:"AK-47 | Wild Lotus (Factory New)",weapon:"AK-47",pattern:"Wild Lotus",wear:"Factory New",category:"Rifle",categoryId:"sfui_invpanel_filter_rifle",rarity:"Covert",rarityId:"rarity_ancient",rarityColor:"#eb4b4b",stattrak:!1,image:"https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlV61-LPGdCliWzeFkse1WQyC0nQlpsDuGyt-pdnyRPA4hDcYkR-QPuhi-wdPuYbyx5AaMidkQnC_-2ilIuzErvbi4ijV5Mw",price:m["AK-47 | Wild Lotus (Factory New)"]},{id:"grail-butterfly-fade",name:"★ Butterfly Knife | Fade (Factory New)",weapon:"Butterfly Knife",pattern:"Fade",wear:"Factory New",category:"Knife",categoryId:"sfui_invpanel_filter_melee",rarity:"Covert",rarityId:"rarity_ancient_weapon",rarityColor:"#ffd700",stattrak:!1,image:"https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Z-ua6bbZrLOmsD2avx-9ytd5lRi67gVNwsDvSwtqqc3iXZg4kCZYjReYLtRbum9XgYuvm5wbWjtgUzCn3iSsf8G81tFEeH9rw",price:m["★ Butterfly Knife | Fade (Factory New)"]},{id:"grail-gloves-pandora",name:"★ Sport Gloves | Pandora's Box (Factory New)",weapon:"Sport Gloves",pattern:"Pandora's Box",wear:"Factory New",category:"Gloves",categoryId:"sfui_invpanel_filter_gloves",rarity:"Extraordinary",rarityId:"rarity_ancient_weapon",rarityColor:"#ffd700",stattrak:!1,image:"https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Tk5UvzWCL2kpn2-DFk_OKherB0H-CGHHecxNF6ueZhW2exk01w4j7cmYn4eHPCbAMhApdwTOIN5BPsx9yyYu605FTeid0Uy3j3kGoXueKyz5wo",price:m["★ Sport Gloves | Pandora's Box (Factory New)"]}],Ee={"Butterfly Knife":36e4,Karambit:29e4,"M9 Bayonet":25e4,"Skeleton Knife":18e4,"Talon Knife":15e4,Bayonet:125e3,"Nomad Knife":11e4,"Stiletto Knife":95e3,"Flip Knife":85e3,"Classic Knife":75e3,"Ursus Knife":65e3,"Huntsman Knife":58e3,"Paracord Knife":54e3,"Bowie Knife":52e3,"Survival Knife":48e3,"Falchion Knife":44e3,"Gut Knife":32e3,"Shadow Daggers":28e3,"Navaja Knife":25e3,"Kukri Knife":11e4},$e={Fade:2.5,Doppler:2.3,"Gamma Doppler":2.4,"Marble Fade":2.2,Lore:2,"Tiger Tooth":1.7,"Crimson Web":1.8,Autotronic:1.55,Slaughter:1.55,"Case Hardened":1.45,"Black Laminate":1.25,Freehand:1.05,"Bright Water":.95,"Blue Steel":1,"Damascus Steel":.95,Stained:.85,"Rust Coat":.8,"Urban Masked":.7,"Forest DDPAT":.65,"Safari Mesh":.6,Night:.9},le={rarity_common:{min:15,max:85},rarity_uncommon:{min:80,max:450},rarity_rare:{min:350,max:1800},rarity_mythical:{min:1400,max:6500},rarity_legendary:{min:5500,max:32e3},rarity_ancient:{min:22e3,max:14e4},rarity_contraband:{min:5e5,max:12e5},rarity_ancient_weapon:{min:12e4,max:85e4}};function Ue(e){let t=5381;for(let o=0;o<e.length;o++)t=(t<<5)+t+e.charCodeAt(o)>>>0;return t}function Ie(e){var v,f,_,P;const t=e.name.replace(/\s*\([^)]*\)\s*$/,"")+" (Factory New)";if(m[t])return m[t];const o=t.replace(/^★\s*/,""),n="★ "+o;if(m[o])return m[o];if(m[n])return m[n];const r=e.name||"",a=((v=e.weapon)==null?void 0:v.name)||"",c=((f=e.pattern)==null?void 0:f.name)||"",s=((_=e.category)==null?void 0:_.id)||"",l=((P=e.rarity)==null?void 0:P.id)||"rarity_common";if(s==="sfui_invpanel_filter_melee"||a.toLowerCase().includes("knife")||a.toLowerCase().includes("bayonet")||a.toLowerCase().includes("karambit")||a.toLowerCase().includes("daggers")){let d=85e3;for(const[K,$]of Object.entries(Ee))if(a.includes(K)||r.includes(K)){d=$;break}let b=1;for(const[K,$]of Object.entries($e))if(c.includes(K)||r.includes(K)){b=$;break}const R=e.stattrak?1.4:1;return Math.round(d*b*R)}if(s==="sfui_invpanel_filter_gloves"||a.toLowerCase().includes("gloves")||a.toLowerCase().includes("wraps")){let d=14e4;return c.includes("Vice")||c.includes("Pandora")||c.includes("Spearmint")||c.includes("Hedge Maze")?d=65e4:(c.includes("Crimson")||c.includes("King Snake")||c.includes("Amphibious")||c.includes("Superconductor"))&&(d=28e4),d}const h=le[l]||le.rarity_common,g=Ue(e.id||r)%1e4/1e4,N=h.min+(h.max-h.min)*Math.sqrt(g),G=e.stattrak?1.6:1;return Math.max(15,Math.round(N*G))}function De(e){var n,r,a,c,s,l,p,W,h,A,g,N,G,v,f,_,P;const t=new Set,o=[];for(const d of e){if(!d.image||!d.name||!d.rarity)continue;const b=((n=d.wear)==null?void 0:n.name)||"",R=((r=d.category)==null?void 0:r.id)==="sfui_invpanel_filter_melee"||((c=(a=d.weapon)==null?void 0:a.name)==null?void 0:c.toLowerCase().includes("knife"))||((l=(s=d.weapon)==null?void 0:s.name)==null?void 0:l.toLowerCase().includes("bayonet")),K=((p=d.category)==null?void 0:p.id)==="sfui_invpanel_filter_gloves",$=((W=d.category)==null?void 0:W.id)==="sfui_invpanel_filter_stickers";if(!(b==="Factory New"||b===""||R||K||$))continue;const ce=`${((h=d.weapon)==null?void 0:h.name)||""}|${((A=d.pattern)==null?void 0:A.name)||""}|${d.stattrak?"ST":""}`;if(t.has(ce))continue;t.add(ce);const Me=Ie(d);o.push({id:d.id,name:d.name.replace(/\s*\([^)]*\)\s*$/,"")+" (Factory New)",weapon:((g=d.weapon)==null?void 0:g.name)||"",pattern:((N=d.pattern)==null?void 0:N.name)||"",wear:"Factory New",category:((G=d.category)==null?void 0:G.name)||"",categoryId:((v=d.category)==null?void 0:v.id)||"",rarity:((f=d.rarity)==null?void 0:f.name)||"",rarityId:((_=d.rarity)==null?void 0:_.id)||"",rarityColor:((P=d.rarity)==null?void 0:P.color)||"#b0c3d9",stattrak:!!d.stattrak,image:d.image,price:Me})}return[...we,...o].sort((d,b)=>d.price-b.price)}async function He(){return S&&S.length>50?S:q||(Q=!0,q=(async()=>{try{const e=localStorage.getItem(X)||sessionStorage.getItem(X);if(e){const{data:t,ts:o}=JSON.parse(e);if(Date.now()-o<xe&&(t==null?void 0:t.length)>100)return S=t,Q=!1,S}}catch{}try{const e=await fetch(We);if(!e.ok)throw new Error(`HTTP ${e.status}`);const t=await e.json();S=De(t);try{localStorage.setItem(X,JSON.stringify({data:S,ts:Date.now()}))}catch{}}catch(e){console.error("Failed to fetch skins:",e),S=we}return Q=!1,S})(),q)}function L(){return S||[]}function Re(e){const t=L();return e<=0?t.slice(0,150):t.filter(o=>o.price<=e)}function Oe(e){if(!e||e<=0)return L().slice(0,150);const t=Math.ceil(e*1.01);return L().filter(o=>o.price>=t)}function qe(e){return{rarity_common:"#b0c3d9",rarity_uncommon:"#5e98d9",rarity_rare:"#4b69ff",rarity_mythical:"#8847ff",rarity_legendary:"#d32ce6",rarity_ancient:"#eb4b4b",rarity_ancient_weapon:"#e4ae39",rarity_contraband:"#ffd700"}[e]||"#b0c3d9"}let de=null,M=null;function Ve(e){return e[Math.floor(Math.random()*e.length)]}function ge(){const e=L();if(!e.length)return null;const t=Ve(e),o=(3+Math.random()*92).toFixed(1),n=Math.random()<parseFloat(o)/100*.88;return{skin:t,pct:o,won:n}}function ve(e){const t=document.createElement("div");return t.className="feed__item",t.innerHTML=`
    <img class="feed__item-img" src="${e.skin.image}" alt="" loading="lazy" onerror="this.style.display='none'">
    <div class="feed__item-info">
      <div class="feed__item-skin" style="color:${e.skin.rarityColor}">${e.skin.pattern||e.skin.weapon}</div>
      <div class="feed__item-price"><span class="tk tk--sm"></span> ${w(e.skin.price)}</div>
    </div>
    <div class="feed__item-pct ${e.won?"win":"lose"}">${e.won?"↑":"↓"}${e.pct}%</div>
  `,t}function ze(e){if(M=e,!M)return;if(L().length)for(let o=0;o<18;o++){const n=ge();n&&M.appendChild(ve(n))}Ye()}function Ye(){de||(de=setInterval(()=>{if(!M||!L().length)return;const e=ge();if(e)for(M.prepend(ve(e));M.children.length>30;)M.removeChild(M.lastChild)},1800+Math.random()*3200))}let y=null,u=null,D=!1,C="over",i=null,z="",Y="",H="price",F=[],ee=0;function ne(){if(!y||!u||u.price<=0)return 50;const e=y.price/u.price*100;return Math.min(95,Math.max(.5,e))}function fe(e){return e>=60?"high chance":e>=35?"medium chance":"low chance"}function Ne(e){return e>=55?"#10b981":e>=30?"#f59e0b":"#f43f5e"}function Fe(e,t){const c=2*Math.PI*140,s=e/100*360,l=e/100*c,p=c-l,h=(t==="over"?90:270)-s/2;let A="";for(let N=0;N<48;N++){const v=(N/48*360-90)*Math.PI/180,f=N%6===0,_=180+(140+24/2+3)*Math.cos(v),P=180+(140+24/2+3)*Math.sin(v),d=180+(140+24/2+(f?12:6))*Math.cos(v),b=180+(140+24/2+(f?12:6))*Math.sin(v);A+=`<line x1="${_}" y1="${P}" x2="${d}" y2="${b}" stroke="${f?"rgba(217, 70, 239, 0.45)":"rgba(255, 255, 255, 0.10)"}" stroke-width="${f?1.5:1}"/>`}const g=`
    <text x="${40-24/2-14}" y="184" text-anchor="middle" fill="#8896ab" font-size="10" font-weight="700">50%</text>
    <text x="${320+24/2+14}" y="184" text-anchor="middle" fill="#8896ab" font-size="10" font-weight="700">50%</text>
    <text x="180" y="${40-24/2-10}" text-anchor="middle" fill="#8896ab" font-size="10" font-weight="700">100%</text>
  `;return`
    <svg viewBox="0 0 360 360" id="gauge-svg">
      <defs>
        <linearGradient id="neonGradient" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stop-color="#f43f5e"/>
          <stop offset="35%" stop-color="#ec4899"/>
          <stop offset="70%" stop-color="#d946ef"/>
          <stop offset="100%" stop-color="#a855f7"/>
        </linearGradient>
      </defs>
      ${A}
      <!-- Outer & Inner Track Borders -->
      <circle cx="180" cy="180" r="${140+24/2}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      <circle cx="180" cy="180" r="140" fill="none" stroke="rgba(22, 16, 36, 0.95)" stroke-width="24"/>
      <circle cx="180" cy="180" r="${140-24/2}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      
      <!-- Filled Winning Arc -->
      <circle cx="180" cy="180" r="140" fill="none"
        stroke="url(#neonGradient)" stroke-width="24"
        stroke-dasharray="${l} ${p}"
        stroke-linecap="butt"
        transform="rotate(${h} 180 180)"
        id="gauge-arc"/>
      
      ${g}

      <!-- Center Pointer Arrow (Initial position pointing up from bottom) -->
      <g id="gauge-pointer" style="transform-origin: 180px 180px; transform: rotate(${t==="over"?0:180}deg)">
        <polygon points="180,310 172,332 188,332" fill="#f43f5e"/>
        <line x1="180" y1="310" x2="180" y2="235" stroke="#ec4899" stroke-width="2" stroke-dasharray="3 3" opacity="0.75"/>
      </g>
    </svg>
  `}function he(e,t,o){const n=e.rarityColor||qe(e.rarityId),r=e.image?`<img class="skin-card__img" src="${e.image}" alt="${e.name}" loading="lazy" onerror="this.style.opacity='0.25'">`:'<div class="skin-card__img" style="background:var(--bg-input);border-radius:6px"></div>';return`
    <div class="skin-card${t?" selected":""}" data-id="${e.id}" data-panel="${o}" style="--card-rarity:${n}">
      ${r}
      <div class="skin-card__name" title="${e.name}">${e.pattern||e.weapon}</div>
      <div class="skin-card__wear">${e.wear}</div>
      <div class="skin-card__price"><span class="tk tk--sm"></span> ${w(e.price)}</div>
    </div>
  `}function j(){return`<svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="var(--primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.6">
    <polyline points="17 11 12 6 7 11"/>
    <polyline points="17 18 12 13 7 18"/>
  </svg>`}function je(){return`<svg viewBox="0 0 24 24" width="30" height="30" class="gauge__center-icon" fill="none" stroke="url(#neonGradient)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="17 12 12 7 7 12"/>
    <polyline points="17 17 12 12 7 17"/>
  </svg>`}function ye(){return'<svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>'}function Se(){const e=J(),t=ne(),o=fe(t),n=Ne(t);return`
    <div class="upgrade-top-logo">
      <img src="/logo.png" alt="CSup">
    </div>

    <div class="upgrade-panels">
      <!-- Left Panel: Selected Wager Skin -->
      <div class="upgrade-panel" id="panel-left">
        <div class="upgrade-panel__title">Select skins and balance to use</div>
        ${y?`<div class="upgrade-panel__selected">
              ${y.image?`<img class="upgrade-panel__skin-img" src="${y.image}" alt="">`:""}
              <div class="upgrade-panel__skin-name">${y.pattern||y.weapon}</div>
              <div class="upgrade-panel__skin-wear">${y.wear}</div>
              <div class="upgrade-panel__skin-price"><span class="tk"></span> ${w(y.price)}</div>
            </div>`:`<div class="upgrade-panel__empty">${j()}<span>Pick from My skins</span></div>`}
      </div>

      <!-- Center: 360 Circle Gauge -->
      <div class="gauge-wrap">
        <div class="gauge" id="gauge">
          ${Fe(t,C)}
          <div class="gauge__center">
            ${je()}
            <div class="gauge__pct-num" id="gauge-num" style="color:${n}">${t.toFixed(2)}%</div>
            <div class="gauge__pct-label" id="gauge-lbl">${o}</div>
          </div>
        </div>
      </div>

      <!-- Right Panel: Selected Target Skin -->
      <div class="upgrade-panel" id="panel-right">
        <div class="upgrade-panel__title">Select skin for upgrade</div>
        ${u?`<div class="upgrade-panel__selected">
              ${u.image?`<img class="upgrade-panel__skin-img" src="${u.image}" alt="">`:""}
              <div class="upgrade-panel__skin-name">${u.pattern||u.weapon}</div>
              <div class="upgrade-panel__skin-wear">${u.wear}</div>
              <div class="upgrade-panel__skin-price"><span class="tk"></span> ${w(u.price)}</div>
            </div>`:`<div class="upgrade-panel__empty">${j()}<span>Pick a target skin</span></div>`}
      </div>
    </div>

    <!-- Controls -->
    <div class="upgrade-controls">
      <div class="upgrade-wager-bar">
        <div class="upgrade-wager__left">
          <span>Balance to wager:</span>
          <span class="tk tk--sm"></span>
          <span class="upgrade-wager__val">${w(y?y.price:0)}</span>
        </div>
        <div class="upgrade-wager__max">Total Balance: ${w(e)}</div>
      </div>

      <div class="upgrade-btn-row">
        <div class="ou-toggle">
          <button class="ou-toggle__btn ${C==="over"?"active":""}" data-ou="over">OVER</button>
          <button class="ou-toggle__btn ${C==="under"?"active":""}" data-ou="under">UNDER</button>
        </div>

        <button class="upgrade-btn" id="roll-btn" ${!y||!u||D?"disabled":""}>
          <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
          Upgrade
        </button>

        <button class="mult-btn ${(i==null?void 0:i.type)==="mult"&&(i==null?void 0:i.val)===2?"active":""}" data-mx="2">x2</button>
        <button class="mult-btn ${(i==null?void 0:i.type)==="mult"&&(i==null?void 0:i.val)===4?"active":""}" data-mx="4">x4</button>
        <button class="mult-btn ${(i==null?void 0:i.type)==="mult"&&(i==null?void 0:i.val)===8?"active":""}" data-mx="8">x8</button>
        <button class="mult-btn ${(i==null?void 0:i.type)==="pct"&&(i==null?void 0:i.val)===35?"active":""}" data-pf="35">35%</button>
        <button class="mult-btn ${(i==null?void 0:i.type)==="pct"&&(i==null?void 0:i.val)===55?"active":""}" data-pf="55">55%</button>
        <button class="mult-btn ${(i==null?void 0:i.type)==="pct"&&(i==null?void 0:i.val)===75?"active":""}" data-pf="75">75%</button>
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
            ${ye()}
            <input type="text" id="search-l" placeholder="Search my skins..." value="${z}">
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
            <button class="catalog__filter-btn ${H==="price"?"active":""}" data-sr="price">Price</button>
            <button class="catalog__filter-btn ${H==="rarity"?"active":""}" data-sr="rarity">Rarity</button>
          </div>
          <div class="catalog__search">
            ${ye()}
            <input type="text" id="search-r" placeholder="Search upgrade targets..." value="${Y}">
          </div>
        </div>
        <div class="catalog__grid" id="grid-right"><div class="catalog__loading">Pick a skin on the left first</div></div>
      </div>
    </div>

    <!-- BIG-ASS EMPTY WHITE BOX BELOW ITEM SELECTORS -->
    <div class="white-box-bottom"></div>
  `}function te(){var a;const e=document.getElementById("gauge");if(!e)return;const t=ne(),o=Ne(t);(a=e.querySelector("#gauge-svg"))==null||a.remove(),e.insertAdjacentHTML("afterbegin",Fe(t,C));const n=document.getElementById("gauge-num"),r=document.getElementById("gauge-lbl");n&&(n.textContent=t.toFixed(2)+"%",n.style.color=o),r&&(r.textContent=fe(t))}function ue(){const e=document.getElementById("panel-left"),t=document.getElementById("panel-right");e&&(e.innerHTML='<div class="upgrade-panel__title">Select skins and balance to use</div>'+(y?`<div class="upgrade-panel__selected">
            ${y.image?`<img class="upgrade-panel__skin-img" src="${y.image}" alt="">`:""}
            <div class="upgrade-panel__skin-name">${y.pattern||y.weapon}</div>
            <div class="upgrade-panel__skin-wear">${y.wear}</div>
            <div class="upgrade-panel__skin-price"><span class="tk"></span> ${w(y.price)}</div>
          </div>`:`<div class="upgrade-panel__empty">${j()}<span>Pick from My skins</span></div>`)),t&&(t.innerHTML='<div class="upgrade-panel__title">Select skin for upgrade</div>'+(u?`<div class="upgrade-panel__selected">
            ${u.image?`<img class="upgrade-panel__skin-img" src="${u.image}" alt="">`:""}
            <div class="upgrade-panel__skin-name">${u.pattern||u.weapon}</div>
            <div class="upgrade-panel__skin-wear">${u.wear}</div>
            <div class="upgrade-panel__skin-price"><span class="tk"></span> ${w(u.price)}</div>
          </div>`:`<div class="upgrade-panel__empty">${j()}<span>Pick a target skin</span></div>`))}function ae(){const e=document.getElementById("grid-left");if(!e)return;const t=J();let o=Re(t);if(z){const r=z.toLowerCase();o=o.filter(a=>a.name.toLowerCase().includes(r)||a.weapon.toLowerCase().includes(r)||a.pattern.toLowerCase().includes(r))}if(o.sort((r,a)=>a.price-r.price),!o.length){e.innerHTML='<div class="catalog__loading">Top up your balance to unlock skins!</div>';return}const n=o.slice(0,100);e.innerHTML=n.map(r=>he(r,(y==null?void 0:y.id)===r.id,"l")).join("")}function B(){const e=document.getElementById("grid-right");if(!e)return;if(!y){e.innerHTML='<div class="catalog__loading">Select a skin on the left to view upgrades</div>';return}let t=Oe(y.price);if(i){if(i.type==="mult"){const r=y.price*i.val;t=t.filter(a=>a.price>=r*.75&&a.price<=r*1.35)}else if(i.type==="pct"){const r=y.price/i.val*100;t=t.filter(a=>a.price>=r*.75&&a.price<=r*1.35)}}if(Y){const r=Y.toLowerCase();t=t.filter(a=>a.name.toLowerCase().includes(r)||a.weapon.toLowerCase().includes(r)||a.pattern.toLowerCase().includes(r))}const o={rarity_common:0,rarity_uncommon:1,rarity_rare:2,rarity_mythical:3,rarity_legendary:4,rarity_ancient:5,rarity_contraband:6,rarity_ancient_weapon:7};if(H==="rarity"?t.sort((r,a)=>(o[a.rarityId]||0)-(o[r.rarityId]||0)):t.sort((r,a)=>r.price-a.price),!t.length){e.innerHTML='<div class="catalog__loading">No matching skins found for this range</div>';return}const n=t.slice(0,100);e.innerHTML=n.map(r=>he(r,(u==null?void 0:u.id)===r.id,"r")).join("")}function re(){const e=document.getElementById("roll-btn");e&&(e.disabled=!y||!u||D||y.price>J())}function Ze(e,t){let o=.92;t>=1e5?o=.78:t>=25e3?o=.84:t<=500&&(o=.96),ee>=2&&(o*=.75);const n=e*o,r=Math.random()*100<n;return r?ee++:ee=0,r}function Je(){if(D||!y||!u||y.price>J())return;D=!0,re();const e=ne(),t=Ze(e,y.price),o=e/100*360,n=o/2;let r;const a=!t&&Math.random()<.65;if(C==="over")if(t)r=-n+2+Math.random()*(o-4);else if(a)r=(Math.random()<.5?-1:1)===1?n+1+Math.random()*4:-n-1-Math.random()*4;else{const g=360-o;r=n+5+Math.random()*Math.max(1,g-10)}else if(t)r=180-n+2+Math.random()*(o-4);else if(a)r=(Math.random()<.5?-1:1)===1?180+n+1+Math.random()*4:180-n-1-Math.random()*4;else{const g=360-o;r=(180+n+5+Math.random()*Math.max(1,g-10))%360}r=(r%360+360)%360;const s=6*360+r,l=document.getElementById("gauge-pointer");document.getElementById("gauge-num");const p=document.getElementById("gauge-lbl"),W=5e3,h=performance.now();function A(g){const N=g-h,G=Math.min(1,N/W),v=1-Math.pow(1-G,5),f=s*v;if(l&&(l.style.transform=`rotate(${f}deg)`),G<1)requestAnimationFrame(A);else{const _=t?"#10b981":"#f43f5e";p&&(p.textContent=t?"UPGRADE SUCCESS":"UPGRADE FAILED",p.style.color=_),Be({skin:u,wager:y.price,payout:u.price,chance:e,roll:r,won:t}),setTimeout(()=>Xe(t,e),600)}}requestAnimationFrame(A)}function Xe(e,t){const o=document.createElement("div");o.className=`result-overlay ${e?"win":"lose"}`,o.innerHTML=`
    <div class="result-card">
      <div class="result-card__status ${e?"win":"lose"}">
        ${e?"UPGRADE SUCCESS!":"UPGRADE FAILED"}
      </div>
      ${u.image?`<img class="result-card__skin-img" src="${u.image}" alt="">`:""}
      <div class="result-card__skin-name">${u.name}</div>
      <div class="result-card__skin-wear">${u.wear}</div>
      <div class="result-card__value ${e?"win":"lose"}">
        ${e?"+":"-"}<span class="tk tk--lg"></span> ${w(e?u.price:y.price)}
      </div>
      <div class="result-card__roll">Upgrade Chance: ${t.toFixed(2)}% (${C.toUpperCase()})</div>
      <button class="result-close" id="result-continue-btn">Continue</button>
    </div>
  `,document.body.appendChild(o),document.getElementById("result-continue-btn").onclick=()=>{o.remove(),D=!1,u=null,y=null,i=null;const n=document.querySelector(".main");n&&(n.innerHTML=Se(),ke()),window.__updateHeader&&window.__updateHeader()}}function ke(){const e=document.getElementById("grid-left"),t=document.getElementById("grid-right");if(e){const a=c=>{const s=c.target.closest('.skin-card[data-panel="l"]');if(!s)return;const l=L().find(p=>p.id===s.dataset.id);l&&(y=l,u=null,te(),ue(),ae(),B(),re())};e.addEventListener("click",a),F.push(()=>e.removeEventListener("click",a))}if(t){const a=c=>{const s=c.target.closest('.skin-card[data-panel="r"]');if(!s)return;const l=L().find(p=>p.id===s.dataset.id);l&&(u=l,te(),ue(),B(),re())};t.addEventListener("click",a),F.push(()=>t.removeEventListener("click",a))}document.querySelectorAll("[data-ou]").forEach(a=>{const c=()=>{C=a.dataset.ou,document.querySelectorAll("[data-ou]").forEach(s=>s.classList.toggle("active",s.dataset.ou===C)),te()};a.addEventListener("click",c),F.push(()=>a.removeEventListener("click",c))}),document.querySelectorAll("[data-mx]").forEach(a=>{const c=()=>{const s=parseInt(a.dataset.mx);(i==null?void 0:i.type)==="mult"&&(i==null?void 0:i.val)===s?i=null:i={type:"mult",val:s},document.querySelectorAll("[data-mx]").forEach(l=>{l.classList.toggle("active",(i==null?void 0:i.type)==="mult"&&parseInt(l.dataset.mx)===(i==null?void 0:i.val))}),document.querySelectorAll("[data-pf]").forEach(l=>{l.classList.toggle("active",(i==null?void 0:i.type)==="pct"&&parseInt(l.dataset.pf)===(i==null?void 0:i.val))}),B()};a.addEventListener("click",c),F.push(()=>a.removeEventListener("click",c))}),document.querySelectorAll("[data-pf]").forEach(a=>{const c=()=>{const s=parseInt(a.dataset.pf);(i==null?void 0:i.type)==="pct"&&(i==null?void 0:i.val)===s?i=null:i={type:"pct",val:s},document.querySelectorAll("[data-mx]").forEach(l=>{l.classList.toggle("active",(i==null?void 0:i.type)==="mult"&&parseInt(l.dataset.mx)===(i==null?void 0:i.val))}),document.querySelectorAll("[data-pf]").forEach(l=>{l.classList.toggle("active",(i==null?void 0:i.type)==="pct"&&parseInt(l.dataset.pf)===(i==null?void 0:i.val))}),B()};a.addEventListener("click",c),F.push(()=>a.removeEventListener("click",c))});const o=document.getElementById("roll-btn");if(o){const a=()=>Je();o.addEventListener("click",a),F.push(()=>o.removeEventListener("click",a))}const n=document.getElementById("search-l");if(n){const a=()=>{z=n.value,ae()};n.addEventListener("input",a),F.push(()=>n.removeEventListener("input",a))}const r=document.getElementById("search-r");if(r){const a=()=>{Y=r.value,B()};r.addEventListener("input",a),F.push(()=>r.removeEventListener("input",a))}document.querySelectorAll("[data-sr]").forEach(a=>{const c=()=>{H=a.dataset.sr,document.querySelectorAll("[data-sr]").forEach(s=>s.classList.toggle("active",s.dataset.sr===H)),B()};a.addEventListener("click",c),F.push(()=>a.removeEventListener("click",c))}),ae(),B()}function Qe(){F.forEach(e=>e()),F=[]}const et=Object.freeze(Object.defineProperty({__proto__:null,destroy:Qe,init:ke,render:Se},Symbol.toStringTag,{value:"Module"}));let x=[],E="history";function Ae(){const e=k(),t=e.user||{name:"User",avatar:null,id:0},o=e.stats.profit,n=o>=0?"positive":"negative",r=o>=0?"+":"",a=e.stats.bestDrop,c=t.avatar?`<img src="${t.avatar}" alt="">`:t.name.charAt(0).toUpperCase(),s=a?`${a.image?`<img class="profile__best-drop-img" src="${a.image}" alt="">`:""}
       <div style="font-size:13px;font-weight:700">${a.name}</div>
       <div style="font-size:11px;color:var(--text-dim)">${a.wear||""}</div>
       <div style="display:flex;align-items:center;gap:4px;font-size:16px;font-weight:800;color:var(--primary)"><span class="tk"></span> ${w(a.value)}</div>`:'<div class="profile__best-drop-empty">Will be displayed after first game</div>',l=e.history.length?e.history.slice(0,30).map(p=>`
      <div class="profile__history-item">
        ${p.skin.image?`<img class="profile__history-img" src="${p.skin.image}" alt="" loading="lazy">`:'<div class="profile__history-img"></div>'}
        <div class="profile__history-info">
          <div class="profile__history-name">${p.skin.name}</div>
          <div class="profile__history-meta">${p.chance.toFixed(1)}% chance · Roll: ${p.roll.toFixed(2)}</div>
        </div>
        <div class="profile__history-result ${p.won?"win":"lose"}">
          ${p.won?"+":"-"}<span class="tk tk--sm"></span> ${w(p.won?p.payout:p.wager)}
        </div>
      </div>`).join(""):'<div style="padding:20px;text-align:center;color:var(--text-muted)">No upgrades yet</div>';return`
    <div class="profile">
      <div class="profile__card">
        <div class="profile__user">
          <div class="profile__avatar" id="profile-avatar-btn" title="Change avatar">
            ${c}
          </div>
          <div class="profile__name">${t.name}</div>
          <div class="profile__id" style="color:var(--primary)">ID ${t.id}</div>
        </div>

        <div class="profile__balance-section">
          <div class="profile__balance-title">Balance</div>
          <div class="profile__balance-amount">
            <span class="tk tk--lg"></span>
            ${w(e.balance)}
          </div>
          <button class="profile__topup-btn" id="profile-topup">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M20 6h-2.18c.11-.31.18-.65.18-1a3 3 0 00-5.47-1.72L12 4l-.53-.72A3 3 0 006 4c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2z"/></svg>
            Top up balance
          </button>
        </div>

        <div class="profile__best-drop">
          <div class="profile__best-drop-title">Best drop</div>
          ${s}
        </div>
      </div>

      <div class="profile__stats">
        <div class="profile__stat">
          <div class="profile__stat-val">${w(e.stats.deposited)}</div>
          <div class="profile__stat-label">Deposited</div>
        </div>
        <div class="profile__stat">
          <div class="profile__stat-val ${n}">${r}${w(Math.abs(o))}</div>
          <div class="profile__stat-label">Profit</div>
        </div>
        <div class="profile__stat">
          <div class="profile__stat-val">${e.stats.upgrades}</div>
          <div class="profile__stat-label">Upgrades</div>
        </div>
        <div class="profile__stat">
          <div class="profile__stat-val">${e.stats.upgrades?(e.stats.wins/e.stats.upgrades*100).toFixed(1)+"%":"0%"}</div>
          <div class="profile__stat-label">Win Rate</div>
        </div>
      </div>

      <div class="profile__tabs">
        <button class="profile__tab ${E==="history"?"active":""}" data-tab="history">Games history</button>
        <button class="profile__tab ${E==="inventory"?"active":""}" data-tab="inventory">Inventory</button>
      </div>

      <div class="profile__tab-content" id="profile-tab-content">
        ${E==="history"?l:`<div style="padding:20px;text-align:center;color:var(--text-muted)">You don't have any items yet</div>`}
      </div>
    </div>
    <input type="file" id="avatar-file-input" accept="image/*" style="display:none">
  `}function _e(){const e=document.getElementById("profile-avatar-btn"),t=document.getElementById("avatar-file-input"),o=document.getElementById("profile-topup");if(e&&t){const n=()=>t.click();e.addEventListener("click",n),x.push(()=>e.removeEventListener("click",n));const r=a=>{const c=a.target.files[0];if(!c)return;const s=new FileReader;s.onload=l=>{Pe(l.target.result);const p=document.querySelector(".main");p&&(p.innerHTML=Ae(),_e()),window.__updateHeader&&window.__updateHeader()},s.readAsDataURL(c)};t.addEventListener("change",r),x.push(()=>t.removeEventListener("change",r))}if(o){const n=()=>{window.__showTopUp&&window.__showTopUp()};o.addEventListener("click",n),x.push(()=>o.removeEventListener("click",n))}document.querySelectorAll("[data-tab]").forEach(n=>{const r=()=>{E=n.dataset.tab,document.querySelectorAll("[data-tab]").forEach(c=>c.classList.toggle("active",c.dataset.tab===E));const a=document.getElementById("profile-tab-content");if(a)if(E==="history"){const c=k();a.innerHTML=c.history.length?c.history.slice(0,30).map(s=>`
              <div class="profile__history-item">
                ${s.skin.image?`<img class="profile__history-img" src="${s.skin.image}" alt="" loading="lazy">`:'<div class="profile__history-img"></div>'}
                <div class="profile__history-info">
                  <div class="profile__history-name">${s.skin.name}</div>
                  <div class="profile__history-meta">${s.chance.toFixed(1)}% chance · Roll: ${s.roll.toFixed(2)}</div>
                </div>
                <div class="profile__history-result ${s.won?"win":"lose"}">
                  ${s.won?"+":"-"}<span class="tk tk--sm"></span> ${w(s.won?s.payout:s.wager)}
                </div>
              </div>`).join(""):'<div style="padding:20px;text-align:center;color:var(--text-muted)">No upgrades yet</div>'}else a.innerHTML=`<div style="padding:20px;text-align:center;color:var(--text-muted)">You don't have any items yet</div>`};n.addEventListener("click",r),x.push(()=>n.removeEventListener("click",r))})}function tt(){x.forEach(e=>e()),x=[]}const at=Object.freeze(Object.defineProperty({__proto__:null,destroy:tt,init:_e,render:Ae},Symbol.toStringTag,{value:"Module"}));function rt(){return`
    <div class="tos">
      <h1>Terms of Service</h1>
      <p><strong>CS-UP Simulation Platform</strong> — Last updated: August 2026</p>

      <h2>1. Acceptance of Terms</h2>
      <p>By accessing or using CS-UP, you acknowledge and agree to these Terms of Service. If you do not agree with any portion of these terms, you must not use this website.</p>

      <h2>2. Simulation & Entertainment Platform Only</h2>
      <p>CS-UP is strictly a <strong>virtual simulation platform created exclusively for testing, research, and entertainment purposes</strong>.</p>
      <ul>
        <li><strong>No Real Currency:</strong> All tokens, balances, values, and bets on CS-UP are 100% fictional virtual units with zero monetary or real-world value.</li>
        <li><strong>No Deposits or Withdrawals:</strong> You cannot deposit real fiat currency, cryptocurrency, Steam items, or anything of value. You cannot withdraw tokens or skins to any Steam account, bank, or third party.</li>
        <li><strong>No Real CS2 Skins:</strong> Images and names of Counter-Strike 2 items are used solely for visual presentation. No actual virtual items are traded or transferred.</li>
        <li>This platform is NOT a gambling website, casino, or financial service.</li>
      </ul>

      <h2>3. User Age & Eligibility</h2>
      <p>You must be at least 18 years old to access and use this site. By using this service, you warrant and represent that you are of legal age.</p>

      <h2>4. Local Data & Privacy</h2>
      <ul>
        <li>User profile information, virtual balance, and simulation history are stored exclusively in your local browser storage.</li>
        <li>We do not collect, transmit, or sell any personal data or Steam credentials.</li>
      </ul>

      <h2>5. Intellectual Property Rights</h2>
      <ul>
        <li>Counter-Strike 2, CS:GO, Valve, and all associated logos and weapon assets are registered trademarks of Valve Corporation.</li>
        <li>CS-UP is an independent simulation project and is in no way affiliated with, sponsored by, or endorsed by Valve Corporation.</li>
      </ul>

      <h2>6. Limitation of Liability</h2>
      <p>CS-UP is provided strictly "AS IS" without warranties of any kind. Under no circumstances shall the operators be liable for any damages arising out of the use of this simulated interface.</p>

      <p style="margin-top:28px;color:var(--text-muted);font-size:12px">CS-UP &copy; 2026. Simulation platform purely for testing purposes.</p>
    </div>
  `}function ot(){}function it(){}const nt=Object.freeze(Object.defineProperty({__proto__:null,destroy:it,init:ot,render:rt},Symbol.toStringTag,{value:"Module"})),be={upgrade:et,profile:at,tos:nt};let U=null,I=1480+Math.floor(Math.random()*150),oe=4845e3+Math.floor(Math.random()*3e4);function st(){const e=location.hash.replace("#","").replace("/","")||"upgrade";return be[e]?e:"upgrade"}function ct(){var n,r;const e=k(),t=e.user,o=t!=null&&t.avatar?`<img src="${t.avatar}" alt="">`:((r=(n=t==null?void 0:t.name)==null?void 0:n.charAt(0))==null?void 0:r.toUpperCase())||"?";return`
    <header class="header">
      <a class="header__brand" href="#upgrade">
        <img src="/logo.png" alt="CSup" class="brand-logo-img">
      </a>

      <div class="header__stats">
        <div class="header__stat-item">
          <div class="header__stat-label">Online</div>
          <div class="header__stat-val" id="s-online">${I.toLocaleString()}</div>
        </div>
        <div class="header__stat-item">
          <div class="header__stat-label">Upgrades</div>
          <div class="header__stat-val" id="s-upgrades">${oe.toLocaleString()}</div>
        </div>
      </div>

      <div class="header__spacer"></div>

      <!-- EMPTY WHITE BOX NEXT TO BALANCE -->
      <div class="white-box-header"></div>

      <div class="header__balance">
        <span class="tk"></span>
        <span id="bal-display">${w(e.balance)}</span>
      </div>

      <button class="header__topup" id="topup-btn">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M20 6h-2.18c.11-.31.18-.65.18-1a3 3 0 00-5.47-1.72L12 4l-.53-.72A3 3 0 006 4c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2z"/></svg>
        Top Up
      </button>

      <a class="header__nav-link" href="#profile">Profile</a>

      <div class="header__avatar" id="hdr-avatar" title="${(t==null?void 0:t.name)||""}">${o}</div>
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
  `}function ie(){const e=st(),t=be[e],o=document.getElementById("main-content");o&&(U!=null&&U.destroy&&U.destroy(),U=t,o.innerHTML=t.render(),t.init&&t.init(),document.querySelectorAll(".header__nav-link").forEach(n=>{var a;const r=((a=n.getAttribute("href"))==null?void 0:a.replace("#",""))||"";n.classList.toggle("active",r===e)}))}function se(){const e=k(),t=document.getElementById("bal-display");t&&(t.textContent=w(e.balance));const o=document.getElementById("hdr-avatar");o&&e.user&&(o.innerHTML=e.user.avatar?`<img src="${e.user.avatar}" alt="">`:e.user.name.charAt(0).toUpperCase(),o.title=e.user.name)}window.__updateHeader=se;function Te(){let e=0;const t=document.createElement("div");t.className="modal-overlay",t.innerHTML=`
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
  `,document.body.appendChild(t);const o=t.querySelector("#tu-custom"),n=t.querySelector("#tu-conv"),r=t.querySelector("#tu-submit"),a=t.querySelectorAll(".topup-preset");function c(){const s=e*100;n.innerHTML=`$${e} USD = <strong>${s.toLocaleString()}</strong> tokens`,r.disabled=e<=0||e>500}a.forEach(s=>{s.addEventListener("click",()=>{e=parseInt(s.dataset.usd),o.value=e,a.forEach(l=>l.classList.remove("active")),s.classList.add("active"),c()})}),o.addEventListener("input",()=>{let s=parseInt(o.value)||0;s=Math.min(500,Math.max(0,s)),e=s,a.forEach(l=>l.classList.toggle("active",parseInt(l.dataset.usd)===s)),c()}),r.addEventListener("click",()=>{e<=0||e>500||(Ke(e*100),t.remove(),se(),ie())}),t.querySelector("#tu-close").addEventListener("click",()=>t.remove()),t.addEventListener("click",s=>{s.target===t&&t.remove()})}window.__showTopUp=Te;function lt(){const e=document.createElement("div");e.className="modal-overlay",e.innerHTML=`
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
  `,document.body.appendChild(e);const t=e.querySelector("#ln-name"),o=e.querySelector("#ln-submit"),n=()=>{const r=t.value.trim();r&&(Le(r),e.remove(),Ge())};t.addEventListener("input",()=>{o.disabled=!t.value.trim()}),t.addEventListener("keydown",r=>{r.key==="Enter"&&t.value.trim()&&n()}),o.addEventListener("click",n)}function dt(){setInterval(()=>{I+=Math.floor(Math.random()*5)-2,I=Math.max(900,Math.min(2200,I)),oe+=Math.floor(Math.random()*12)+2;const e=document.getElementById("s-online"),t=document.getElementById("s-upgrades");e&&(e.textContent=I.toLocaleString()),t&&(t.textContent=oe.toLocaleString())},3e3)}async function Ge(){var t,o;const e=document.getElementById("app");e.innerHTML=ct(),await He(),ze(document.getElementById("feed-list")),ie(),dt(),(t=document.getElementById("topup-btn"))==null||t.addEventListener("click",Te),(o=document.getElementById("hdr-avatar"))==null||o.addEventListener("click",()=>{location.hash="profile"}),window.addEventListener("hashchange",ie),Ce(se)}function yt(){me(),k().user?Ge():lt()}yt();
