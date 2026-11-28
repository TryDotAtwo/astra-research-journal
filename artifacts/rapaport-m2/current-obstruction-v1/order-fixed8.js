function build(n,mode,A,B){
const m=n-1,fac=new Int32Array(n);fac[0]=1;
for(let i=1;i<n;i++)fac[i]=i*fac[i-1];
const pop=new Uint8Array(1<<n);for(let i=1;i<pop.length;i++)pop[i]=pop[i>>1]+(i&1);
const stateCount=fac[n-1]*n, orbits=fac[n-1]/2,hcount=stateCount/2;
const lookup=new Int32Array(fac[n-1]), canon=new Uint8Array(orbits*n), x=new Int32Array(hcount);
let u=0;
const p=new Int32Array(n);
function enumTail(pos,used,rank){
 if(pos===n){if(p[1]<p[m]){lookup[rank]=u;canon.set(p,u*n);u++;}return;}
 let c=0;
 for(let v=1;v<n;v++)if(!(used&(1<<v))){p[pos]=v;enumTail(pos+1,used|(1<<v),rank+c*fac[m-pos]);c++;}
}
enumTail(1,1,0);
if(u!==orbits)throw Error("orbits");
const mod=(v)=>v<0?v+n:v>=n?v-n:v;
const f=new Float64Array(stateCount);
for(let a=0;a<orbits;a++){
 const off=a*n;
 let t1=0,t2=0;for(let j=0;j<n;j++){if(canon[off+j]===A)t1=j;if(canon[off+j]===B)t2=j;}
 const d=Math.abs(t1-t2);const centered=Math.min(d,n-d)-n*n/(4*(n-1));
 for(let j=0;j<n;j++){
  for(let k=0;k<n;k++)p[k]=canon[off+mod(k+j)];
  [p[0],p[1]]=[p[1],p[0]];
  const k=p.indexOf(0),s=p[mod(k+1)]<p[mod(k-1)]?1:-1;
  let rank=0,availability=(1<<n)-2;
  for(let b=1;b<n;b++){const v=p[mod(k+s*b)];rank+=pop[availability&((1<<v)-1)]*fac[m-b];availability^=1<<v;}
  const j2=s===1?mod(-k):mod(k-1),par=s===1?0:1;
  x[off+j]=(lookup[rank]*n+j2)*2+par;
  f[2*(off+j)]=centered;f[2*(off+j)+1]=centered;
 }
}
for(let h=0;h<hcount;h++){if((x[x[h]>>1]^ (x[h]&1))!==2*h)throw Error("X involution");}
const sg=new Int8Array(hcount), w=new Int8Array(stateCount), pattern=mode==="adjacent"?[1,0,3,2]:[2,3,0,1];
for(let h=0;h<hcount;h++){
 if(sg[h])continue;let v=h;
 do{
  const y=x[v]>>1,i=y%n;
  if(sg[v]||sg[y])throw Error("component");
  sg[v]=1;sg[y]=-1;
  v=i>=n-n%4?y+(i^1)-i:y+pattern[i%4]-(i%4);
 }while(v!==h);
}
let min=32;
for(let a=0;a<orbits;a++){let cur=0;
 for(let j=0;j<2*n;j++){const i=2*a*n+j;cur-=sg[i>>1];w[i]=cur;min=Math.min(min,8-Math.abs(cur));}
 if(cur)throw Error("balance");
}
return {n,mode,N:stateCount,orbits,sg,w,x,f,min};}

const n=8,S=1048576,T=320;
const pairs=[];
for(let a=1;a<n;a++)for(let b=a+1;b<n;b++)if(a!==1||b!==2)pairs.push([a,b]);
const fs=pairs.map(([a,b])=>Int8Array.from(build(n,'adjacent',a,b).f,v=>Math.round(v*7)));
const G=fs.map(f=>fs.map(x=>x.reduce((s,v,i)=>s+v*f[i],0)));
function dot(x,y){let t=0;for(let i=0;i<x.length;i++) t+=x[i]*y[i];return t;}
function iterate(k,f){
 const {N,orbits,w,sg,x}=k;let y=new Int32Array(N),z=new Int32Array(N);const width=2*n;
 for(let t=0;t<T;t++){
  for(let a=0;a<orbits;a++){const base=a*width,end=base+width-1;
   for(let i=base;i<=end;i++){
    const p=i===base?end:i-1,q=i===end?base:i+1;
    const A=32*S*f[i]+(8+w[i])*y[q]+(8-w[p])*y[p]+(8+sg[i>>1])*y[x[i>>1]^(i&1)]+8*y[i];
    z[i]=A>=0?Math.floor((A+17)/34):-Math.floor((-A+17)/34);
   }
  }
  [z,y]=[y,z];
 }
 return y;
}
console.log(JSON.stringify({G,N:fs[0].length,S,T}));
for(const mode of ['adjacent','crossing']){
 const k=build(n,mode,1,2);
 const R=fs.map(f=>{let y=iterate(k,f);return fs.map(x=>dot(x,y));});
 console.log(JSON.stringify({mode,R}));
}
