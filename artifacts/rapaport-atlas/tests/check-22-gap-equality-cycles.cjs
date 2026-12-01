// Run with Node.js. Travel is on a lifted port line; swaps are on floor(h/2).
"use strict";
const assert = require("node:assert/strict");
let n, labels, used;
const ports=[1];
function step(h, q, visit) {
  const b = Math.floor(q / 2);
  if (b === Math.floor(h / 2)) return;
  const j = (b%n+n)%n, next=(j+1)%n;
  const a=labels[j], c=labels[next];
  const key=n*Math.min(a,c)+Math.max(a,c);
  if (used[key]) return;
  used[key]=1; labels[j]=c; labels[next]=a;
  ports.push(q); visit(q); ports.pop();
  labels[j]=a; labels[next]=c; used[key]=0;
}


function test(size,gaps,cap){
n=size; labels=Array.from({length:n},(_,i)=>i);
used=new Uint8Array(n*n);used[1]=1;labels[0]=1;labels[1]=0;
let visited=0, count=0; const result=[];
const patterns=[[37,39,37],[37,38,38,38]];
const ext=patterns.map(p=>Array(p.length).fill(0));
function extend(h,p,i){
 ext[p][i]++;
 if(i+1===patterns[p].length)return;
 const g=Math.abs(ports[i+1]-ports[i])+patterns[p][i+1]-patterns[p][i];
 if(g<1)return;
 for(const sign of [-1,1])step(h,h+sign*g,q=>extend(q,p,i+1));
}
function walk(h,k,budget){
 visited++;
 if(!k){count++;if(gaps===22&&cap===37)for(let p=0;p<patterns.length;p++)extend(h,p,0);return}
 const lower=Math.max(0,Math.ceil((3*(k-1)-2)/2));
 for(let g=1;g<=budget-lower;g++)for(const sign of [-1,1])step(h,h+sign*g,q=>walk(q,k-1,budget-g));
}
walk(1,gaps,cap);return {size,gaps,cap,visited,count,ext};
}
for(let n=15;n<=21;n++){
 const result=test(n,22,37);
 assert.deepEqual(result.ext,[[1394688,817152,0],[1394688,278528,81920,0]]);
 console.log(result);
}const forbidden=["000","001","100","0101","1010","0020","0200","0110","020","0111","1110"];
const suffixes=[""];
for(const s of suffixes) for(const d of [0,1,2,3]) {
  const x=s+d;
  if(forbidden.some(p=>x.endsWith(p))) continue;
  const t=x.slice(-3);
  if(!suffixes.includes(t)) suffixes.push(t);
}
const edges=[];
for(const s of suffixes) for(const d of [0,1,2,3]) {
 const x=s+d;
 if(!forbidden.some(p=>x.endsWith(p))) edges.push([s,x.slice(-3),7*d-6]);
}
const h=new Map(suffixes.map(s=>[s,0]));
for(let i=0;i<suffixes.length;i++)
 for(const [s,t,w] of edges) h.set(t,Math.min(h.get(t),h.get(s)+w));
assert.equal(edges.length,303);
assert.equal(h.get(""),0);
assert.equal(Math.min(...h.values()),-12);
for(const [s,t,w] of edges) assert.ok(w>=h.get(t)-h.get(s));
console.log({vertices:suffixes.length,edges:edges.length,minPotential:Math.min(...h.values())});
