// Measures the CPU cost of a race frame, without the picture: node tools/perf.mjs
import { open } from './shot.mjs'; const g = await open({ query: 'test=1&q=low', w: 640, h: 400 });
for (const n of [0, 7, 9, 12, 14]) { await g.eval(`CL.start?.(${n})`); await g.eval('CL.run(6,3)'); console.log('track', n, JSON.stringify(await g.eval(`(()=>{CL.R.mute=true;const L=[];for(let i=0;i<150;i++){const a=performance.now();CL.frame(1/60,{hit:{},mouse:{}, thr:1,brk:0,steer:0});L.push(performance.now()-a)}CL.R.mute=false;L.sort((a,b)=>a-b);return{median:+L[75].toFixed(2),p95:+L[142].toFixed(2),max:+L[149].toFixed(1),state:CL.G.state,stats:CL.R.stats||null}})()`))); }
g.close(); setTimeout(() => process.exit(0), 400);
