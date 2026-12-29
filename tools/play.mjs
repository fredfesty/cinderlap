// Plays the real page (no test mode) with real key and touch events: node tools/play.mjs outDir keys|touch
import { open } from './shot.mjs';
const [out = '/tmp', mode = 'keys'] = process.argv.slice(2), touch = mode === 'touch', W = touch ? 844 : 960, H = touch ? 390 : 540;
const g = await open({ query: 'q=low', w: W, h: H }), e = s => g.eval(s), nap = ms => new Promise(r => setTimeout(r, ms)); let bad = 0;
const ok = (n, c, x = '') => { console.log(c ? 'ok  ' : 'FAIL', n, x); if (!c) bad++; };
const KEY = { Enter: ['Enter', 13], Up: ['ArrowUp', 38], Down: ['ArrowDown', 40], Left: ['ArrowLeft', 37], Right: ['ArrowRight', 39], Space: ['Space', 32], X: ['KeyX', 88], C: ['KeyC', 67], P: ['KeyP', 80], E: ['KeyE', 69], Esc: ['Escape', 27] };
const key = (k, down) => g.send('Input.dispatchKeyEvent', { type: down ? 'rawKeyDown' : 'keyUp', code: KEY[k][0], key: k === 'Space' ? ' ' : KEY[k][0].replace('Key', '').toLowerCase().replace('arrow', 'Arrow'), windowsVirtualKeyCode: KEY[k][1] });
const tap = async k => { await key(k, true); await nap(160); await key(k, false); await nap(300); };
const st = () => e('CL.G.state'), until = async (f, ms = 15000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await e(f)) return true; await nap(60); } return false; };
// taps a button by its id, as a finger or as the mouse
const hit = async id => { const p = await e(`(()=>{const r=[...CL.ui.prev,...CL.ui.btn].find(b=>b.id===${JSON.stringify(id)});if(!r)return null;const c=CL.ui.c.getBoundingClientRect(),k=c.height/720;return[c.left+(r.x+r.w/2)*k,c.top+(r.y+r.h/2)*k]})()`); if (!p) return false; if (touch) { await g.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: p[0], y: p[1], id: 1 }] }); await nap(200); await g.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); } else { await g.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: p[0], y: p[1] }); await g.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: p[0], y: p[1], button: 'left', clickCount: 1 }); await nap(200); await g.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: p[0], y: p[1], button: 'left', clickCount: 1 }); } await nap(400); return true; };
export { g, e, nap, ok, key, tap, st, until, hit };
if (touch) await g.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
await nap(800); ok('title is up', await st() === 'title', await st());
if (!touch) {
  await tap('Enter'); ok('Enter opens the career form', await st() === 'setup', await st());
  for (let i = 0; i < 6 && await st() === 'setup'; i++) { await tap('Down'); if (await e('CL.ui.focus') === 'go') await tap('Enter'); } ok('form signed by keyboard', await st() === 'ask', await st());
  for (let i = 0; i < 30 && await st() === 'ask'; i++) await tap('Enter'); ok('interview answered', await st() === 'hub', await st());
  const b0 = await e('CL.car.brass'); await tap('Enter'); ok('bought a part with Enter', await e('CL.car.brass') < b0, b0 + ' to ' + await e('CL.car.brass'));
  for (let i = 0; i < 4; i++) await tap('E'); ok('E walks the tabs', await e('CL.G.tab') === 4, String(await e('CL.G.tab')));
} else {
  ok('tap new career', await hit('new') && await st() === 'setup', await st()); ok('tap sign', await hit('go') && await st() === 'ask', await st());
  await nap(4000); for (let i = 0; i < 12 && await st() === 'ask'; i++) { await hit('a1') || await hit('next'); await nap(500); } ok('interview by touch', await st() === 'hub', await st()); ok('tap next race tab', await hit('t4'));
}
await hit('race') || await tap('Enter'); ok('to the grid', await until('CL.G.state==="grid"||CL.G.state==="race"'), await st()); await nap(900); if (touch) { await g.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: W / 2, y: H / 2, id: 1 }] }); await nap(200); await g.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); } else await tap('Enter');
ok('race begins', await until('CL.G.state==="race"'), await st()); await g.shot(`${out}/p_${mode}_race.jpg`);
if (!touch) {
  ok('green light', await until('CL.race.t>0')); await key('Up', true); let held = null; const t0 = Date.now(), d0 = await e('CL.race.me.dist'); await key('Space', true);
  while (Date.now() - t0 < 22000) { const want = await e(`(()=>{const r=CL.race,c=r.me,T=r.T,i=(c.i+10)%T.N;const p=[T.x[i],T.y[i]];const a=Math.atan2(p[1]-c.y,p[0]-c.x);let d=a-c.h;d=Math.atan2(Math.sin(d),Math.cos(d));return d>.09?1:d<-.09?-1:0})()`); const k = want > 0 ? 'Left' : want < 0 ? 'Right' : null; if (k !== held) { if (held) await key(held, false); if (k) await key(k, true); held = k; } await nap(30); }
  if (held) await key(held, false); await key('Space', false); const d1 = await e('CL.race.me.dist'); ok('drove with the arrow keys', d1 - d0 > 60, `${(d1 - d0).toFixed(0)} of ${await e('CL.race.T.N')} steps round, game time ${await e('CL.race.t.toFixed(1)')} s`); await g.shot(`${out}/p_${mode}_drive.jpg`); await key('Up', false);
  await tap('P'); ok('P pauses', await st() === 'pause', await st()); await tap('Enter'); ok('Enter carries on', await st() === 'race', await st());
} else { const tp = (type, ...q) => g.send('Input.dispatchTouchEvent', { type, touchPoints: q.map(([x, y, id]) => ({ x, y, id })) }); await until('CL.race.t>0', 40000); const d0 = await e('CL.race.me.dist'), n0 = await e('CL.race.me.front?.n'); await nap(5000); ok('drives itself forward', await e('CL.race.me.dist') - d0 > 5, String(await e('CL.race.me.dist') - d0)); await tp('touchStart', [150, 250, 1]); await tp('touchMove', [80, 250, 1]); await nap(700); const x = await e('CL.race.me.steer'); await tp('touchMove', [230, 250, 1]); await nap(700); ok('thumb steers both ways', x * await e('CL.race.me.steer') < 0, x.toFixed(2)); const k = H / 720; await tp('touchStart', [230, 250, 1], [W - 78 * k, 620 * k, 2]); await nap(800); await tp('touchEnd'); ok('front weapon button fires', await e('CL.race.me.front?.n') < n0, n0 + ' to ' + await e('CL.race.me.front?.n')); await g.shot(`${out}/p_${mode}_drive.jpg`); }
ok('sound engine runs', await e('CL.A.ctx?.state==="running"||CL.A.c?.state==="running"||CL.A.ac?.state==="running"')); console.log('slowest wait to load', g.load, 'ms');
await e('location.reload()').catch(() => { }); await nap(1500); await until('window.__ready'); await nap(1200); await g.shot(`${out}/p_${mode}_again.jpg`); ok('career is offered again after a reload', await hit('cont') && await st() !== 'title', await st());
const L = [...new Set(g.logs.filter(l => !/ReadPixels|AudioContext was not/.test(l)))]; if (L.length) console.log(L.slice(0, 6).join('\n').slice(0, 1500)); console.log('failures', bad); g.close(); setTimeout(() => process.exit(bad ? 1 : 0), 500);
