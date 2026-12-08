// Diversify section order: for patterns used by >2 products, move UGC / swap F,I,P (never move H/I first section, steps or faq).
const fs=require('fs'),path=require('path'),{spawnSync}=require('child_process');
const root=path.resolve(__dirname,'..','..');
const prog=require('../progress.json').products;
const short={ 'petovaa-pl-hero':'H','petovaa-pl-features':'F','petovaa-pl-image-text':'I','petovaa-pl-steps':'S','petovaa-pl-specs':'P','petovaa-pl-faq-cta':'Q','pl-ugc-videos':'U'};
const EXCLUDE=new Set((process.argv[2]||'').split(',').filter(Boolean)); // handle prefixes to skip
const items=Object.entries(prog).map(([h,p])=>{const f=path.join(__dirname,'..','specs',h+'.json');const sp=JSON.parse(fs.readFileSync(f));const secs=sp.sections.filter(s=>!s.from_default);const tail=sp.sections.filter(s=>s.from_default);return {h,f,sp,secs,tail,pat:secs.map(s=>short[s.type]).join('')}});
const count={};const bump=(p,d=1)=>count[p]=(count[p]||0)+d;items.forEach(i=>bump(i.pat));
function variants(secs){
 const out=new Set();const pat=secs.map(s=>short[s.type]);
 const mk=a=>a.join('');
 const movable=idx=>pat[idx]!=='Q'&&pat[idx]!=='S';
 const gen=a=>{const r=[];
  for(let i=1;i<a.length;i++)for(let j=1;j<a.length-1;j++){ if(i===j||a[i]==='Q')continue; if(a[i]==='U'||a[j]==='U'||['F','I','P'].includes(a[i])&&a[j]==='U'){ } const b=a.slice();const [x]=b.splice(i,1);b.splice(j,0,x);r.push(b)}
  return r};
 return gen(pat).map(mk);
}
function perm(secs,target){ // map pattern string to section objects by type order (handle duplicates in order)
 const pool=secs.map((s,i)=>({s,t:short[s.type],i}));const res=[];
 for(const ch of target){const k=pool.findIndex(p=>p.t===ch);res.push(pool.splice(k,1)[0].s)}return res;}
const changed=[];
for(const it of items){
 if(EXCLUDE.has(it.h)||[...EXCLUDE].some(e=>it.h.startsWith(e)))continue;
 if(count[it.pat]<=2)continue;
 if(it.secs.some(s=>short[s.type]==='S'))continue; // keep step flows intact
 const cands=variants(it.secs).filter(v=>v[0]===it.pat[0]&&v[v.length-1]===it.pat[it.pat.length-1]||v.endsWith('QU')||v.endsWith('UQ')).filter(v=>v!==it.pat&&(count[v]||0)<2);
 // prefer: Q within last two, specs not first, fewest uses
 cands.sort((a,b)=>(count[a]||0)-(count[b]||0));
 const pick=cands.find(v=>/Q/.test(v.slice(-2)));
 if(!pick)continue;
 bump(it.pat,-1);bump(pick);
 it.sp.sections=[...perm(it.secs,pick),...it.tail];fs.writeFileSync(it.f,JSON.stringify(it.sp,null,2));
 const r=spawnSync('node',['/Users/kareem/.claude/shopify-landing-kit/scripts/build-template.js',root,it.f],{encoding:'utf8'});
 changed.push(it.h);console.log(it.h.slice(0,40),it.pat,'->',pick,/^OK|\nOK/.test(r.stdout)?'built':'ERR '+r.stdout.slice(0,200));
}
fs.writeFileSync(path.join(__dirname,'..','reordered.txt'),changed.join('\n'));
