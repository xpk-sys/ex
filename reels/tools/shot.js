// node shot.js <index.html> <outdir> t1 t2 ...  -> PNGs (540x960) of the canvas at those times (s); also sweeps whole timeline for runtime errors
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [f,out,...ts]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:600,height:1100}});
const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+require('path').resolve(f));await p.waitForFunction('window.ready');await p.evaluate('window.ready');
for(const t of ts){await p.evaluate(`renderAt(${t})`);
 const d=await p.evaluate(`(()=>{const o=document.createElement('canvas');o.width=540;o.height=960;o.getContext('2d').drawImage(document.getElementById('cv'),0,0,540,960);return o.toDataURL('image/png')})()`);
 fs.writeFileSync(`${out}/t${String(t).padStart(5,'0')}.png`,Buffer.from(d.split(',')[1],'base64'))}
const dur=await p.evaluate('DUR');for(let t=0;t<=dur;t+=.25){await p.evaluate(`renderAt(${t})`)}
console.log('DUR',dur,'errors:',errs.length?errs.slice(0,5):'none');await b.close()})();
