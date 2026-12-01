// Usage: node check-row-1109-paid-budget.mjs [cap; default 317]
// Exit without a certificate if any search reaches its node limit.
import {readFileSync} from "node:fs";
const fixture=readFileSync(new URL("./reproduce-row-1109-jump-witness.mjs",import.meta.url),"utf8");
const cap=Number(process.argv[2]??317);
if(!Number.isSafeInteger(cap)||cap<0)throw Error("invalid cap");

const p=JSON.parse(fixture.match(/initial=(\[[\d,]+\])/)[1]), word=fixture.match(/const word="([IKS]+)"/)[1],n=p.length,N=2*n,id=Array.from({length:n},(_,i)=>i);
const match=o=>{const x=id.slice();for(let i=o;i+1<n;i+=2)[x[i],x[i+1]]=[x[i+1],x[i]];return x;};
const I=match(0),K=match(1),G={I,K,S:[1,0,...id.slice(2)]},frames=[id];
if([...word].reduce((a,c)=>G[c].map(i=>a[i]),p).join()!==id.join())throw Error("witness replay");
for(let j=0;j<N-1;j++)frames.push((j%2?K:I).map(i=>frames[j][i]));
const ring=[0],idx=[];while(ring.length<n)ring.push(frames[2][ring.at(-1)]);
ring.forEach((v,i)=>idx[v]=i);
const edge=a=>a.slice().sort((x,y)=>x-y).join();
for(let j=0;j<N;j++)if(edge(frames[j].slice(0,2))!==edge([ring[j>>1],ring[((j>>1)+1)%n]]))throw Error("head phase convention");
const dist=(a,b)=>Math.min(Math.abs(a-b),N-Math.abs(a-b));
const forbidden=["111","11211","112121"], memo=new Map(),cmemo=new Map();
const pref=[...new Set(forbidden.flatMap(f=>Array.from({length:f.length},(_,i)=>f.slice(0,i))))].sort((a,b)=>b.length-a.length);const tab=new Map(pref.map(s=>[s,[1,2,3].map(g=>{const x=s+g;return forbidden.some(f=>x.endsWith(f))?null:pref.find(p=>x.endsWith(p));})]));function next(s,g){return tab.get(s)[Math.min(g,3)-1];}
function floor(k,s){
 if(k===0)return 0;
 const key=k+"|"+s;if(memo.has(key))return memo.get(key);
 let v=Infinity;for(let j=1;j<=3;j++){const t=next(s,j);if(t!==null)v=Math.min(v,j+floor(k-1,t));}
 memo.set(key,v);return v;
}
function exchanges(P){
 const key=P.join();if(cmemo.has(key))return cmemo.get(key);
 const r=P.map((x,i)=>(x-i+n)%n), k=r.reduce((x,y)=>x+y)/n, order=id.slice().sort((i,j)=>r[j]-r[i]);
 for(let t=0;t<k;t++)r[order[t]]-=n;
 let c=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)c+=Math.abs(Math.floor((j+r[j]-i-r[i])/n));
 cmemo.set(key,c);return c;
}
const out=[];
for(let h=0;h<N;h++){
 const P0=ring.map(x=>idx[frames[h][p[x]]]), C=exchanges(P0);
 for(let m=C;m<=cap;m+=2){
  let b=cap-m;b-=(b-h)&1;if(b<Math.max(dist(0,h),Math.ceil((3*m-5)/2),0))break;
  const seen=new Map();let visits=0;
  function found(P,x,m,b,s,prev){
   if(b<dist(x,h)||floor(Math.max(0,m-(prev<0?1:0)),s)>b)return false;
   if(m===0)return P.every((v,i)=>i===v);
   const key=[P.join(),x,m,s,prev].join("|");
   if((seen.get(key)??-1)>=b)return false;
   seen.set(key,b); visits++;if(visits>250000)throw Error("node cap");
   if(exchanges(P)>m)return false;
   for(let i=0;i<n;i++){
    if(i===prev)continue;
    const j=(i+1)%n;
    for(const y of [2*i,2*i+1]){
     const gap=dist(x,y),t=prev<0?s:next(s,gap);
     if(t===null||gap>b||floor(m-1,t)>b-gap)continue;
     const R=P.slice();[R[i],R[j]]=[R[j],R[i]];
     if(found(R,y,m-1,b-gap,t,i))return true;
    }
   }
   return false;
  }
  out.push({h,min:C,m,b,witness:found(P0,0,m,b,"",-1),visits});
 }
}

console.log(JSON.stringify({cap,completeExclusion:out.every(x=>!x.witness),branches:out}));
