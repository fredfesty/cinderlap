// The season: money, parts, cargo, reputation. Pure data in, pure data out, so tests can play a whole career without a screen.
import { TRACKS } from './tracks.js'; import { WEAPONS } from './race.js'; import { QUESTIONS } from './interviews.js';
export { QUESTIONS };
import { max, min, floor, clamp, makeRng } from '../core/math.js';
export const CARS = {
  tadpole: { name: 'TADPOLE', price: 700, top: 28.8, acc: 15.4, grip: 53, brake: 40, hp: 95, mass: .85, off: .35, boot: 4, desc: 'Small, round and hard to discourage. Everybody starts here.' },
  bricky: { name: 'BRICKY', price: 1500, top: 30, acc: 15.8, grip: 53, brake: 40, hp: 140, mass: 1.25, off: .6, boot: 8, desc: 'A pickup with no opinions about roads. Snow and dirt barely slow it.' },
  kestrel: { name: 'KESTREL', price: 3000, top: 32.8, acc: 18, grip: 61, brake: 46, hp: 100, mass: .95, off: .15, boot: 4, desc: 'Low, light and sharp. Corners like a rumour.' },
  dray: { name: 'DRAY', price: 4400, top: 33, acc: 17, grip: 56, brake: 42, hp: 185, mass: 1.55, off: .4, boot: 12, desc: 'Armour on wheels with the biggest boot on the islands.' },
  halcyon: { name: 'HALCYON', price: 7800, top: 35.6, acc: 20, grip: 67, brake: 50, hp: 120, mass: 1.05, off: .2, boot: 5, desc: 'Built for one thing, by people who could not be talked out of it.' },
};
export const PARTS = {
  furnace: { name: 'FURNACE', desc: 'Engine. Higher top speed and harder pull.', cost: [260, 520, 950], short: 'top speed' },
  cleats: { name: 'CLEATS', desc: 'Tyres. More grip, less trouble on ice and dirt.', cost: [200, 420, 780], short: 'grip' },
  anchors: { name: 'ANCHORS', desc: 'Brakes. Leave the corner until later.', cost: [120, 260, 480], short: 'braking' },
  plate: { name: 'BOILERPLATE', desc: 'Armour. Takes more hits, weighs a little.', cost: [180, 380, 700], short: 'armour' },
  snout: { name: 'SNOUT', desc: 'A ram. Hits hurt them more and you less.', cost: [140, 300, 560], short: 'ramming' },
  fin: { name: 'FIN', desc: 'A wing. A bit of grip and a bit of speed.', cost: [160, 340, 620], short: 'grip and speed' },
};
export const CARGO = [
  { id: 'fish', name: 'SALT FISH', kg: 1, base: 60, var: .22, make: 'harbour', want: 'canyon', note: 'Keeps for ever. So does the smell.' },
  { id: 'ice', name: 'BLOCK ICE', kg: 2, base: 105, var: .25, make: 'snow', want: 'caldera', note: 'Worth a fortune near the lava.' },
  { id: 'pepper', name: 'FIRE PEPPER', kg: 1, base: 150, var: .30, make: 'canyon', want: 'snow', note: 'Warms the whole island at once.' },
  { id: 'glass', name: 'OBSIDIAN', kg: 2, base: 240, var: .24, make: 'caldera', want: 'harbour', note: 'Black glass. Sharp, heavy and in fashion.' },
  { id: 'radio', name: 'RADIO VALVES', kg: 1, base: 310, var: .30, make: 'city', want: 'harbour', note: 'Pim buys them by the bucket.' },
  { id: 'fizz', name: 'UNSTAMPED FIREWORKS', kg: 1, base: 340, var: .40, make: 'canyon', want: 'city', illegal: 1, note: 'Lovely margins. The Inspector disagrees.' },
];
export const THEMES = { harbour: 'SALLOW BAY', canyon: 'RUSTBACK', snow: 'WINTERHORN', city: 'PORT LUMEN', caldera: 'THE CALDERA' };
export const RIVALS = [
  { name: 'ODILE MARROW', car: 'kestrel', paint: [.62, .045, .03], paint2: [.80, .76, .66], front: 'disc', rear: 'urchin', aggr: .55, skill: .95, line: 'Never waves back.' },
  { name: 'CORVINA SLATE', car: 'halcyon', paint: [.045, .05, .065], paint2: [.60, .42, .12], front: 'wasp', rear: 'flare', aggr: .70, skill: .92, line: 'Reigning champion. Reads the obituaries for tips.' },
  { name: 'DEX OKONJO-VANE', car: 'kestrel', paint: [.03, .20, .58], paint2: [.80, .78, .70], front: 'rivet', rear: 'flare', aggr: .45, skill: .86, line: 'Smiles for photographs that nobody is taking.' },
  { name: 'THE POSTMISTRESS', car: 'bricky', paint: [.70, .40, .03], paint2: [.10, .10, .12], front: 'disc', rear: 'tar', aggr: .35, skill: .80, line: 'Hesper Quill. Delivers during the race.' },
  { name: 'SISTER PUMICE', car: 'tadpole', paint: [.52, .52, .50], paint2: [.10, .22, .24], front: 'thump', rear: 'urchin', aggr: .80, skill: .74, line: 'Forgives everyone, one at a time, with explosives.' },
  { name: 'BISCUIT TOLLIVER', car: 'tadpole', paint: [.03, .32, .14], paint2: [.82, .70, .30], front: 'rivet', rear: 'tar', aggr: .30, skill: .68, line: 'Has never finished a race or a sandwich.' },
  { name: 'GRUBB & SON', car: 'dray', paint: [.30, .05, .34], paint2: [.70, .66, .56], front: 'thump', rear: 'tar', aggr: .90, skill: .60, line: 'One steers. The other one holds the grudge.' },
];
export const LEAGUES = [
  { name: 'SOOT LEAGUE', races: [0, 1, 2, 3, 4], prize: 520, tier: 0 }, { name: 'COPPER LEAGUE', races: [5, 6, 7, 8, 9], prize: 1000, tier: 1 }, { name: 'CINDER LEAGUE', races: [10, 11, 12, 13, 14], prize: 1700, tier: 2 },
];
export const DIFF = [
  { name: 'EASY', mercy: .02, pace: .725, aggr: .55, skill: -.20, hurt: .5, heal: 1, prize: 1.25, rubber: 1.5, assist: 1.3, desc: 'Slower rivals, tougher car. Enjoy the view.' },
  { name: 'MEDIUM', mercy: .02, pace: .785, aggr: .8, skill: -.08, hurt: .75, heal: .8, prize: 1.1, rubber: 1.25, assist: .6, desc: 'A fair fight. Upgrades matter.' },
  { name: 'HARD', mercy: 0, pace: .932, aggr: 1.15, skill: .06, hurt: 1, heal: .55, prize: .95, rubber: .75, assist: .15, desc: 'They have read the rulebook, and burned it.' },
];
export const POINTS = [10, 8, 6, 5, 4, 3, 2, 1], SHARE = [1, .72, .54, .40, .32, .26, .20, .16];
export const PAINTS = [[[.80, .20, .02], [.82, .78, .68]], [[.02, .34, .36], [.86, .66, .20]], [[.80, .56, .03], [.06, .06, .08]], [[.66, .66, .62], [.60, .05, .03]], [[.42, .02, .20], [.80, .74, .62]], [[.10, .36, .05], [.82, .80, .70]], [[.03, .05, .10], [.05, .55, .60]], [[.72, .22, .30], [.10, .10, .16]]];
export function newCareer({ name = 'YOU', diff = 1, paint = 0, seed = (Date.now() % 1e6) + 1 } = {}) {
  const c = { v: 1, name, diff, paint, seed, league: 0, race: 0, tries: 0, brass: [500, 380, 300][diff], car: 'tadpole', parts: { furnace: 0, cleats: 0, anchors: 0, plate: 0, snout: 0, fin: 0 }, wear: 0, front: { k: 'rivet', n: 24 }, rear: null, nitro: 1, cargo: {}, paid: {}, heat: 0, fame: 10, grudge: RIVALS.map(() => 0), pts: RIVALS.map(() => 0).concat(0), promise: [], asked: [], tip: null, last: null, log: [], wins: 0, races: 0, kills: 0, champion: 0 }; restock(c); return c;
}
const theme = (c, r = c.race, l = c.league) => { const L = LEAGUES[l]; return L ? (TRACKS[L.races[r] ?? (LEAGUES[l + 1] ? LEAGUES[l + 1].races[0] : 14)] || TRACKS[0]).theme : 'caldera'; };
export const trackOf = c => LEAGUES[c.league].races[c.race];
// prices at the island of the coming race; the next stop is known, so buying ahead is a real plan
export function priceAt(c, g, th, salt = 0) { const r = makeRng(c.seed * 13 + c.races * 101 + CARGO.indexOf(g) * 17 + salt * 7919 + 3); r(); r(); const k = (th === g.make ? .62 : th === g.want ? 1.55 : 1) * (1 + (r() * 2 - 1) * g.var) * (c.tip && c.tip.id === g.id && c.tip.race === c.races + salt ? 1.35 : 1); return Math.round(g.base * k / 5) * 5; }
export function restock(c) { const r = makeRng(c.seed * 31 + c.races * 57 + 11); r(); c.sale = {}; for (const p in PARTS) c.sale[p] = Math.round((.78 + r() * .46) * 100) / 100; for (const w in WEAPONS) c.sale[w] = Math.round((.80 + r() * .42) * 100) / 100; c.here = theme(c); c.next = c.race < 4 ? theme(c, c.race + 1) : null; c.price = {}; c.guess = {}; for (const g of CARGO) { c.price[g.id] = priceAt(c, g, c.here); c.guess[g.id] = c.next ? (c.next === g.want ? 1 : c.next === g.make ? -1 : 0) : 0; } }
export const partCost = (c, p) => { const l = c.parts[p]; return l >= 3 ? 0 : Math.round(PARTS[p].cost[l] * c.sale[p] / 5) * 5; };
export const partSell = (c, p) => { const l = c.parts[p]; return l < 1 ? 0 : Math.round(PARTS[p].cost[l - 1] * c.sale[p] * .7 / 5) * 5; };
export const weaponCost = (c, k) => { const w = WEAPONS[k], cur = c[w.slot], have = cur && cur.k === k ? cur.n : 0, miss = max(0, w.clip - have) / w.clip; return Math.round(w.cost * c.sale[k] * miss / 5) * 5; };
export const nitroCost = c => 60 + c.league * 15; export const repairCost = c => Math.round(c.wear * CARS[c.car].hp * .9 * (1 + c.league * .25) / 5) * 5;
export const carCost = (c, id) => max(0, CARS[id].price - Math.round(CARS[c.car].price * .75)); export const bootUsed = c => CARGO.reduce((a, g) => a + (c.cargo[g.id] || 0) * g.kg, 0); export const boot = c => CARS[c.car].boot;
export function buy(c, what, k) { // returns an error text or ''
  const pay = n => { if (c.brass < n) return 'NOT ENOUGH BRASS'; c.brass -= n; return ''; }; let e;
  if (what === 'part') { if (c.parts[k] >= 3) return 'ALREADY THE BEST'; e = pay(partCost(c, k)); if (!e) c.parts[k]++; return e; }
  if (what === 'unpart') { if (!c.parts[k]) return 'NOTHING TO SELL'; c.brass += partSell(c, k); c.parts[k]--; return ''; }
  if (what === 'weapon') { const w = WEAPONS[k], n = weaponCost(c, k); if (!n) return 'FULLY LOADED'; e = pay(n); if (!e) c[w.slot] = { k, n: w.clip }; return e; }
  if (what === 'nitro') { if (c.nitro >= 6) return 'NO ROOM FOR MORE'; e = pay(nitroCost(c)); if (!e) c.nitro++; return e; }
  if (what === 'repair') { if (c.wear <= .001) return 'NOTHING TO FIX'; const n = repairCost(c); if (c.brass < n) { if (c.brass < 5) return 'NOT ENOUGH BRASS'; c.wear *= 1 - c.brass / n; c.brass = 0; return ''; } c.brass -= n; c.wear = 0; return ''; }
  if (what === 'car') { if (k === c.car) return 'YOU ALREADY OWN IT'; if (bootUsed(c) > CARS[k].boot) return 'SELL SOME CARGO FIRST'; e = pay(carCost(c, k)); if (!e) { if (CARS[k].price < CARS[c.car].price) c.brass += Math.round(CARS[c.car].price * .75) - CARS[k].price; c.car = k; c.wear = 0; } return e; }
  if (what === 'cargo') { const g = CARGO.find(q => q.id === k); if (bootUsed(c) + g.kg > boot(c)) return 'THE BOOT IS FULL'; e = pay(c.price[k]); if (!e) { const n = c.cargo[k] || 0; c.paid[k] = ((c.paid[k] || 0) * n + c.price[k]) / (n + 1); c.cargo[k] = n + 1; } return e; }
  if (what === 'uncargo') { if (!c.cargo[k]) return 'NONE TO SELL'; c.cargo[k]--; c.brass += c.price[k]; if (!c.cargo[k]) c.paid[k] = 0; return ''; } return '?';
}
export function statsFor(car, parts, load = 0) { const s = CARS[car], p = parts, l = load / 12; return { top: s.top + p.furnace * 1.15 + p.fin * .45 - l * 1.1, acc: s.acc + p.furnace * 1.3 - l * 2.6, grip: s.grip + p.cleats * 4 + p.fin * 2.4 - l * 3, brake: s.brake + p.anchors * 6 - l * 3, hp: s.hp + p.plate * 28, mass: s.mass + p.plate * .07 + l * .3, ram: [0, .28, .52, .8][p.snout], off: min(.95, s.off + p.cleats * .13), gun: 1 }; }
// the grid for one race
const JIT = [1.0, .985, .97, .955, .94, .925, .91];
export function gridFor(c, o = {}) {
  const D = DIFF[c.diff], tier = o.tier ?? c.league, rc = o.race ?? c.race, r = makeRng(c.seed * 7 + (c.races || 0) * 31 + 5); r();
  const top = [29.3, 32.8, 36.6][tier] + rc * [.30, .42, .44][tier], pw = tier * 1.15 + rc * .14; const list = RIVALS.map((v, i) => { const rank = i / 6, s = CARS[v.car]; const st = { top: top * JIT[i] ** .55, acc: 15.2 + pw * 1.8 - rank * .9, grip: 54 + pw * 4.6 - rank * 2, brake: 41 + pw * 4, hp: s.hp * .55 + 55 + pw * 14, mass: s.mass, ram: (v.aggr > .75 ? .3 : .1) + pw * .1, off: .25 + pw * .10, gun: .8 + tier * .1 }; const n = 1 + tier; return { id: i, name: v.name, model: v.car, paint: v.paint, paint2: v.paint2, stats: st, front: tier === 0 && rc < 1 ? { k: 'rivet', n: 8 } : { k: v.front, n: Math.ceil(WEAPONS[v.front].clip * (.35 + n * .15)) }, rear: tier === 0 && rc < 1 ? null : { k: v.rear, n: Math.ceil(WEAPONS[v.rear].clip * (.25 + n * .15)) }, nitro: tier + (rc > 2 ? 1 : 0), gear: { ram: min(3, floor(st.ram * 4)), wing: min(3, tier + (i % 2)), plate: min(3, tier) }, ai: { skill: clamp(v.skill + D.skill + tier * .05, .25, 1), aggr: clamp(v.aggr * D.aggr * (.6 + tier * .2), .05, 1), pace: D.pace - D.mercy * min(4, c.tries || 0), give: .035 + rank * .15, grudge: c.grudge ? min(1, c.grudge[i]) : 0, seed: floor(r() * 999) } }; });
  const w = c.wear || 0, st = statsFor(c.car, c.parts, bootUsed(c)); const me = { id: 7, me: true, name: c.name, model: c.car, paint: PAINTS[c.paint][0], paint2: PAINTS[c.paint][1], stats: st, front: c.front, rear: c.rear, nitro: c.nitro, wear: w, gear: { ram: c.parts.snout, wing: c.parts.fin, plate: c.parts.plate } };
  // grid order: last race's finish reversed a little, player in the middle at first
  const order = list.slice(); const slot = c.last ? clamp(c.last.place, 3, 8) - 1 : 5; order.splice(slot, 0, me); return order;
}
export const raceOpts = c => { const D = DIFF[c.diff]; return { hurt: D.hurt, playerHeal: D.heal, rubber: D.rubber, assist: D.assist, seed: c.seed + (c.races || 0) * 7 }; };
// ------------------------------------------------------------------ after the flag
export function settle(c, race) { // race: finished Race; returns the result sheet and updates the career
  const L = LEAGUES[c.league], D = DIFF[c.diff], me = race.me, rows = [], out = { rows, order: race.order.map(q => ({ name: q.name, me: q.me, id: q.spec.id, t: q.fin && q.finT ? q.finT : 0, best: q.best, kills: q.kills })), place: me.place, prev: c.brass, notes: [] };
  const add = (t, n) => { if (!n) return; rows.push([t, Math.round(n)]); c.brass = max(0, c.brass + Math.round(n)); }; const pr = L.prize * (1 + c.race * .10) * D.prize; add('PRIZE FOR ' + ORD[me.place - 1], pr * SHARE[me.place - 1]); add('BRASS PICKED UP', me.cash); add(me.kills === 1 ? 'ONE RIVAL WRECKED' : me.kills + ' RIVALS WRECKED', me.kills * (45 + c.league * 25)); const bl = race.cars.reduce((a, q) => q.best && (!a || q.best < a.best) ? q : a, null); if (bl === me) add('FASTEST LAP', 60 + c.league * 40); add('SPONSORS', c.fame * (1.2 + c.league * .8));
  c.wear = clamp(1 - me.hp / me.st.hp, 0, 1); c.wear = me.wrecks ? max(c.wear, .35) : c.wear; c.nitro = me.nitro; c.front = me.front && me.front.n > 0 ? { ...me.front } : null; c.rear = me.rear && me.rear.n > 0 ? { ...me.rear } : null; c.fame = clamp(c.fame + [9, 6, 4, 1, 0, -1, -2, -3][me.place - 1] + me.kills, 0, 100); c.heat = clamp(c.heat - 6 + me.kills * 4 + (c.cargo.fizz || 0) * 3, 0, 100); c.kills += me.kills;
  // cargo spills when you are wrecked
  if (me.wrecks) { let lost = 0; for (let q = 0; q < me.wrecks; q++) { const h = CARGO.filter(g => c.cargo[g.id] > 0); if (!h.length) break; h.sort((a, b) => b.base - a.base); c.cargo[h[h.length - 1].id]--; lost++; } if (lost) out.notes.push(lost + (lost === 1 ? ' crate' : ' crates') + ' of cargo went over the side when you were wrecked.'); }
  if (c.heat >= 55) { const r = makeRng(c.seed + c.races * 3 + 9); r(); if (r() < c.heat / 110) { if (c.cargo.fizz) { out.notes.push('Inspector Thrupp searched your boot and kept the fireworks.'); c.cargo.fizz = 0; add('SMUGGLING FINE', -120 - c.league * 60); } else add('FINE FROM THE BUREAU', -60 - c.league * 50); c.heat -= 30; } }
  for (const p of c.promise) { let ok = null, txt = ''; if (p.k === 'place') { ok = me.place <= p.n; txt = p.n === 1 ? 'promised a win' : 'promised ' + ORD[p.n - 1].toLowerCase() + ' or better'; } else if (p.k === 'clean') { ok = !me.wrecks; txt = 'promised not to be wrecked'; } else if (p.k === 'wreck') { ok = me.kills >= p.n; txt = 'promised to wreck ' + (p.n === 1 ? 'a rival' : p.n + ' rivals'); } else if (p.k === 'loan') { add('VESPER COLLECTS HER LOAN', p.b); continue; } if (ok) { add('PROMISE KEPT', p.b); c.fame = clamp(c.fame + (p.f || 0), 0, 100); if (p.h) c.heat = clamp(c.heat + p.h, 0, 100); out.notes.push('You ' + txt + ', and you kept your word.'); } else { c.fame = clamp(c.fame - 6, 0, 100); out.notes.push('You ' + txt + '. The listeners noticed that you did not.'); } } c.promise = [];
  for (const q of race.cars) { if (q.me) c.pts[7] += POINTS[q.place - 1]; else c.pts[q.spec.id] += POINTS[q.place - 1]; if (!q.me) c.grudge[q.spec.id] = max(0, c.grudge[q.spec.id] * .5 + (race.grudges && race.grudges[q.spec.id] || 0)); }
  if (c.brass < 60) { add('A WHIP-ROUND BY YOUR CREW', 60 - c.brass); } c.races++; if (me.place === 1) c.wins++; c.last = { place: me.place, wrecks: me.wrecks, kills: me.kills, track: trackOf(c) }; out.now = c.brass; out.pts = c.pts.slice(); return out;
}
export const ORD = ['FIRST', 'SECOND', 'THIRD', 'FOURTH', 'FIFTH', 'SIXTH', 'SEVENTH', 'EIGHTH'];
export const table = c => c.pts.map((p, i) => ({ i, p, me: i === 7, name: i === 7 ? c.name : RIVALS[i].name })).sort((a, b) => b.p - a.p || (a.me ? -1 : b.me ? 1 : a.i - b.i));
// moves on to the next race; returns 'race', 'up' (promoted), 'again' (repeat the league) or 'champion'
export function advance(c) { c.race++; let r = 'race'; if (c.race >= 5) { const pos = table(c).findIndex(t => t.me) + 1; c.finalPos = pos; c.race = 0; c.pts = c.pts.map(() => 0); if (pos <= 3 && c.league < 2) { c.league++; c.tries = 0; r = 'up'; } else if (pos === 1 && c.league === 2) { c.champion++; c.tries = 0; r = 'champion'; } else { c.tries++; r = 'again'; } c.last = null; } c.tip = c.tip && c.tip.race >= c.races ? c.tip : null; restock(c); return r; }
// ------------------------------------------------------------------ interviews
export function pickQuestion(c, when = null) { const l = c.last, tags = c.races === 0 ? ['first'] : ['any']; if (l && c.races) { if (l.place === 1) tags.push('won', 'won'); else if (l.place <= 3) tags.push('podium', 'podium'); else if (l.place >= 5) tags.push('lost', 'lost'); if (l.kills) tags.push('wreck'); if (l.wrecks) tags.push('hurt'); if (c.heat >= 40) tags.push('hot', 'hot'); } const r = makeRng(c.seed * 3 + c.races * 41 + c.asked.length * 7 + 2); r(); r(); let L = QUESTIONS.map((q, i) => i).filter(i => tags.includes(QUESTIONS[i].when) && !c.asked.includes(i)); if (!L.length) { c.asked = c.asked.slice(-6); L = QUESTIONS.map((q, i) => i).filter(i => (tags.includes(QUESTIONS[i].when) || QUESTIONS[i].when === 'any') && !c.asked.includes(i)); } const W = L.map(i => QUESTIONS[i].when === 'any' ? 1 : 2.4), lw = c.lastWho; L.forEach((i, k) => { if (QUESTIONS[i].who === lw) W[k] *= .25; }); let t = r() * W.reduce((a, b) => a + b, 0), k = 0; while (k < L.length - 1 && (t -= W[k]) > 0) k++; void when; return L[k]; }
export function answer(c, qi, ai) { // applies the effects and describes them
  const q = QUESTIONS[qi], e = q.a[ai][2], out = []; c.asked.push(qi); c.lastWho = q.who; if (e.b) { const n = Math.round(e.b * (1 + c.league * .45) / 5) * 5; c.brass = max(0, c.brass + n); out.push([(n > 0 ? '+' : '') + n + ' BRASS', n > 0]); } if (e.f) { c.fame = clamp(c.fame + e.f, 0, 100); out.push([(e.f > 0 ? 'FAME UP' : 'FAME DOWN'), e.f > 0]); } if (e.h) { c.heat = clamp(c.heat + e.h, 0, 100); out.push([e.h > 0 ? 'THE BUREAU IS WATCHING' : 'THE BUREAU RELAXES', e.h < 0]); }
  if (e.g !== undefined) { let i = e.g; if (i === 'top') i = table(c).find(t => !t.me).i; if (i === 'rnd') i = (c.seed + c.races * 5 + qi) % 7; c.grudge[i] = min(1, c.grudge[i] + .8); out.push([RIVALS[i].name + ' WILL REMEMBER THAT', false]); } if (e.p) { const p = { ...e.p }; if (p.b) p.b = Math.round(p.b * (1 + c.league * .45) / 5) * 5; c.promise.push(p); out.push([p.k === 'place' ? 'PROMISE: ' + (p.n === 1 ? 'WIN' : 'FINISH ' + ORD[p.n - 1] + ' OR BETTER') + ' FOR ' + p.b : p.k === 'clean' ? 'PROMISE: NO WRECKS, FOR ' + p.b : p.k === 'wreck' ? 'PROMISE: WRECK ' + (p.n === 1 ? 'A RIVAL' : p.n + ' RIVALS') + ' FOR ' + p.b : 'SHE WANTS ' + -p.b + ' AFTER THE RACE', p.k !== 'loan']); }
  if (e.n) { c.nitro = min(6, c.nitro + e.n); out.push(['+' + e.n + ' NITRO', true]); } if (e.fix) { c.wear = max(0, c.wear - e.fix / 100); out.push(['FREE REPAIRS', true]); } if (e.dmg) { c.wear = min(.9, c.wear + e.dmg / 100); out.push(['THE CAR FEELS ILL', false]); } if (e.ammo) { for (const s of ['front', 'rear']) if (c[s]) c[s].n = max(c[s].n, WEAPONS[c[s].k].clip); if (!c.front) c.front = { k: 'rivet', n: 24 }; if (!c.rear) c.rear = { k: 'tar', n: 4 }; out.push(['WEAPONS TOPPED UP', true]); } if (e.tip) { const th = c.next, gs = CARGO.filter(g => g.make !== th), g = gs[(c.seed + c.races * 3) % gs.length]; if (th) { c.tip = { id: g.id, race: c.races + 1 }; out.push(['TIP: ' + g.name + ' WILL SELL HIGH IN ' + THEMES[th], true]); } else out.push(['TIP: SELL EVERYTHING BEFORE THE SEASON ENDS', true]); } return { say: q.a[ai][1], out };
}
