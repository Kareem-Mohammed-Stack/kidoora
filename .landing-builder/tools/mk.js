// Spec helpers. Usage in defs: const L=require('../tools/mk'); module.exports = L.spec({...})
const fs=require('fs'),path=require('path');
const blocks=(type,arr)=>(arr||[]).map(s=>({type,settings:s}));
const S=(type,settings,bl)=>({type,settings,...(bl&&bl.length?{blocks:bl}:{})});
module.exports={
 hero:(o,stats)=>S('petovaa-pl-hero',o,blocks('stat',(stats||[]).map(([value,label])=>({value,label})))),
 feat:(o,items)=>S('petovaa-pl-features',o,blocks('feature',items.map(([icon,title,text])=>({icon,title,text})))),
 it:(o,bullets)=>S('petovaa-pl-image-text',o,blocks('bullet',(bullets||[]).map(text=>({text})))),
 steps:(o,items)=>S('petovaa-pl-steps',o,blocks('step',items.map(([title,text])=>({title,text})))),
 specs:(o,specs,notes)=>S('petovaa-pl-specs',o,[...blocks('spec',specs.map(([label,value])=>({label,value}))),...blocks('note',(notes||[]).map(text=>({text})))]),
 faq:(o,faqs,pol)=>S('petovaa-pl-faq-cta',o,[...blocks('faq',faqs.map(([question,answer])=>({question,answer:/^</.test(answer)?answer:'<p>'+answer+'</p>'}))),...(pol?[{type:'policies',settings:{question:pol[0],answer:pol[1],shipping_label:'shipping policy',refund_label:'refund policy'}}]:[])]),
 ugc:(o)=>S('pl-ugc-videos',o||{}),
 related:()=>({from_default:'related-products'}),
 build(o){const root=path.resolve(__dirname,'..','..');const d=require('../products.json');const p=d.products.find(x=>x.handle===o.handle)||d.products.find(x=>x.handle.startsWith(o.handle));if(!p)throw new Error('no product '+o.handle);
  const {suffixFor}=require('/Users/kareem/.claude/shopify-landing-kit/scripts/lib.js');const prog=require('../progress.json').products[p.handle];
  const spec={handle:p.handle,suffix:prog.suffix||suffixFor(p.handle),badge:o.badge,benefits:o.benefits,sections:o.sections};
  const f=this.write(p.handle,spec);const r=require('child_process').spawnSync('node',['/Users/kareem/.claude/shopify-landing-kit/scripts/build-template.js',root,f],{encoding:'utf8'});console.log(r.stdout+r.stderr);console.log('SUFFIX '+spec.suffix+' HANDLE '+p.handle);},
 write(handle,spec){const f=path.resolve(__dirname,'..','specs',handle+'.json');fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,JSON.stringify(spec,null,2));return f;}
};
module.exports.POL=['Shipping and returns','Delivery details are in our {shipping_policy}, and return conditions are in our {refund_policy}.'];
