// node paired-exposure-critical-path.mjs
import assert from "node:assert/strict";
let seed=9971;
const rnd=n=>Math.floor(((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32)*n);
const mod=(a,p)=>(a%p+p)%p;
let comparisons=0;
for(let t=0;t<2500;t++){
  const n=3+rnd(15),m=1+rnd(18),x=rnd(8*n)-4*n,ev=[];
  for(let i=0;i<m;i++){
    const b=rnd(n);
    const ps=ev.flatMap((v,j)=>[0,1,n-1].includes(mod(b-v.b,n))&&rnd(3)===0?[j]:[]);
    ev.push({b,ps});
  }
  for(const sign of [1,-1]){
    const k=sign>0?0:-1,y=sign*x+k;
    const labels=ev.map(v=>sign>0?v.b:mod(-v.b-1,n)),dist=[],fine=[];
    for(let i=0;i<m;i++){
      const {b,ps}=ev[i];
      dist[i]=Math.max(mod(labels[i]-Math.floor(y/2),n),...ps.map(j=>dist[j]+mod(labels[i]-labels[j],n)));
      const prev=Math.max(0,...ps.map(j=>fine[j]));
      fine[i]=prev+Math.min(mod(sign*2*b+k-y-prev,2*n),mod(sign*(2*b+1)+k-y-prev,2*n));
      assert.equal(Math.max(0,2*dist[i]-mod(y,2)),fine[i]);
      comparisons++;
    }
  }
}
assert.equal(comparisons,48014);
console.log("2,500 DAGs; 48,014 event/direction comparisons");
