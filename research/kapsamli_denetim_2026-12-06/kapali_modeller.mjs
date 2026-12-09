import fs from 'node:fs';
import assert from 'node:assert/strict';

const perms = a => a.length ? a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])) : [[]];
const bits = n => Array.from({length:2**n},(_,i)=>Array.from({length:n},(_,j)=>!!(i&(1<<j))));
const out=[];
function save(id,model,solutions,expected,notes='') {
  assert.deepEqual(solutions,expected,id);
  out.push({id,model,solutions,notes});
}

save('P-U09','Üç aşk durumu için sekiz olasılık; üç önermeden tam ikisi doğru.',
  bits(3).filter(([k,m,f])=>[f!==m,k!==f,!k&&!m&&f].filter(Boolean).length===2), [[true,true,false]]);

save('P-P05','Dört kişinin geliş/gelişmeme durumlarının tümü; dört koşullu söz ve boş olmayan sofra.',
  bits(4).filter(([n,h,c,r])=>(!h||!n)&&(n||!h)&&(h||!c)&&(c||!r)&&(n||h||c||r)),[[true,false,false,false]]);

save('P-U13','Sade=false, sütlü=true; üç koşullu kural.',
  bits(3).filter(([n,h,d])=>(n||h===d)&&(!h||d===n)&&(d||n!==h)),
  [[true,false,false],[true,false,true],[true,true,true]],
  'Bu sonuç kuralların Necmi için zorunlu kıldığı seçimi gösterir. Diğerlerinin fiilen her gün değiştiğini göstermez.');

const doors=[];
for (const p of perms(['beyaz','kirmizi','mavi','sari','siyah'])) {
  const pos=x=>p.indexOf(x), dist=(x,y)=>Math.abs(pos(x)-pos(y));
  for(const exit of p) if(dist('beyaz',exit)===2&&dist('kirmizi',exit)>=2&&dist('mavi','beyaz')>=2&&dist('mavi','sari')>=2&&pos('sari')===4&&dist('sari','beyaz')===2&&pos('siyah')<pos('beyaz')) doors.push({order:p,exit});
}
save('P-U11','Tüm 120 kapı sırası ve beş çıkış; bütün yazıların doğru olduğu açık koşuluyla.',doors,
 [{order:['mavi','siyah','beyaz','kirmizi','sari'],exit:'mavi'}],
 'Asıl metin bütün yazıların doğru olduğunu açık söylemiyor. Okuma sürümüne eklenmeden tam kabul sayılmaz.');

const days=[];
// Pazartesi=0; yalan gününde her alıntı yanlış, doğru gününde doğru.
for(let truth=0;truth<7;truth++) for(let start=0;start<7;start++) {
 const statements=[![3,4].includes(truth),[1,2,6].includes((start+1)%7),![0,5].includes(truth)];
 if(statements.every((s,i)=>s===((start+i)%7===truth))) days.push({truth,start});
}
save('P-U12','Yedi doğru günü × yedi başlangıç günü; üç günün sözlerinin doğruluk değerleri.',days,[{truth:4,start:2}],
 'Haftalık doğruluk düzeni anlatıcının kuralı olarak verilmeli.');

const menus=[['mercimek','kofte'],['mercimek','fasulye'],['ezogelin','tavuk'],['ezogelin','fasulye'],['yayla','kofte'],['yayla','fasulye']];
const afterD=menus.filter(m=>menus.filter(n=>n[1]===m[1]).length>1);
const afterN=afterD.filter(m=>menus.filter(n=>n[0]===m[0]).length>1&&afterD.filter(n=>n[0]===m[0]).length===1);
save('P-P07','İlk konuşmacının yemek bilgisiyle bilememesi, ardından çorbayı bilenin öğrenmesi.',afterN,[['ezogelin','fasulye']],
 'İki kişinin menü listesini bildiği ve doğru çıkarım yaptığı açık olmalı.');

const marriages=[];
for(const w of perms([25,26,29,31])) for(const h of perms([27,29,30,33])) for(const match of perms([0,1,2,3])) {
 // Kadınlar: B,K,N,S. Erkekler: A,C,K,T; match[kadın]=erkek.
 const wa=i=>w[match.indexOf(i)], husband=i=>h[match[i]];
 if(h[3]>w[3]&&wa(2)<wa(3)&&h[0]<h[1]&&h[0]>husband(2)&&husband(0)===w[3]-2&&Math.abs(wa(3)-h[1])===4)
  marriages.push({women:w,men:h,match});
}
save('P-U14','24 kadın yaşı ×24 erkek yaşı ×24 eşleşme; altı ipucunun tümü.',marriages,
 [{women:[29,26,25,31],men:[29,30,27,33],match:[0,3,2,1]}],
 'Hepsi birbirinden farklı ifadesi her grup kendi içinde şeklinde düzeltilmeli: iki ayrı kişi29yaşında.');

// Sınırsız sayılarda üst sınır kullanmak sahte bilgi üretir. Bu nedenle sınırlar
// sonlu taramayla değil, her satırdaki küçük ve büyük tanıkların varlığıyla çıkarılır.
out.push({id:'P-D4-13',model:'Sınırsız doğal sayılarda analitik bilgi elemesi.',solutions:[{A:3,B:4}],proof:[
 'A ilk turda bilmezse A≥1. A=0 olsaydı diğerinin daha büyük olduğunu bilirdi.',
 'B, A≥1i bildiği halde bilmezse B≥2. B=0 veya1 için A daha büyüktür.',
 'A, B≥2yi bildiği halde bilmezse A≥3. A=1 veya2 için B daha büyüktür.',
 'B, A≥3ü bildiği halde bilmezse B≥4.',
 'A şimdi büyüğü biliyorsa A=3 veya4. Her A≥5 için B=4 ve B=A+1 hâlâ mümkün ve zıt sıralama verir.',
 'B artık iki sayıyı biliyorsa B=4: A=4 eşitlik yasağıyla elenir ve A=3 kalır. B≥5 için A=3 ile4 ikisi de mümkündür.',
 'A da Bnin bilgiyi edinmesinden B=4ü öğrenir.'
]});

fs.writeFileSync(new URL('./kapali_modeller_sonuclari.json',import.meta.url),JSON.stringify({date:'2026-12-06',method:'Bağımsız yürütülebilir tam tarama ve sınırsız model için analitik kanıt; bir insan çözme deneyi değildir.',checks:out},null,2)+'\n');
console.log(JSON.stringify({verified:out.length,ids:out.map(x=>x.id)}));
