// Takes the pictures for the read-me: node tools/docs.mjs a|b
import { open } from './shot.mjs';
const g = await open({ query: 'test=1&q=high' }), e = s => g.eval(s), shot = n => g.shot(new URL(`../docs/${n}.jpg`, import.meta.url).pathname);
const race = async (n, t, name) => { await e(`CL.start(${n})`); await e(`CL.run(${t},6)`); await shot(name); };
if (process.argv[2] === 'a') {
  await e('CL.steps(3)'); await shot('title'); await e('CL.car=CL.K.newCareer({seed:4});Object.assign(CL.car,{brass:3850,heat:35,fame:48,league:1,race:2,car:"kestrel",cargo:{fish:2},paid:{fish:44}});Object.assign(CL.car.parts,{furnace:2,cleats:1,fin:2});CL.hub()'); await e('CL.steps(12)'); await shot('garage'); await e('CL.click("t3")'); await e('CL.steps(8)'); await shot('market');
  await e('CL.ask()'); await e('CL.G.ask.q=[...Array(37).keys()].find(q=>{CL.G.ask.q=q;CL.steps(1);return CL.K.QUESTIONS?CL.K.QUESTIONS[q].who==="vesper":0})??CL.G.ask.q'); await e('CL.steps(1,{},9)'); await e('CL.steps(8)'); await shot('interview');
} else if (process.argv[3]) await race(+process.argv[3], +process.argv[4], process.argv[5]); else { await race(2, 4, 'harbour'); await race(4, 4, 'canyon'); await race(5, 3.5, 'snow'); await race(9, 4, 'city'); await race(13, 4.5, 'caldera'); }
console.log([...new Set(g.logs.filter(l => !/ReadPixels/.test(l)))].slice(0, 5).join('\n').slice(0, 900), 'done'); g.close(); setTimeout(() => process.exit(0), 400);
