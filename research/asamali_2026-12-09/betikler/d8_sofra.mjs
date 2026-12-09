import {sofra} from './p8_sofra_ara.mjs';
const P=['Dede','Zehra','Elif','Nine','Kerem','Defne'];const I=Object.fromEntries(P.map((p,i)=>[p,i]));
const kus=(a,b,x,y)=>(a===x&&b===y)||(a===y&&b===x);
const yan=(arr,x,y)=>{const n=arr.length,i=arr.indexOf(x);return arr[(i+1)%n]===y||arr[(i+n-1)%n]===y;};
const rules={pair:(a,b)=>kus(a,b,'Zehra','Defne')||kus(a,b,'Kerem','Elif'),all:a=>yan(a,'Elif','Zehra')||yan(a,'Elif','Nine')};
const start=[0,1,2,3,4,5],goal=[0,5,2,3,4,1];
const r=sofra({P,start,goal,rules});console.log('Sofra:',r.len,'değişim,',r.cnt,'en kısa çözüm');r.all.forEach((a,i)=>console.log('#'+(i+1),a.join(' | ')));
for(const x of P.filter(p=>p!=='Zehra'&&p!=='Defne'))console.log(x,'hiç kalkmazsa:',sofra({P,start,goal,rules,sabit:[x]}).ok?'olur':'İMKÂNSIZ');
// Zehra ile Defne doğrudan hiç yer değiştirmeden; kim kaç kez yer değiştiriyor
const say={};r.all[0].forEach(m=>m.split('↔').forEach(p=>say[p]=(say[p]||0)+1));console.log('1. çözümde kişi başı değişim:',JSON.stringify(say));
