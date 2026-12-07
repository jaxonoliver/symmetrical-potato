// Loads every data file the way the browser does, then checks ids and references.
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const files = ['meta','pp-meta','guides-1','guides-2','guides-3','guides-4','guides-5','avail','tricks','cheats','wiki'];
const ctx = { }; ctx.window = ctx; vm.createContext(ctx);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root,'js/data',f+'.js'),'utf8'), ctx, {filename:f});
const LF = ctx.LF; const errs = [], warn = [];
const ids = (arr, name) => { const s = new Set(); for (const o of arr) { if (!o.id) errs.push(name+': missing id'); else if (s.has(o.id)) errs.push(name+': duplicate id '+o.id); s.add(o.id);} return s; };
const G = ids(LF.guides,'guides'), T = ids(LF.tricks,'tricks'), P = ids(LF.places,'places'), C = ids(LF.characters,'characters'), R = ids(LF.regions,'regions');
ids(LF.cheats,'cheats'); ids(LF.vehicles,'vehicles'); ids(LF.activities,'activities'); ids(LF.collectibles,'collectibles'); ids(LF.theories,'theories'); ids(LF.moments,'moments');
const V = new Set(LF.videos.map(v=>v.id));
for (const g of LF.guides) {
  for (const k of ['n','rg','go','start','steps','fin','st','blurb']) if (g[k]==null) errs.push(g.id+': missing '+k);
  if (!R.has(g.rg)) errs.push(g.id+': bad region '+g.rg);
  if (g.ct && !C.has(g.ct)) errs.push(g.id+': bad character '+g.ct);
  (g.pl||[]).forEach(p=>{ if(!P.has(p)) errs.push(g.id+': bad place '+p); });
  (g.tr||[]).forEach(t=>{ if(!T.has(t)) errs.push(g.id+': bad trick '+t); });
  if (!['complete','partial','stub'].includes(g.st)) errs.push(g.id+': bad st '+g.st);
  if (g.st!=='complete' && !(g.miss&&g.miss.length)) warn.push(g.id+': '+g.st+' with no "miss" list');
  const sid = new Set(); (g.steps||[]).forEach((s,i)=>{ const id=s.id||('s'+(i+1)); if(sid.has(id)) errs.push(g.id+': duplicate step id '+id); sid.add(id); });
}
for (const t of LF.tricks) {
  for (const k of ['n','type','what','label','src','fx','xbox']) if (t[k]==null) errs.push(t.id+': missing '+k);
  (t.attach||[]).forEach(a=>{ if(!G.has(a) && !P.has(a)) errs.push(t.id+': bad attach '+a); });
  if (!t.src.length) errs.push(t.id+': no source');
}
const link = (arr, k, set, name) => arr.forEach(o=>[].concat(o[k]||[]).forEach(x=>{ if(!set.has(x)) errs.push(name+' '+o.id+': bad '+k+' '+x); }));
link(LF.activities,'g',G,'activity'); link(LF.activities,'tr',T,'activity');
LF.vehicles.forEach(v=>{ if(v.g&&!G.has(v.g)) errs.push('vehicle '+v.id+': bad guide '+v.g); (v.tr||[]).forEach(t=>{if(!T.has(t)) errs.push('vehicle '+v.id+': bad trick '+t);}); });
LF.collectibles.forEach(c=>{ if(c.g&&!G.has(c.g)) errs.push('collectible '+c.id+': bad guide '+c.g); });
LF.moments.forEach(m=>{ if(!V.has(m.video)) errs.push('moment '+m.id+': bad video '+m.video); });
Object.keys(LF.avail||{}).forEach(k=>{ if(!G.has(k)) errs.push('avail '+k+' not a guide'); });
Object.entries(LF.aliases||{}).forEach(([a,b])=>{ if(!G.has(b)&&!T.has(b)) errs.push('alias '+a+' -> '+b+' missing'); });
// Trick ids referenced by guides must all exist (checked above). Report counts.
console.log(`guides ${LF.guides.length}, tricks ${LF.tricks.length}, cheats ${LF.cheats.length}, places ${LF.places.length}, characters ${LF.characters.length}`);
const by = {}; LF.guides.forEach(g=>by[g.st]=(by[g.st]||0)+1); console.log('status', by);
warn.forEach(w=>console.log('WARN',w)); errs.forEach(e=>console.log('ERR ',e));
process.exit(errs.length?1:0);
