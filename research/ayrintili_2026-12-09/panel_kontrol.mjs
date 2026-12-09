import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url));
const url='http://localhost/bilmece/research/stok_paneli/?grup=bekleyen&seri=ayrintili-2026-12-09';
const browser=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,timeout:15000,args:['--no-sandbox','--disable-gpu','--disable-accelerated-2d-canvas']});
const report={url,errors:[],checks:[]};
try {
 const page=await browser.newPage();
 page.on('pageerror',e=>report.errors.push(e.message));
 await page.setRequestInterception(true);
 page.on('request',r=>r.method()==='POST'?r.abort():r.continue());
 await page.setViewport({width:1366,height:900});
 const response=await page.goto(url,{waitUntil:'networkidle0',timeout:15000});
 assert.equal(response.status(),200);
 assert.equal(await page.$$eval('.satir',a=>a.length),16);
 assert.equal(await page.$eval('nav .aktif',e=>e.textContent),'Yeni ayrıntılı dosyalar');
 assert.equal(await page.$$eval('details[data-id][open]',a=>a.length),0);
 report.checks.push('HTTP200, yeni sekme16, cevaplar başlangıçta kapalı');
 const results=await page.evaluate(()=>{
  const a=D.bekleyen.filter(x=>x.seri==='ayrintili-2026-12-09');
  return a.map(x=>{
   const row=document.querySelector(`[data-bilmece="${x.id}"]`);
   row.classList.add('acik');row.querySelectorAll('details').forEach(d=>d.open=true);
   return {id:x.id,question:row.innerText.includes(x.soru),answer:row.innerText.includes(x.cevap),sections:row.querySelectorAll('.dosya > details').length,links:row.querySelectorAll('.dosya a').length};
  });
 });
 for(const x of results){assert(x.question&&x.answer,`Görünmeyen metin: ${x.id}`);assert(x.sections>=8,`Eksik ayrıntı: ${x.id}`);}
 report.checks.push('16 sorunun ve cevabın tamamı görünür; tüm ayrıntı bölümleri açılabiliyor');
 report.records=results;
 await page.evaluate(()=>{
  document.querySelectorAll('.satir').forEach(e=>e.classList.remove('acik'));
  const row=document.querySelector('[data-bilmece="176"]');row.classList.add('acik');
  row.querySelectorAll('details').forEach(e=>e.open=false);
  row.querySelector('details[data-id]').open=true;
 });
 await page.screenshot({path:path.join(dir,'panel-desktop.png')});
 await page.setViewport({width:390,height:844,isMobile:true,hasTouch:true});
 await page.evaluate(()=>{
  document.querySelectorAll('.satir').forEach(e=>e.classList.add('acik'));
  document.querySelectorAll('details').forEach(e=>e.open=true);
 });
 const dimensions=await page.evaluate(()=>({viewport:innerWidth,body:document.documentElement.scrollWidth}));
 assert(dimensions.body<=dimensions.viewport,JSON.stringify(dimensions));
 report.checks.push('390px mobilde tüm ayrıntılar açıkken yatay taşma yok');
 await page.evaluate(()=>{
  document.querySelectorAll('.satir').forEach(e=>e.classList.remove('acik'));
  const row=document.querySelector('[data-bilmece="176"]');row.classList.add('acik');
  row.querySelectorAll('details').forEach(e=>e.open=false);
  row.querySelector('details[data-id]').open=true;
  window.scrollTo(0,0);
 });
 await page.screenshot({path:path.join(dir,'panel-mobil.png')});
 await page.$eval('#ara',e=>{e.value='191';e.dispatchEvent(new Event('input'));});
 assert.equal(await page.$$eval('.satir',a=>a.length),1);
 assert.equal(await page.$eval('.satir',e=>e.dataset.bilmece),'191');
 await page.$eval('#ara',e=>{e.value='';e.dispatchEvent(new Event('input'));});
 await page.click('nav button[data-g="bekleyen"]:not([data-seri])');
 assert.equal(await page.$$eval('.satir',a=>a.length),57);
 await page.click('nav button[data-g="yayinlanan"]');
 assert.equal(await page.$$eval('.satir',a=>a.length),66);
 await page.click('nav button[data-g="siradaki"]');
 assert.equal(await page.$$eval('.satir',a=>a.length),25);
 report.checks.push('Numara araması, mevcut57 aday,66 yayın ve25 sıradaki sekmeleri çalışıyor');
 const get=await page.evaluate(async()=>{const r=await fetch('kararlar.php');return {status:r.status,data:await r.json()};});
 assert.equal(get.status,200);assert.equal(get.data.ok,true);
 report.checks.push('Karar okuma uç noktası çalışıyor; test boyunca yazma istekleri engellendi');
 assert.equal(report.errors.length,0);
 report.ok=true;
 fs.writeFileSync(path.join(dir,'panel_kontrol_sonucu.json'),JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({ok:report.ok,checks:report.checks,errors:report.errors}));
} finally {await browser.close();}
