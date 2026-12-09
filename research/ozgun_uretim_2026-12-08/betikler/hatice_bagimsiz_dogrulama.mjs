// Bağımsız doğrulayıcı (sıfırdan, metnin son hâli). Yerler: I=iskele, R=kayalık, K=karşı
const KIS=['Hatice','Kerem','Defne','Zehra','Elif','Cakir'], BUYUK=['Hatice','Kerem','Defne','Zehra'], KUREK=['Hatice','Kerem'];
function sorun(g){const v=n=>g.includes(n);
  if(!v('Kerem')&&v('Hatice')&&(v('Defne')||v('Zehra')))return 'Hatice-gelin kavgası';
  if(!v('Kerem')&&v('Defne')&&v('Zehra')&&!v('Elif'))return 'eltiler kavgası';
  if(v('Cakir')&&(v('Defne')||v('Zehra'))&&!v('Hatice')&&!v('Kerem'))return 'Çakır havlar';
  if(v('Elif')&&!BUYUK.some(v))return 'Elif büyüksüz';return null;}
const YER=['I','R','K'];
function hamle(d,b,grup,h,kayalikli=true){
  if(h===b||!grup.length||grup.length>2||!grup.some(x=>KUREK.includes(x)))return 'geçersiz';
  if(grup.some(x=>d[x]!==b))return 'kişi orada değil';
  if(!kayalikli&&(h==='R'||b==='R'))return 'kayalık yok';
  const s=sorun(grup);if(s)return 'kayıkta '+s;
  const y={...d};grup.forEach(x=>y[x]=h);
  if(KIS.filter(x=>y[x]==='R').length>2)return 'kayalık dolu';
  for(const L of YER){const s2=sorun(KIS.filter(x=>y[x]===L));if(s2)return L+': '+s2;}
  return y;}
function bfs(kayalikli){const bas=JSON.stringify([Object.fromEntries(KIS.map(x=>[x,'I'])),'I']);
  const D=new Map([[bas,0]]),S=new Map([[bas,1]]);let q=[bas],hedef=null;
  while(q.length&&!hedef){const nq=[];for(const st of q){const [d,b]=JSON.parse(st);const here=KIS.filter(x=>d[x]===b);
    const gruplar=[];here.forEach((a,i)=>{gruplar.push([a]);here.slice(i+1).forEach(c=>gruplar.push([a,c]));});
    for(const g of gruplar)for(const h of YER){const y=hamle(d,b,g,h,kayalikli);if(typeof y==='string')continue;
      const k=JSON.stringify([y,h]);if(!D.has(k)){D.set(k,D.get(st)+1);S.set(k,S.get(st));nq.push(k);}else if(D.get(k)===D.get(st)+1)S.set(k,S.get(k)+S.get(st));
      if(KIS.every(x=>y[x]==='K'))hedef=hedef||k;}}q=nq;}
  if(!hedef)return 'İMKÂNSIZ';let yol=0;for(const [k,v] of D)if(v===D.get(hedef)&&JSON.parse(k)[0]&&KIS.every(x=>JSON.parse(k)[0][x]==='K'))yol+=S.get(k);
  return D.get(hedef)+' sefer, en kısa yol sayısı '+yol;}
console.log('Kayalıksız   :',bfs(false));console.log('Kayalıklı    :',bfs(true));
const C=[[['Hatice','Cakir'],'K'],[['Hatice'],'I'],[['Hatice','Kerem'],'K'],[['Kerem'],'I'],[['Kerem','Defne'],'R'],[['Kerem'],'I'],[['Kerem','Elif'],'K'],[['Kerem','Cakir'],'I'],[['Kerem','Zehra'],'K'],[['Hatice','Kerem'],'I'],[['Kerem'],'R'],[['Kerem','Defne'],'K'],[['Kerem'],'I'],[['Hatice','Kerem'],'K'],[['Hatice'],'I'],[['Hatice','Cakir'],'K']];
let d=Object.fromEntries(KIS.map(x=>[x,'I'])),b='I';const ad={I:'iskele',R:'kayalık',K:'karşı'};
C.forEach(([g,h],i)=>{const y=hamle(d,b,g,h);const ok=typeof y!=='string';if(ok){d=y;b=h;}
  console.log(String(i+1).padStart(2),(g.join('+')+' → '+ad[h]).padEnd(24),ok?'✅':'❌ '+y,ok?'| iskele: '+KIS.filter(x=>d[x]==='I').join(',')+' | kayalık: '+KIS.filter(x=>d[x]==='R').join(',')+' | karşı: '+KIS.filter(x=>d[x]==='K').join(','):'');});
console.log('Herkes karşıda:',KIS.every(x=>d[x]==='K'));
