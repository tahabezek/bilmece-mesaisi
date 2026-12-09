// P — İkizler: Ece hafta içi, Kaan hafta sonu hep yalan söylüyor; öbür günler doğru.
// Aynı gün Ece: "Yarın pazar."   Kaan: "Yarın hafta sonu."
const G = ['pazartesi', 'salı', 'çarşamba', 'perşembe', 'cuma', 'cumartesi', 'pazar'];
const hs = d => d === 5 || d === 6;
const cozum = [];
for (let d = 0; d < 7; d++) {
  const yarin = (d + 1) % 7;
  const ece = yarin === 6, kaan = hs(yarin);
  const eceDogru = hs(d), kaanDogru = !hs(d);
  if (ece === eceDogru && kaan === kaanDogru) cozum.push(G[d]);
}
console.log('Taranan gün: 7');
console.log('Çözüm sayısı:', cozum.length);
cozum.forEach(g => console.log('  ', g));
