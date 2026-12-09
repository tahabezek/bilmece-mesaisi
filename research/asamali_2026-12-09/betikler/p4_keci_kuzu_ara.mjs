// İnatçı keçi + uysal kuzu. Avlu WxH. Necmi d yönüne adım atar; kuzu aynı yöne, keçi ters yöne bir adım atar; önü duvarsa yerinde sayar.
// Keçi kapısı: kuzey duvarının ortası (x=mid,y=0 karesine gelince girer). Kuzu kapısı: güney duvarının ortası (x=mid,y=H-1).
// İki canlı aynı kareye gelemez / yer değiştiremez: öyle adım atılamaz.
const W=5,H=5,mid=2;const dirs={K:[0,-1],G:[0,1],D:[1,0],B:[-1,0]};
const inb=(x,y)=>x>=0&&x<W&&y>=0&&y<H;
const GD=[mid,0],LD=[mid,H-1];
function step(s,d){let [nx,ny,gx,gy,lx,ly]=s;const [dx,dy]=dirs[d];const tx=nx+dx,ty=ny+dy;if(!inb(tx,ty))return null;
  let g2=[gx,gy],l2=[lx,ly];
  if(gx>=0){const x=gx-dx,y=gy-dy;if(inb(x,y))g2=[x,y];}
  if(lx>=0){const x=lx+dx,y=ly+dy;if(inb(x,y))l2=[x,y];}
  const ents=[[tx,ty]];if(gx>=0)ents.push(g2);if(lx>=0)ents.push(l2);
  for(let i=0;i<ents.length;i++)for(let j=i+1;j<ents.length;j++)if(ents[i][0]===ents[j][0]&&ents[i][1]===ents[j][1])return null;
  // yer değiştirme (içinden geçme)
  const old=[[nx,ny]];if(gx>=0)old.push([gx,gy]);if(lx>=0)old.push([lx,ly]);
  for(let i=0;i<ents.length;i++)for(let j=0;j<ents.length;j++)if(i!==j&&ents[i][0]===old[j][0]&&ents[i][1]===old[j][1]&&ents[j][0]===old[i][0]&&ents[j][1]===old[i][1])return null;
  if(gx>=0&&g2[0]===GD[0]&&g2[1]===GD[1])g2=[-1,-1];
  if(lx>=0&&l2[0]===LD[0]&&l2[1]===LD[1])l2=[-1,-1];
  return [tx,ty,...g2,...l2];}
function solve(start){const key=s=>s.join(',');const D=new Map([[key(start),0]]),C=new Map([[key(start),1]]),P=new Map();let q=[start],goal=null;
  while(q.length&&!goal){const nq=[];for(const s of q){const d=D.get(key(s)),c=C.get(key(s));
    for(const dn of 'KGDB'){const n=step(s,dn);if(!n)continue;const k=key(n);if(!D.has(k)){D.set(k,d+1);C.set(k,c);P.set(k,[key(s),dn]);nq.push(n);}else if(D.get(k)===d+1)C.set(k,C.get(k)+c);}}
    for(const s of nq)if(s[2]<0&&s[4]<0){goal=s;break;}q=nq;}
  if(!goal)return null;let k=key(goal),path='';while(P.has(k)){const [pk,m]=P.get(k);path=m+path;k=pk;}return {len:path.length,cnt:C.get(key(goal)),path};}
const res=[];
for(let n=0;n<W*H;n++)for(let g=0;g<W*H;g++)for(let l=0;l<W*H;l++){if(n===g||n===l||g===l)continue;
  const s=[n%W,n/W|0,g%W,g/W|0,l%W,l/W|0];if((s[2]===GD[0]&&s[3]===GD[1])||(s[4]===LD[0]&&s[5]===LD[1]))continue;
  const r=solve(s);if(r)res.push({s:s.join(''),...r});}
res.sort((a,b)=>b.len-a.len||a.cnt-b.cnt);console.log('çözülebilir',res.length);res.slice(0,12).forEach(r=>console.log(JSON.stringify(r)));
const h={};res.forEach(r=>h[r.len]=(h[r.len]||0)+1);console.log(h);
// simetrik, akılda kalır başlangıçlar: keçi ve kuzu ortada yan yana, Necmi köşede vb.
for(const s of [[0,4,2,2,2,3],[0,0,1,2,3,2],[2,2,1,2,3,2],[0,2,2,1,2,3],[4,2,2,3,2,1],[2,2,2,3,2,1],[0,4,2,3,2,1],[0,2,2,3,2,1]]){console.log(s.join(''),JSON.stringify(solve(s)));}
