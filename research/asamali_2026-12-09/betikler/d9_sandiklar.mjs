// 183 Nine'nin sandıkları: anahtarların yeri için bütün olasılıklar taranır.
const S=['Ceviz','Bakır','Sedef','Hasır','Yeşil','Demir'];const [C,B,Sd,H,Y,D]=[0,1,2,3,4,5];
const uygun=[];const f=Array(6).fill(0);
const rec=i=>{if(i===6){const ic=k=>f.map((x,j)=>x===k?j:-1).filter(j=>j>=0); // k sandığının içindeki anahtarlar
    if(f.some((x,j)=>x===j))return;                      // hiçbir anahtar kendi sandığında değil
    if(ic(D).length||ic(H).length)return;                 // demir ve hasır boş
    if(!(ic(B).length===2&&f[H]===B))return;              // bakırda iki anahtar, biri hasırın
    if(!(ic(Y).length===1&&f[D]===Y))return;              // yeşilde tek anahtar: demirin
    if(!(f[C]===Sd&&f[Sd]===B))return;                    // cevizin anahtarı sedefte, sedefinki bakırda
    uygun.push(f.slice());return;}
  for(let v=0;v<6;v++){f[i]=v;rec(i+1);}};rec(0);
const acilan=(f,kir)=>{const a=new Set([kir]);let ch=true;while(ch){ch=false;for(let x=0;x<6;x++)if(!a.has(x)&&a.has(f[x])){a.add(x);ch=true;}}return a.size;};
console.log('Şartlara uyan diziliş sayısı:',uygun.length);
for(const g of uygun){console.log(g.map((x,j)=>S[j]+'ın anahtarı '+S[x]+'te').join('; '),' → hepsini açan kırılacak sandık:',S.filter((_,k)=>acilan(g,k)===6).join(', '));}
console.log('Her olasılıkta işe yarayan:',S.filter((_,k)=>uygun.every(g=>acilan(g,k)===6)).join(', '));
