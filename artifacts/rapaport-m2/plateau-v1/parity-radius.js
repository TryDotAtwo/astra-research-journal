'use strict';
const assert=require('node:assert/strict');
const L=18;
function census(n,maxLen){
 const id=String.fromCharCode(...Array.from({length:n},(_,i)=>i+33));
 function apply(s,c){
  let a=s.split('');
  for(let i=c==='K'?1:0;i+1<n;i+=2){[a[i],a[i+1]]=[a[i+1],a[i]];if(c==='S')break;}
  return a.join('');
 }
 const seen=new Set([id]);let f=[id], out=[1];
 for(let d=1;d<=maxLen;d++){
  const next=[];
  for(const s of f)for(const c of 'IKS'){
   const v=apply(s,c);if(!seen.has(v)){seen.add(v);next.push(v);}
  }
  f=next;out.push(seen.size);
 }
 return {out, states:seen};
}

const ns=[39,40,41,42];
const stats=ns.map(n=>census(n,L));
for(const x of stats)assert.deepEqual(x.out,stats[0].out);
const id=n=>String.fromCharCode(...Array.from({length:n},(_,i)=>i+33));
function step(s,c){
 let a=s.split('');
 for(let i=c==='K'?1:0;i+1<s.length;i+=2){[a[i],a[i+1]]=[a[i+1],a[i]];if(c==='S')break;}
 return a.join('');
}
for(const n of ns.slice(1)){
 const fwd=new Map([[id(ns[0]),id(n)]]),rev=new Map([[id(n),id(ns[0])]]);
 let q=[[id(ns[0]),id(n),0]],probes=0;
 for(let k=0;k<q.length;k++){
  const [a,b,d]=q[k];if(d===L)continue;
  for(const c of 'IKS'){
   const u=step(a,c),v=step(b,c);probes++;
   if(fwd.has(u)){assert.equal(fwd.get(u),v);assert.equal(rev.get(v),u);}
   else{assert(!rev.has(v));fwd.set(u,v);rev.set(v,u);q.push([u,v,d+1]);}
  }
 }
 assert.equal(fwd.size,13113);assert.equal(probes,26643);
}
console.log(JSON.stringify({L,ns,transitionsPerComparison:26643,rows:stats[0].out.map((entries,l)=>({l,entries,freeReduced:3*2**l-2}))},null,2));
