import {mujde} from './p5_mujde_ara.mjs';
// 185 Müjde zinciri. 0 Nine, 1 Dede, 2 Zehra, 3 Rıza Dayı, 4 Ayten Teyze, 5 Gülten Hanım, 6 Sevim Hala
const ad=['Nine','Dede','Zehra','Rıza','Ayten','Gülten','Sevim'];
const cfg={n:7,fwd:{4:0,5:4,6:4,2:3,0:1},blocked:[3],direct:[0],before:[[1,0],[5,2]],notfrom:[]};
const s=mujde(cfg);console.log('Geçerli arama sırası sayısı:',s.length);s.forEach(x=>console.log('  ',x.map(i=>ad[i]).join(' → ')));
// Kerem'in arayabileceği 6 kişinin bütün sıralarından kaçı tutuyor (gereksiz aramalar hariç tutulmadan kaba sayım)
const tek=k=>mujde({...cfg,...k}).length;console.log('Dede şartı olmasa:',tek({before:[[5,2]]}),'| Nine şartı olmasa:',tek({direct:[]}),'| Gülten şartı olmasa:',tek({before:[[1,0]]}));
