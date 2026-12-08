// node qaall.js prefix... : wait for sync, run QA, update progress. Prints PASS/FAIL lines.
const fs=require('fs'),path=require('path'),{spawnSync}=require('child_process');
const root=path.resolve(__dirname,'..','..');const K='/Users/kareem/.claude/shopify-landing-kit/scripts/';
const d=require('../products.json');
const logf=path.join(root,'.shopify/dev',fs.readdirSync(path.join(root,'.shopify/dev')).find(f=>f.endsWith('.jsonl')));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
for(const pre of process.argv.slice(2)){
 const p=d.products.find(x=>x.handle===pre)||d.products.find(x=>x.handle.startsWith(pre));
 const prog=JSON.parse(fs.readFileSync(path.join(root,'.landing-builder/progress.json'))).products[p.handle];
 const suf=prog.suffix;const tf=path.join(root,'templates',`product.${suf}.json`);
 const mt=fs.statSync(tf).mtimeMs;
 spawnSync('node',[K+'progress.js',root,'set',p.handle,'built']);
 let ok=false;
 for(let i=0;i<70;i++){
  const lines=fs.readFileSync(logf,'utf8').split('\n').filter(l=>l.includes(`templates/product.${suf}.json`));
  const syn=lines.filter(l=>/Synced/.test(l)).map(l=>{try{return Date.parse(JSON.parse(l).timestamp)}catch(e){return 0}});
  const err=lines.filter(l=>/Failed|error/i.test(l));
  if(syn.some(t=>t>=mt-2000)){ok=true;break}
  if(i===20)fs.utimesSync(tf,new Date(),new Date());
  await sleep(3000);
 }
 if(!ok)console.log('SYNC TIMEOUT '+suf);
 await sleep(2500);
 const r=spawnSync('node',[K+'qa.js',root,p.handle,suf],{encoding:'utf8'});
 const out=(r.stdout||'')+(r.stderr||'');
 console.log((r.status===0?'PASS ':'FAIL ')+p.handle.slice(0,50)+'\n'+out.split('\n').slice(1).join('\n').slice(0,900));
 if(r.status===0)spawnSync('node',[K+'progress.js',root,'set',p.handle,'qa_passed','desktop+mobile QA pass']);
 else spawnSync('node',[K+'progress.js',root,'set',p.handle,'qa_failed',out.slice(0,200).replace(/\n/g,' ')]);
}})();
