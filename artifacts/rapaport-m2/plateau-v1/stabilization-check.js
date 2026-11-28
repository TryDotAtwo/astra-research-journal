"use strict";
const assert=require('node:assert/strict');
const W='SKSKSKIKSKSKS', V='KSKSKIKSKSK';
const path=[W,'KSKSKSIKSKSKS','KSKSKSISKSKSK',V];
const changes=[[0,6,'KSKSKS'],[7,13,'SKSKSK'],[5,11,'IKSK']];
const result=[];
for(let n=8;n<=30;n++){
 const e=Array.from({length:n},(_,i)=>i);
 function apply(word){let a=e.slice();for(const c of word){
  for(let i=c==='K'?1:0;i+1<n;i+=2){[a[i],a[i+1]]=[a[i+1],a[i]];if(c==='S')break;}
 }return a.join(',');}
 let words=[''];const d=new Map([[apply(''),0]]);
 for(let k=1;k<=10;k++){words=words.flatMap(z=>[...'IKS'].filter(c=>!z.endsWith(c)).map(c=>z+c));
  for(const z of words){const s=apply(z);if(!d.has(s))d.set(s,k);}
 }
 assert.equal(apply(W),apply(V));assert(!d.has(apply(W)));
 for(let i=0;i<W.length;i++)for(let j=i+1;j<=Math.min(W.length,i+10);j++)
  assert.equal(d.get(apply(W.slice(i,j))),j-i);
 for(let i=0;i<3;i++){
  const [a,b,ins]=changes[i], x=path[i], y=path[i+1];
  assert.equal(apply(x.slice(a,b)),apply(ins));
  assert.equal(x.slice(0,a)+ins+x.slice(b),y);
 }
 result.push({n,distinctRadius10:d.size,strictWidth10:'none',shortest:11});
}
console.log(JSON.stringify(result));
