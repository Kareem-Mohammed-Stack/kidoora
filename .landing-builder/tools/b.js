// node b.js <handle-prefix> : compact brief + contact sheet
const fs=require('fs'),path=require('path'),{spawnSync}=require('child_process');
const root=path.resolve(__dirname,'..','..');
const d=require('../products.json');
const pre=process.argv[2];
const p=d.products.find(x=>x.handle===pre)||d.products.find(x=>x.handle.startsWith(pre));
if(!p){console.log('no match');process.exit(1)}
spawnSync('node',['/Users/kareem/.claude/shopify-landing-kit/scripts/brief.js',root,p.handle],{encoding:'utf8',maxBuffer:1e8});
const {stripHtml}=require('/Users/kareem/.claude/shopify-landing-kit/scripts/lib.js');
const vs=p.variants.nodes;
console.log('# '+p.title);
console.log('HANDLE '+p.handle);
console.log('tags: '+p.tags.join(', '));
console.log('options: '+p.options.map(o=>`${o.name} (${o.values.length}): ${o.values.slice(0,10).join(' / ')}${o.values.length>10?' ...':''}`).join(' ; '));
console.log(`variants ${vs.length}, available ${vs.filter(v=>v.availableForSale).length}, prices ${[...new Set(vs.map(v=>v.price))].slice(0,6).join('/')}, compare ${[...new Set(vs.map(v=>v.compareAtPrice).filter(Boolean))].join('/')||'-'}; images ${p.images.nodes.length}; alts ${p.images.nodes.filter(i=>i.altText).length}`);
const mf=p.metafields.nodes.filter(m=>m.key!=='long_description');console.log('metafields: '+(mf.map(m=>m.namespace+'.'+m.key).join(',')||'none (long_description only)'));
const ld=p.metafields.nodes.find(m=>m.key==='long_description');
let desc=stripHtml(p.descriptionHtml);
console.log('--- description ('+desc.length+' chars)');
console.log(desc.replace(/\n+/g,' | ').slice(0,2400));
if(ld && ld.value.length>40 && stripHtml(ld.value).slice(0,80)!==desc.slice(0,80)) console.log('--- long_description mf: '+ld.value.replace(/\s+/g,' ').slice(0,500));
const spawn=spawnSync('node',[path.join(__dirname,'sheet.js'),p.handle],{encoding:'utf8'});
console.log('SHEET '+spawn.stdout.trim());
