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
let probes=0;
function shrink(w,width){
 for(let i=0;i<w.length;i++)for(let j=i+1;j<=Math.min(w.length,i+width);j++){
  probes++;
  const v=w.slice(i,j), rep=D.get(endpoint.get(v)??apply(v));
  if(rep.length<v.length)return w.slice(0,i)+rep+w.slice(j);
 }
 return null;
}
function neighbors(w){
 const seen=new Set();
 for(let i=0;i<w.length;i++)for(let j=i+1;j<=Math.min(w.length,i+H);j++){
  probes++;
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

function direct(w, cap, startWidth){
 let checks=0;
 for(let width=startWidth;width<=w.length;width++)for(let i=0;i+width<=w.length;i++){
  if(checks===cap) return {win:false, probes:checks};
  checks++;
  const v=w.slice(i,i+width);
  if(D.get(endpoint.get(v)??apply(v)).length<width)return {win:true,probes:checks};
 }
 return {win:false,probes:checks};
}

let f=[""], stats={total:0,initialWidth6:0,plateau:0,both:0,directOnly:0,neutralOnly:0,neither:0,neutralExtraProbes:0,directExtraProbes:0};
for(let len=1;len<=13;len++){
 f=f.flatMap(w=>[...alphabet].filter(c=>!w.endsWith(c)).map(c=>w+c));
 if(len<7)continue;
 for(const w of f){
  if(D.get(apply(w)).length===w.length)continue;
  stats.total++;
  probes=0;
  if(shrink(w,H)){stats.initialWidth6++;continue;}
  const init=probes;
  probes=0;
  const t=test(w,2), extra=probes-init;
  const b=direct(w,extra,H+1), a=Boolean(t.out);
  stats.plateau++;stats.neutralExtraProbes+=extra;stats.directExtraProbes+=b.probes;
  stats[a?(b.win?"both":"neutralOnly"):(b.win?"directOnly":"neither")]++;
 }
}
assert.equal(stats.total,19065);
assert.equal(stats.plateau,1581);
console.log(JSON.stringify(stats,null,2));
