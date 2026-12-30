// Clicks, taps and keys the left and right arrows of the settings rows on the real page: node tools/arrows.mjs
import { open } from './shot.mjs';
const g = await open({ query: 'q=low', w: 960, h: 540 }), e = s => g.eval(s), nap = m => new Promise(r => setTimeout(r, m)); let bad = 0;
const at = (id, f) => e(`(()=>{const b=[...CL.ui.prev,...CL.ui.btn].find(b=>b.id==='${id}'),c=CL.ui.c.getBoundingClientRect(),k=c.height/720;return[c.left+(b.x+b.w*${f})*k,c.top+(b.y+b.h/2)*k]})()`);
const mouse = async (id, f) => { const [x, y] = await at(id, f), m = (type, o = {}) => g.send('Input.dispatchMouseEvent', { type, x, y, ...o }); await m('mouseMoved'); await nap(120); await m('mousePressed', { button: 'left', clickCount: 1 }); await nap(120); await m('mouseReleased', { button: 'left', clickCount: 1 }); await nap(350); };
const touch = async (id, f) => { const [x, y] = await at(id, f); await g.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, id: 1 }] }); await nap(120); await g.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await nap(350); };
const key = async (id, f) => { await e(`CL.ui.focus='${id}'`); const [c, v] = f < .6 ? ['ArrowLeft', 37] : ['ArrowRight', 39]; for (const type of ['rawKeyDown', 'keyUp']) { await g.send('Input.dispatchKeyEvent', { type, code: c, key: c, windowsVirtualKeyCode: v }); await nap(150); } await nap(250); };
await nap(600); await e('CL.go("options",{from:"title"})'); await nap(600);
// places along the row: left arrow, just left of the number, just right of it, right arrow
for (const [id, k] of [['volm', 'm'], ['vols', 's']]) for (const [how, fn] of [['mouse', mouse], ['touch', touch], ['keys', key]]) for (const f of how === 'keys' ? [.45, .95] : [.45, .62, .78, .95]) {
  await e(`CL.A.setVol('${k}',5)`); await fn(id, f); const v = await e(`CL.A.vol.${k}`), want = f < .7 ? 4 : 6, ok = v === want; if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', id, how, 'at', f, '5 to', v);
}
await e("CL.A.setVol('m',0)"); await mouse('volm', .45); const lo = await e('CL.A.vol.m'); await e("CL.A.setVol('m',10)"); await mouse('volm', .95); const hi = await e('CL.A.vol.m'); console.log('stays at the ends:', lo, hi); if (lo !== 0 || hi !== 10) bad++;
console.log(await e("(()=>{const L=[];for(const v of [2,5,8]){CL.A.vol.m=v;CL.A.vol.s=v;L.push([v,+CL.A.level('m').toFixed(2),+CL.A.level('s').toFixed(2)].join(' '))}return 'loudness: '+L.join(', ')})()"), 'failures', bad); g.close(); setTimeout(() => process.exit(bad ? 1 : 0), 300);
