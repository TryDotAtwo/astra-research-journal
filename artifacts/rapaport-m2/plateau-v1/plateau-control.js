"use strict";
const assert=require("node:assert/strict");
const N=8, H=6, alphabet="IKS", identity="01234567";
function move(w,c) {
 const p=w.split("");
 for(let i=c==="K"?1:0;i+1<N;i+=2) {
  [p[i],p[i+1]]=[p[i+1],p[i]];
  if(c==="S")break;
 }
 return p.join("");
}
const apply=(w)=>[...w].reduce(move,identity);
const D=new Map([[identity,""]]), todo=[identity];
for(let head=0;head<todo.length;head++)for(const c of alphabet){
 const s=move(todo[head],c);
 if(!D.has(s)){D.set(s,D.get(todo[head])+c);todo.push(s);}
}
assert.equal(D.size,40320);
const geo=new Map(); let previous=[""];
const endpoint=new Map([["",identity]]);
for(let len=1;len<=H;len++){
 previous=previous.flatMap(w=>[...alphabet].filter(c=>!w.endsWith(c)).map(c=>w+c));
 for(const w of previous){
  const s=apply(w);endpoint.set(w,s);
  if(D.get(s).length!==len)continue;
  if(!geo.has(s))geo.set(s,[]);
  geo.get(s).push(w);
 }
}
function shrink(w,width){
 for(let i=0;i<w.length;i++)for(let j=i+1;j<=Math.min(w.length,i+width);j++){
  const v=w.slice(i,j), rep=D.get(endpoint.get(v)??apply(v));
  if(rep.length<v.length)return w.slice(0,i)+rep+w.slice(j);
 }
 return null;
}
function neighbors(w){
 const seen=new Set();
 for(let i=0;i<w.length;i++)for(let j=i+1;j<=Math.min(w.length,i+H);j++){
  const v=w.slice(i,j), s=endpoint.get(v);
  if(s===undefined||D.get(s).length!==v.length)continue;
  for(const a of geo.get(s)??[])if(a!==v)seen.add(w.slice(0,i)+a+w.slice(j));
 }
 return [...seen];
}
function test(w,depth){
 const seen=new Set([w]);let frontier=[w];
 for(let d=0;d<=depth;d++){
  let next=[];
  for(const v of frontier){
   const out=shrink(v,H);
   if(out!==null){
    assert.equal(apply(out),apply(w));assert(out.length<w.length);
    return {out,depth:d,visited:seen.size};
   }
   if(d<depth)for(const u of neighbors(v))if(!seen.has(u)){seen.add(u);next.push(u);}
  }
  frontier=next;
 }
 return {out:null,depth:null,visited:seen.size};
}
const synthetic="SIKSKSKIS", result=test(synthetic,2);
assert.equal(test(synthetic,1).out,null);
assert.equal(result.depth,2);assert.equal(D.get(apply(synthetic)).length,7);
assert.equal(shrink("KIKSKIKSK",8),null);
assert.equal(shrink("KIKSKIKSK",9),"SKIKSKI");
let count=0, candidates=0, first=[0,0,0,0], extras={d8:0,d10:0}, visited=0, f=[""];
for(let len=1;len<=13;len++){
 f=f.flatMap(w=>[...alphabet].filter(c=>!w.endsWith(c)).map(c=>w+c));
 if(len<7)continue;
 for(const w of f){
  count++;
  if(D.get(apply(w)).length===w.length)continue;
  candidates++;
  const s=test(w,2);first[s.depth??3]++;visited+=s.visited;
  if(s.depth!==null&&s.depth>0){if(!shrink(w,8))extras.d8++;if(!shrink(w,10)){extras.d10++; extras.witness={w,shorter:s.out,depth:s.depth,endpoint:apply(w)};}}
 }
}
console.log(JSON.stringify({states:D.size,freeReducedWords:count,nonGeodesic:candidates,firstStrictShorteningByNeutralDepth:{zero:first[0],one:first[1],two:first[2],none:first[3]},neutralWinsMissedByWiderStrict:extras,visited,synthetic:result},null,2));
