// 184 Altı vana: iki çıkışta eşleştirme. Her vana her inişte kapalı(0)/kısık(1)/açık(2).
const say=(n,k,trips)=>{let c=0;const kod=Array(n).fill(0);const rec=i=>{if(i===n){if(new Set(kod).size===n)c++;return;}for(let v=0;v<k**trips;v++){kod[i]=v;rec(i+1);}};rec(0);return c;};
console.log('6 vana, 2 çıkış, yalnız açık/kapalı → ayırt eden plan sayısı:',say(6,2,2));
console.log('6 vana, 2 çıkış, açık/kısık/kapalı → ayırt eden plan sayısı:',say(6,3,2));
console.log('6 vana, 3 çıkış, yalnız açık/kapalı → ayırt eden plan sayısı:',say(6,2,3));
