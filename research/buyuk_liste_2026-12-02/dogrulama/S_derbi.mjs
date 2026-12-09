// S — Derbi iddiası. Sonuçlar: GS kazanır, berabere, FB kazanır.
// Taraftar yalnız kendi takımı lehine iddiaya girer. Necmi her taraftarla bir çay
// iddiası kurar; taraftarın tarafı iki biçimde olabilir:
//   "kazanır"  (beraberlikte taraftar kaybeder)  ya da
//   "kaybetmez" (beraberlikte taraftar kazanır).
// Necmi her iddiada karşı tarafı tutar. 4 kombinasyonun hepsi denenir.
const sonuclar = ['GS kazandı', 'berabere', 'FB kazandı'];
const taraftarKazanir = { GS: { kazanir: s => s === 0, kaybetmez: s => s !== 2 },
                          FB: { kazanir: s => s === 2, kaybetmez: s => s !== 0 } };
for (const dGS of ['kazanir', 'kaybetmez']) for (const dFB of ['kazanir', 'kaybetmez']) {
  const net = sonuclar.map((_, s) =>
    (taraftarKazanir.GS[dGS](s) ? -1 : 1) + (taraftarKazanir.FB[dFB](s) ? -1 : 1));
  const hicKaybetmez = net.every(x => x >= 0), bazenKazanir = net.some(x => x > 0);
  console.log(`Defne(GS) "${dGS}", Kerem(FB) "${dFB}" -> Necmi'nin net çayı: ${net.map((x,i)=>sonuclar[i]+': '+(x>0?'+':'')+x).join(', ')}`
    + (hicKaybetmez && bazenKazanir ? '   <== HİÇ KAYBETMEZ, BAZEN KAZANIR' : ''));
}
// Karşılaştırma: beraberliğin "iade" sayıldığı sıradan iddia (biri GS, biri FB, Necmi tersini tutar)
console.log('\nBeraberlikte iddia bozulursa: GS kazandı 0, berabere 0, FB kazandı 0 -> Necmi zarar etmez ama hiç kazanmaz da.');
