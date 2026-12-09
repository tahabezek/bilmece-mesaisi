import fs from 'node:fs';
import assert from 'node:assert/strict';
import {openBrowser} from '../../tools/still.mjs';
const dir='research/kapsamli_denetim_2026-12-06/';
const rows=JSON.parse(fs.readFileSync(dir+'panel_adaylar.json'));
const previous=JSON.parse(fs.readFileSync(dir+'secki_adaylari_v2.json'));
const history=JSON.parse(fs.readFileSync(dir+'tum_denetimler.json'));
const choicesBefore=fs.readFileSync('state/bilmece-panel-kararlar.json','utf8');
assert.equal(rows.length,27);
assert.equal(new Set(rows.map(x=>x.id)).size,27);
assert.equal(new Set(rows.map(x=>x.denetimKaydi.sourceAuditId)).size,27);
for(const x of rows){
 assert.equal(x.denetim.decision,'kabul');
 assert.equal(x.denetimKaydi.contentHash,previous.find(y=>y.id===x.id).contentHash);
 assert.equal(x.soru,previous.find(y=>y.id===x.id).question);
 assert.equal(x.cevap,previous.find(y=>y.id===x.id).answer);
}
assert.ok(!rows.some(x=>x.id==='G6-041'||x.id==='O6-T03'||x.id==='U05'));
for(const id of ['B-061','P-O6-T03'])assert.ok(history.records.find(x=>x.id===id).editorialExclusion);
const results={selected:rows.length,removedFromPreviousSelected:13,checks:[],errors:[]};
const browser=await openBrowser();
try{
 const p=await browser.newPage(),requested=[];
 p.on('pageerror',e=>results.errors.push(e.message));
 p.on('request',r=>{if(r.url().startsWith('http://127.0.0.1:8766/research/'))requested.push(r.url())});
 await p.setViewport({width:1440,height:1000});
 const base='http://127.0.0.1:8766/research/buyuk_liste_2026-12-02/panel.html';
 for(const query of ['', '?seri=hepsi&secki=hepsi', '?seri=ozgun-6-aralik&secki=elenen']){
  await p.goto(base+query,{waitUntil:'networkidle0'});
  await p.waitForFunction(n=>document.querySelectorAll('.card').length===n,{},rows.length);
  assert.deepEqual(await p.$$eval('.card',a=>a.map(x=>x.dataset.id)),rows.map(x=>x.id));
 }
 assert.ok(!requested.some(u=>/derin_uretim|ozgun_tur|devam_2026|zor_kurgu|\/bilmeceler\.json|panel_denetimleri\.json/.test(u)));
 results.checks.push('Normal adres, tüm seriler adresi ve eski seri bağlantıları yalnız27sonkaydı gösteriyor; eski listeler yüklenmiyor.');
 await p.waitForFunction(()=>!document.querySelector('.btn:disabled'));
 for(const term of ['Renkleri ayırmadan','Doğru paltolar','Dilekçe']){
  await p.$eval('#q',x=>{x.value='';x.dispatchEvent(new Event('input',{bubbles:true}))});
  await p.type('#q',term);
  assert.equal(await p.$$eval('.card',a=>a.length),0,term);
 }
 await p.$eval('#q',x=>{x.value='';x.dispatchEvent(new Event('input',{bubbles:true}))});
 await p.click('.reveal');
 assert.ok((await p.$eval('.ansbox .a p',x=>x.textContent))===rows[0].cevap);
 results.checks.push('Renk körü tekrarı, palto-şemsiye ve Dilekçe aktif listede yok; kalan cevabın açılması çalışıyor.');
 await p.click('#fLogic [data-v="mekanizmali-olasi"]');
 assert.equal(await p.$$eval('.card',a=>a.length),1);
 assert.equal(await p.$eval('.card',x=>x.dataset.id),'G6-035');
 await p.click('#fLogic [data-v="hepsi"]');
 assert.equal(await p.$$eval('.card',a=>a.length),27);
 await p.screenshot({path:dir+'panel_masaustu.png'});
 await p.setViewport({width:390,height:844,isMobile:true,hasTouch:true});
 await p.reload({waitUntil:'networkidle0'});
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert.equal(await p.$eval('.filtergroup',x=>x.open),false);
 await p.screenshot({path:dir+'panel_mobil.png'});
 results.checks.push('Çözüm türü filtresi ve390pxmobil görünüm doğru.');
 await p.goto('http://127.0.0.1:8766/research/kapsamli_denetim_2026-12-06/rapor.html',{waitUntil:'networkidle0'});
 await p.waitForFunction(()=>document.querySelectorAll('.record').length===284);
 assert.ok((await p.$eval('#intro',x=>x.textContent)).includes('27 bilmece'));
 await p.type('#search','P-O6-T03');
 assert.equal(await p.$$eval('.record',a=>a.length),1);
 assert.ok((await p.$eval('.record',x=>x.textContent)).includes('yeterli çıkarım'));
 assert.equal(results.errors.length,0);
 assert.equal(fs.readFileSync('state/bilmece-panel-kararlar.json','utf8'),choicesBefore);
 results.checks.push('Eleme gerekçeleri raporda; kullanıcının karar ve not dosyası aynı kaldı.');
}finally{await browser.close();fs.writeFileSync(dir+'ikinci_ayiklama_dogrulama.json',JSON.stringify(results,null,2)+'\n')}
console.log(JSON.stringify(results));
