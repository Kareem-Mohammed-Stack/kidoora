const fs=require('fs'),path=require('path');
const prog=require('../progress.json').products;
const short={ 'petovaa-pl-hero':'hero','petovaa-pl-features':'feat','petovaa-pl-image-text':'it','petovaa-pl-steps':'steps','petovaa-pl-specs':'specs','petovaa-pl-faq-cta':'faq','pl-ugc-videos':'ugc'};
const sigs={};const lines=[];
for(const [h,p] of Object.entries(prog)){
 const sp=JSON.parse(fs.readFileSync(path.join(__dirname,'..','specs',h+'.json')));
 const order=sp.sections.map(s=>{if(s.from_default)return 'related';const t=short[s.type];const st=s.settings||{};const v=st.layout||st.style||'';const extra=t==='it'?`${st.image_position[0]}/${st.media_style}`:v;return t+(extra?`(${extra})`:'')});
 const full=sp.sections.map(s=>s.from_default?'rel':short[s.type]+'|'+['layout','style','image_position','media_style','color_scheme','faq_scheme'].map(k=>(s.settings||{})[k]||'').join(','));
 const sig=full.join('>');(sigs[sig]=sigs[sig]||[]).push(h);
 lines.push(`${p.suffix} [${p.status}]: ${order.join(' > ')}`);
}
console.log(lines.join('\n'));
const dups=Object.values(sigs).filter(a=>a.length>1);
console.log('\nDUPLICATE FULL SIGNATURES:',dups.length,JSON.stringify(dups));
const orders={};for(const l of lines){const o=l.split(': ')[1].replace(/\([^)]*\)/g,'');(orders[o]=orders[o]||[]).push(l.split(' ')[0])}
console.log('distinct section-order patterns:',Object.keys(orders).length,'of',lines.length);
