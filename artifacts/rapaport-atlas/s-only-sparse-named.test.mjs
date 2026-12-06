import assert from "node:assert/strict";
import {fixedSparseSOnly as fixed,sparseSOnlyDistance as free,sparseSOnlyDistanceByScan as scan} from "./s-only-sparse-named.mjs";
let fixedCases=0, freeCases=0;
for(let n=3;n<=7;n++)for(let mask=1;mask<(1<<n);mask++){
  const xs=Array.from({length:n},(_,i)=>i).filter(i=>mask>>i&1), key=x=>x.join(",");
  const queue=[xs], dist=new Map([[key(xs),0]]);
  for(let i=0;i<queue.length;i++){
    const cur=queue[i], d=dist.get(key(cur));
    for(let a=0;a<n;a++){
      const b=(a+1)%n, z=cur.map(v=>v===a?b:v===b?a:v), k=key(z);
      if(!dist.has(k)){dist.set(k,d+1);queue.push(z);}
    }
  }
  for(let j=0;j<queue.length;j++){
    const z=queue[j], pairs=xs.map((x,i)=>[x,z[i]]);
    assert.equal(fixed(n,pairs).cost,dist.get(key(z)));
    fixedCases++;
    if(j%31===0){
      let m=Infinity;
      for(const sign of [1,-1])for(let a=0;a<n;a++)
        m=Math.min(m,dist.get(key(z.map(v=>(sign*v+a+n)%n))));
      assert.equal(free(n,pairs).cost,m);
      freeCases++;
    }
  }
}
assert.equal(fixedCases,146033);
assert.equal(freeCases,4830);
console.log({fixedCases,freeCases});

let seed=120623, frameCases=0, frameCount=0;
const rand=m=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%m;};
function unique(n,r){const s=new Set();while(s.size<r)s.add(rand(n));return [...s];}
for(let n=3;n<=88;n++)for(let j=0;j<14;j++){
  const r=1+rand(Math.min(n,9)),x=unique(n,r),z=j%3===0?x.map(i=>(i+3)%n):unique(n,r);
  const p=x.map((i,k)=>[i,z[k]]);
  assert.equal(free(n,p).cost,scan(n,p).cost);
  frameCases++;frameCount+=2*n;
}
assert.equal(frameCases,1204);assert.equal(frameCount,109564);
const n=1000000001,m=(n-1)/2,nearLast=[m+2,m,m+1];
assert.equal(free(n,nearLast.map(v=>[v,2*v%n])).cost,2);
console.log({frameCases,frameCount,billionSiteControl:2});
