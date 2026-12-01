// Run with Node.js. See ../../../notes/2026-12-01/1314.md for the proof of completeness.
import {readFileSync} from "node:fs";
const fixture=readFileSync(new URL("./reproduce-row-1109-jump-witness.mjs",import.meta.url),"utf8");

const p=JSON.parse(fixture.match(/initial=(\[[\d,]+\])/)[1]), word=fixture.match(/const word="([IKS]+)"/)[1];
const n=p.length,N=2*n,id=Array.from({length:n},(_,i)=>i);
if(n!==30||word.length!==407||[...p].sort((a,b)=>a-b).join()!==id.join())throw Error("unexpected fixture");
const match=o=>{const x=id.slice();for(let i=o;i+1<n;i+=2)[x[i],x[i+1]]=[x[i+1],x[i]];return x;};
const I=match(0),K=match(1),G={I,K,S:[1,0,...id.slice(2)]},frames=[id];
if([...word].reduce((a,c)=>G[c].map(i=>a[i]),p).join()!==id.join())throw Error("witness replay");
for(let j=0;j<N-1;j++)frames.push((j%2?K:I).map(i=>frames[j][i]));
const ring=[0],idx=[];while(ring.length<n)ring.push(frames[2][ring.at(-1)]);
ring.forEach((v,i)=>idx[v]=i);
const edge=a=>a.slice().sort((x,y)=>x-y).join();
for(let j=0;j<N;j++)if(edge(frames[j].slice(0,2))!==edge([ring[j>>1],ring[((j>>1)+1)%n]]))throw Error("head phase convention");
const dist=(a,b)=>Math.min(Math.abs(a-b),N-Math.abs(a-b));
const cap=309, phases=[];
for(let h=0;h<N;h++){
  const r=ring.map((x,i)=>(idx[frames[h][p[x]]]-i+n)%n), k=r.reduce((x,y)=>x+y)/n;
  const order=id.slice().sort((i,j)=>r[j]-r[i]), cutoff=[r[order[k-1]],r[order[k]]];
  for(let t=0;t<k;t++)r[order[t]]-=n;
  const Q=id.map(i=>i+r[i]);let C=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)C+=Math.abs(Math.floor((Q[j]-Q[i])/n));
  let m=Math.max(dist(0,h),Math.ceil((3*C-5)/2));m+=(m-h)&1;
  if(m+C<=cap)phases.push({h,Q,k,cutoff,C});
}
if(phases.map(x=>x.h).join()!=="14,53")throw Error("uncertified set of exits");
const forbidden=["111","11211","112121"], memo=new Map();
function next(s,g){const x=s+Math.min(g,3);return forbidden.some(f=>x.endsWith(f))?null:x.slice(-5);}
function floor(k,s){
  if(k===0)return 0;
  const key=k+"|"+s;if(memo.has(key))return memo.get(key);
  let v=Infinity;
  for(let j=1;j<=3;j++){const t=next(s,j);if(t!==null)v=Math.min(v,j+floor(k-1,t));}
  memo.set(key,v);return v;
}
const out=[];
for(const {h,Q,C,k,cutoff} of phases){
  if(C!==123||cutoff[0]<=cutoff[1]||C+2+Math.ceil((3*(C+2)-5)/2)<=cap)throw Error("minimum swap count not forced");
  let rem=cap-C;rem-=(rem-h)&1;const seen=new Set();let visits=0;
  function found(P,x,m,b,s,prev){
    if(b<dist(x,h)||floor(m-(prev<0?1:0),s)>b)return false;
    if(m===0)return P.every((v,i)=>i===v);
    const key=[P.join(),x,m,b,s,prev].join("|");
    if(seen.has(key))return false;
    seen.add(key);visits++;
    for(let i=0;i<n;i++){
      if(i===prev)continue;
      const j=(i+1)%n,v=P[j]+(j===0?n:0);
      if(P[i]<=v)continue;
      const R=P.slice();R[i]=v;R[j]=P[i]-(j===0?n:0);
      for(const y of [2*i,2*i+1]){
        const gap=dist(x,y),t=prev<0?s:next(s,gap);
        if(t!==null&&gap<=b&&found(R,y,m-1,b-gap,t,i))return true;
      }
    }
    return false;
  }
  if(found(Q,0,C,rem,"",-1))throw Error("found word at cap "+cap);
  out.push({h,C,k,cutoff,rem,visits});
}

console.log(JSON.stringify({lower:310,upper:407,exits:out}));
