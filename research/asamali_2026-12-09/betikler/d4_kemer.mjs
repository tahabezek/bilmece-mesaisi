// 179 Gümüş kemer: 8 kişilik eleme, güçlü hep yener. 8! diziliş taranır.
function* perms(a,n=a.length){if(n<=1){yield a.slice();return;}for(let i=0;i<n;i++){yield* perms(a,n-1);const j=n%2?0:i;[a[n-1],a[j]]=[a[j],a[n-1]];}}
let tot=0,finalistIkinci=0,ikinciUcludeDegil=0,ikiMacYetmedi=0;const tekMac={};
for(const p of perms([1,2,3,4,5,6,7,8])){tot++; // p[i]=i. kişinin gücü (8 en güçlü)
  const w=(a,b)=>p[a]>p[b]?a:b,l=(a,b)=>p[a]>p[b]?b:a;
  const q=[w(0,1),w(2,3),w(4,5),w(6,7)],s=[w(q[0],q[1]),w(q[2],q[3])],ch=w(s[0],s[1]),fin=l(s[0],s[1]);
  const ikinci=p.indexOf(7);if(ikinci===fin)finalistIkinci++;
  // şampiyona yenilenler: çeyrekte, yarıda, finalde
  const cQ=[0,2,4,6].map(i=>[i,i+1]).find(pr=>pr.includes(ch));const yenQ=cQ.find(x=>x!==ch);
  const side=s.indexOf(ch);const yenS=l(q[side*2],q[side*2+1]);
  const uclu=[yenQ,yenS,fin];if(!uclu.includes(ikinci))ikinciUcludeDegil++;
  const g=w(w(uclu[0],uclu[1]),uclu[2]);if(g!==ikinci)ikiMacYetmedi++;
}
console.log('diziliş:',tot,'| finalist gerçek ikinci:',finalistIkinci,'('+(100*finalistIkinci/tot).toFixed(1)+'%)','| ikinci, şampiyona yenilen üçlünün dışında:',ikinciUcludeDegil,'| iki ek güreş yanlış sonuç:',ikiMacYetmedi);
// Tek ek güreş yeter mi? Üç adayın (Ç: çeyrekte, Y: yarıda, F: finalde şampiyona yenilen) güç sıralaması serbest mi?
const seen=new Set();for(const p of perms([1,2,3,4,5,6,7,8])){const w=(a,b)=>p[a]>p[b]?a:b,l=(a,b)=>p[a]>p[b]?b:a;const q=[w(0,1),w(2,3),w(4,5),w(6,7)],s=[w(q[0],q[1]),w(q[2],q[3])],ch=w(s[0],s[1]);if(ch!==0||q[1]!==2||s[1]!==4)continue; // sabit sonuç tablosu: 0 şampiyon; 1 çeyrekte, 2 yarıda, 4 finalde ona yenildi
  const o=[1,2,4].sort((a,b)=>p[b]-p[a]).join('>');seen.add(o);}
console.log('Aynı sonuç tablosuyla üçlünün olası güç sıraları:',[...seen].sort().join('  '));
