import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {openBrowser} from '../../tools/still.mjs';
const dir='research/kapsamli_denetim_2026-12-06/';
const base='http://127.0.0.1:8766/research/';
const panel=base+'buyuk_liste_2026-12-02/panel.html';
const selected=JSON.parse(fs.readFileSync(dir+'panel_adaylar.json'));
const metadata=JSON.parse(fs.readFileSync(dir+'denetim_ozeti.json'));
const store='state/bilmece-panel-kararlar.json';
const initial=JSON.parse(fs.readFileSync(store));
const browser=await openBrowser();
const results={selected:selected.length,checks:[],browserErrors:[],saveCheck:'not-run'};
let testKey=null,testToken=null;
try {
 const page=await browser.newPage();
 page.on('pageerror',e=>results.browserErrors.push(e.message));
 page.on('response',r=>{if(r.status()>=400&&r.url().startsWith('http://127.0.0.1:8766/research/'))results.browserErrors.push(r.status()+' '+r.url())});
 await page.setViewport({width:1440,height:1000});
 await page.goto(panel,{waitUntil:'networkidle0'});
 await page.waitForFunction(n=>document.querySelectorAll('.card').length===n,{},selected.length);
 assert.equal(await page.$eval('#count',x=>x.textContent),`${selected.length} bilmece gösteriliyor · Güvenilir seçki · 6 Aralık`);
 assert.equal(await page.$$eval('.ansbox',x=>x.length),0);
 assert.equal(await page.$$eval('.card button.btn:disabled',x=>x.length),0);
 results.checks.push('Varsayılan güncel seçki, cevapları kapalı ve kayıt düğmeleri etkin yüklendi.');
 await page.click('.card .reveal');
 assert.equal(await page.$$eval('.ansbox',x=>x.length),1);
 assert.ok((await page.$eval('.ansbox',x=>x.textContent)).includes(selected[0].cevap));
 await page.click('#fLogic [data-v="mekanizmali-olasi"]');
 assert.equal(await page.$$eval('.card',x=>x.length),3);
 await page.click('#fLogic [data-v="deney-olasilik"]');
 assert.equal(await page.$$eval('.card',x=>x.length),1);
 assert.ok((await page.$eval('.q',x=>x.textContent)).includes('kalem'));
 await page.click('#fLogic [data-v="hepsi"]');
 await page.click('#fBatch [data-v="hepsi"]');
 assert.equal(await page.$$eval('.card',x=>x.length),156+selected.length);
 await page.type('#q','Dilekçe');
 assert.ok(await page.$$eval('.card',x=>x.length)>=1);
 const old=await page.$('.card[data-id="U05"]');
 assert.ok(old);
 assert.ok((await old.$eval('.hd',x=>x.textContent)).includes('Güvenilir listeden çıkarıldı'));
 await old.$eval('.reveal',x=>x.click());
 assert.ok((await page.$eval('.card[data-id="U05"] .audit-note',x=>x.textContent)).includes('Necmi'));
 results.checks.push('Mantık türü, tüm seri ve arama filtreleri çalışıyor; eski Dilekçe elendi olarak işaretli.');

 // Yalnız henüz kullanıcı kaydı olmayan bir yeni kartta gerçek autosave kontrolü.
 const target=selected.find(x=>!Object.hasOwn(initial,x.id));
 if(target) {
  testKey=target.id;testToken='__mantik_panel_QA_'+Date.now()+'__';
  await page.goto(panel+'?seri=guvenilir-6-aralik&secki=onerilen',{waitUntil:'networkidle0'});
  await page.waitForFunction(id=>!!document.querySelector(`.card[data-id="${id}"] .btn.duzelt:not(:disabled)`),{},testKey);
  await page.click(`.card[data-id="${testKey}"] .btn.duzelt`);
  await page.waitForSelector(`#not-${testKey}`);
  await page.type(`#not-${testKey}`,testToken);
  await page.waitForFunction(id=>document.querySelector(`small[data-s="${id}"]`)?.textContent==='Not kaydedildi.',{},testKey);
  const current=JSON.parse(fs.readFileSync(store));
  assert.equal(current[testKey].not,testToken);assert.equal(current[testKey].durum,'duzelt');
  await page.reload({waitUntil:'networkidle0'});
  assert.equal(await page.$eval(`#not-${testKey}`,x=>x.value),testToken);
  results.saveCheck='Yeni kimlik API tarafından kabul edildi; karar ve not sayfa yenilemesinden sonra okundu.';
 }

 await page.goto(base+'kapsamli_denetim_2026-12-06/rapor.html',{waitUntil:'networkidle0'});
 await page.waitForFunction(()=>document.querySelectorAll('.record').length===284);
 await page.select('#status','ele');
 assert.equal(await page.$$eval('.record',x=>x.length),metadata.verdictCounts.ele);
 await page.select('#status','');await page.type('#search','B-104');
 assert.equal(await page.$$eval('.record',x=>x.length),1);
 assert.ok((await page.$eval('.record',x=>x.textContent)).includes('zarf'));
 results.checks.push('Rapor284metni gösteriyor; eleme ve kimlik araması doğru.');

 await page.setViewport({width:390,height:844,isMobile:true,hasTouch:true});
 await page.goto(panel+'?seri=guvenilir-6-aralik&secki=onerilen',{waitUntil:'networkidle0'});
 await page.waitForSelector('.card');
 assert.equal(await page.$eval('.filtergroup',x=>x.open),false);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.screenshot({path:dir+'panel_mobil.png',fullPage:false});
 await page.setViewport({width:1440,height:1000,isMobile:false,hasTouch:false});
 await page.reload({waitUntil:'networkidle0'});
 await page.screenshot({path:dir+'panel_masaustu.png',fullPage:false});
 results.checks.push('390pxmobil görünümde yatay taşma yok; filtreler kapalı, kartlar okunabilir.');
 assert.equal(results.browserErrors.length,0);
} finally {
 await browser.close();
 if(testKey&&testToken) {
  // Kilit altında yalnız bize ait test kaydı kaldırılır. Diğer kararlar korunur.
  const php=`$p=$argv[1];$id=$argv[2];$token=$argv[3];$h=fopen($p,'c+');if(!$h||!flock($h,LOCK_EX))exit(2);$a=json_decode(stream_get_contents($h),true,64,JSON_THROW_ON_ERROR);if(isset($a[$id])&&$a[$id]['not']===$token&&$a[$id]['durum']==='duzelt'){unset($a[$id]);$s=json_encode((object)$a,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES|JSON_PRETTY_PRINT|JSON_THROW_ON_ERROR)."\n";rewind($h);ftruncate($h,0);fwrite($h,$s);fflush($h);}else{flock($h,LOCK_UN);fclose($h);exit(3);}flock($h,LOCK_UN);fclose($h);`;
  execFileSync('C:/wamp64/bin/php/php8.3.6/php.exe',['-r',php,store,testKey,testToken],{stdio:'pipe'});
  const after=JSON.parse(fs.readFileSync(store));
  for(const [id,record] of Object.entries(initial))assert.deepEqual(after[id],record,'Önceki karar '+id);
  assert.ok(!Object.hasOwn(after,testKey),'Test kaydı temizliği');
  results.checks.push('Test notu kilit altında yalnız kendi kimliğinden temizlendi; önceki kararlar değişmedi.');
 }
 fs.writeFileSync(dir+'panel_dogrulama_sonucu.json',JSON.stringify(results,null,2)+'\n');
}
console.log(JSON.stringify(results));
