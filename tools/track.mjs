// Screenshots of a race on one or more tracks: node tools/track.mjs outDir sec n n n ...
import { open } from './shot.mjs';
const [out, sec, ...ns] = process.argv.slice(2), g = await open({ query: 'test=1&q=' + (process.env.QL || 'high'), w: +(process.env.W || 1280), h: +(process.env.H || 720) });
for (const n of ns) { const t = Date.now(); const ms = await g.eval(`CL.start(${n})`); const i = await g.eval(`CL.run(${sec},${process.env.K || 12})`); await g.shot(`${out}/t${n}_${sec}.jpg`); console.log('track', n, 'build', ms | 0, 'ms, at', i, 'total', Date.now() - t); }
console.log([...new Set(g.logs.filter(l => !/ReadPixels/.test(l)))].slice(0, 12).join('\n').slice(0, 3000)); g.close(); setTimeout(() => process.exit(0), 500);
