// node sheet.js <handle> : contact sheet of g*.jpg thumbnails with index labels
const fs=require('fs'),path=require('path');
const puppeteer=require('/Users/kareem/.claude/shopify-landing-kit/node_modules/puppeteer-core');
const handle=process.argv[2];
const dir=path.resolve(__dirname,'..','img',handle);
const files=fs.readdirSync(dir).filter(f=>/^[gd]\d+\.jpg$/.test(f)).sort((a,b)=>(a[0]==b[0]?parseInt(a.slice(1))-parseInt(b.slice(1)):a[0]<b[0]?-1:1));
const cells=files.map(f=>`<div style="position:relative;width:200px;height:200px;background:#eee"><img src="file://${path.join(dir,f)}" style="width:200px;height:200px;object-fit:contain"><b style="position:absolute;left:0;top:0;background:#000;color:#fff;font:bold 14px sans-serif;padding:2px 6px">${f.replace('.jpg','')}</b></div>`).join('');
(async()=>{
 const b=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new',args:['--allow-file-access-from-files']});
 const p=await b.newPage(); await p.setViewport({width:1220,height:400});
 const html=`<body style="margin:0;display:grid;grid-template-columns:repeat(6,200px);gap:4px">${cells}</body>`;
 const hf=path.join(dir,'sheet.html'); fs.writeFileSync(hf,html);
 await p.goto('file://'+hf); await new Promise(r=>setTimeout(r,800));
 await p.screenshot({path:path.join(dir,'sheet.png'),fullPage:true}); await b.close(); console.log(path.join(dir,'sheet.png'));
})();
