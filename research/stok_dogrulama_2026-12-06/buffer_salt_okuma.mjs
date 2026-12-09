import fs from 'node:fs';
import {postsBetween,channelHealth,hasKey} from '../../tools/buffer.mjs';
const dir='research/stok_dogrulama_2026-12-06/';
const cfg=JSON.parse(fs.readFileSync('config.json'));
if(!hasKey()){console.log(JSON.stringify({ok:false,reason:'Kayıtlı anahtar yok; gizli veri istenmedi.'}));process.exit(0)}
try{
 const health=await channelHealth(cfg.channelId);
 const start=Date.parse('2026-11-04T00:00:00Z'),end=Date.parse('2026-12-09T00:00:00Z');
 const spans=[];for(let a=start;a<end;a+=2*86400e3)spans.push([new Date(a).toISOString(),new Date(Math.min(a+2*86400e3,end)).toISOString()]);
 const all=[];
 for(let i=0;i<spans.length;i+=3){const batch=await Promise.all(spans.slice(i,i+3).map(([a,b])=>postsBetween(cfg.organizationId,cfg.channelId,a,b)));all.push(...batch.flat());}
 const map=new Map(all.map(x=>[x.id,x]));const posts=[...map.values()];
 const counts=Object.fromEntries([...new Set(posts.map(x=>x.status))].map(k=>[k,posts.filter(x=>x.status===k).length]));
 const out={ok:true,method:'Yalnız GraphQL query çağrıları: channel ve posts. Oluşturma, silme, planlama, defter onarma veya render yapılmadı.',
  channel:{name:health.name,service:health.service,timezone:health.timezone},range:{from:'2026-11-04',through:'2026-12-08'},counts,
  posts:posts.map(x=>({id:x.id,status:x.status,dueAt:x.dueAt,sentAt:x.sentAt,text:x.text,externalLink:x.externalLink})),
  limits:'Bufferdan gönderilmiş görünmesi Instagramda bugün hâlâ görünür olduğu anlamına gelmez; kullanıcı elle silmiş olabilir. Bufferdışı doğrudan Instagram gönderileri bu sorguda yoktur.'};
 fs.writeFileSync(dir+'buffer_okuma.json',JSON.stringify(out,null,2)+'\n');
 console.log(JSON.stringify({ok:true,channel:out.channel,postCount:posts.length,counts}));
}catch(e){const result={ok:false,reason:'Salt okuma sorgusu tamamlanamadı.',errorType:e.name};fs.writeFileSync(dir+'buffer_okuma.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));}
