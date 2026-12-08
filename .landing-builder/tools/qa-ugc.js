const puppeteer=require('/Users/kareem/.claude/shopify-landing-kit/node_modules/puppeteer-core');
const [handle,suffix]=process.argv.slice(2);
(async()=>{const b=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new'});
for(const [n,w,h,m] of [['desktop',1440,900,false],['mobile',390,844,true]]){
 const p=await b.newPage();await p.setViewport({width:w,height:h,isMobile:m,hasTouch:m});
 await p.setRequestInterception(true);p.on('request',r=>r.url().includes('/api/unstable/graphql.json')?r.abort():r.continue());
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(`http://127.0.0.1:9292/products/${handle}?view=${suffix}`,{waitUntil:'load',timeout:120000});
 await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,80))}});
 const info=await p.evaluate(()=>{const g=document.querySelector('.pl-ugc__grid');const its=[...document.querySelectorAll('.pl-ugc__item')].map(i=>{const r=i.getBoundingClientRect();return [Math.round(r.left),Math.round(r.top),Math.round(r.width)]});
  return {items:its.length,cols:g?getComputedStyle(g).gridTemplateColumns:null,rects:its,over:document.documentElement.scrollWidth-innerWidth,lazy:[...document.querySelectorAll('.pl-ugc img')].every(i=>i.loading==='lazy'),iframesBefore:document.querySelectorAll('.pl-ugc iframe').length,names:[...document.querySelectorAll('.pl-ugc__name')].map(x=>x.textContent)}});
 await (await p.$('.pl-ugc')).evaluate(e=>e.scrollIntoView({block:'center'}));
 await new Promise(r=>setTimeout(r,500));
 await (await p.$('.pl-ugc')).screenshot({path:`/tmp/ugc-${n}.png`});
 await p.click('.pl-ugc__item:first-child [data-pl-ugc-play]');await new Promise(r=>setTimeout(r,800));
 const after=await p.evaluate(()=>{const f=document.querySelector('.pl-ugc iframe');return f?{src:f.src,title:f.title}:null});
 console.log(n,JSON.stringify({...info,afterClick:after,errs:errs.slice(0,3)}));await p.close()}
await b.close()})();
