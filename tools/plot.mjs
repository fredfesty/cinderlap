// Draws every track and lists layout problems. node tools/plot.mjs out.png
import { buildTrack } from '../src/sim/track.js'; import { TRACKS } from '../src/sim/tracks.js'; import { writeFileSync } from 'node:fs'; import { execFileSync } from 'node:child_process';
const J = TRACKS.map(d => { const T = buildTrack(d); let tight = 99; for (let i = 0; i < T.N; i++) tight = Math.min(tight, 1 / Math.max(Math.abs(T.cv[i]), 1e-4) - T.w[i]); console.log(d.id.padEnd(10), 'len', T.N, 'min radius-width', tight.toFixed(1), 'clashes', T.tight.length, T.tight.length ? [...new Set(T.tight.map(t => (t[0] / T.N).toFixed(2) + '/' + (t[1] / T.N).toFixed(2)))].slice(0, 6).join(' ') : '', 'minrun', Math.min(...T.rl, ...T.rr).toFixed(1)); return { n: d.name, x: [...T.x], y: [...T.y], z: [...T.z], nx: [...T.nx], ny: [...T.ny], w: [...T.w], rl: [...T.rl], rr: [...T.rr], o: [...T.line.o], g: [...T.gap], k: [...T.kind], p: T.patches.map(p => [p.type, p.x, p.y]), h: T.haz.map(h => [h.type, h.s]) }; });
writeFileSync('/tmp/plot.json', JSON.stringify(J)); execFileSync('python3', ['-c', `
import json,sys
from PIL import Image,ImageDraw
J=json.load(open('/tmp/plot.json'));c=3;W,H=640,360;S=Image.new('RGB',(W*c,H*((len(J)+c-1)//c)),(20,22,26))
for n,t in enumerate(J):
  d=ImageDraw.Draw(S);X=(n%c)*W+W//2;Y=(n//c)*H+H//2+8;P=lambda i,o:(X+(t['x'][i]+t['nx'][i]*o)*2.6,Y-(t['y'][i]+t['ny'][i]*o)*2.6);N=len(t['x'])
  for i in sorted(range(N),key=lambda i:t['z'][i]):
    j=(i+1)%N;z=t['z'][i];c1=int(70+z*14)
    d.polygon([P(i,t['w'][i]+t['rl'][i]),P(j,t['w'][j]+t['rl'][j]),P(j,-t['w'][j]-t['rr'][j]),P(i,-t['w'][i]-t['rr'][i])],fill=(60,80,60))
    d.polygon([P(i,t['w'][i]),P(j,t['w'][j]),P(j,-t['w'][j]),P(i,-t['w'][i])],fill=(200,40,40) if t['g'][i] else (c1,c1,c1+(30 if t['k'][i]&1 else 0)))
    d.line([P(i,t['o'][i]),P(j,t['o'][j])],fill=(90,200,255))
    if i%(N//20)==0: d.text(P(i,0),'%.2f'%(i/N),fill=(255,255,0))
  d.line([P(0,9),P(0,-9)],fill=(255,255,255),width=3)
  for p in t['p']: d.text((X+p[1]*2.6,Y-p[2]*2.6),p[0],fill=(255,150,255))
  for h in t['h']: d.text(P(h[1],0),h[0],fill=(255,90,60))
  d.text((X-W//2+6,Y-H//2-4),t['n'],fill=(255,255,255))
S.save(sys.argv[1])`, process.argv[2]]);
