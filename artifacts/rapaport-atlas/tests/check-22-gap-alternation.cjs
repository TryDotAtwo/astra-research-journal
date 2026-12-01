// Run with Node.js. Travel is on a lifted port line; swaps are on floor(h/2).
"use strict";
const assert = require("node:assert/strict");
const labels = Array.from({length: 97}, (_, i) => i);
const used = new Uint8Array(97 * 97);
const ports = [1];
const j0=48;
used[97*j0+j0+1]=1;
[labels[j0],labels[j0+1]]=[labels[j0+1],labels[j0]];
function step(h, q, visit) {
  const b = Math.floor(q / 2);
  if (b === Math.floor(h / 2)) return;
  const j = b+j0;
  const a=labels[j], c=labels[j+1];
  const key=97*Math.min(a,c)+Math.max(a,c);
  if (used[key]) return;
  used[key]=1; labels[j]=c; labels[j+1]=a;
  ports.push(q); visit(q); ports.pop();
  labels[j]=a; labels[j+1]=c; used[key]=0;
}

const ext=Array(4).fill(0);
let best=0;
function repeat(h,k) {
  best=Math.max(best,k); ext[k]++;
  if(k===3) return;
  const prev=[37,38][k%2], next=[37,38][(k+1)%2];
  const g=Math.abs(ports[k+1]-ports[k])+next-prev;
  if(g<1)return;
  for(const sign of [-1,1])step(h,h+sign*g,q=>repeat(q,k+1));
}
function walk(h,k,budget){
 if(!k){repeat(h,0);return}
 const lower=Math.max(0,Math.ceil((3*(k-1)-2)/2));
 for(let g=1;g<=budget-lower;g++)for(const sign of [-1,1])step(h,h+sign*g,q=>walk(q,k-1,budget-g));
}
walk(1,22,37);
assert.deepEqual(ext,[1394688,278528,32768,0]);
console.log({ext,best});

const forbidden=["000","001","100","0101","1010"];
const suffixes=[""];
for(const s of suffixes) for(const d of [0,1,2]) {
  const x=s+d;
  if(forbidden.some(p=>x.endsWith(p))) continue;
  const t=x.slice(-3);
  if(!suffixes.includes(t)) suffixes.push(t);
}
const edges=[];
for(const s of suffixes) for(const d of [0,1,2]) {
 const x=s+d;
 if(!forbidden.some(p=>x.endsWith(p))) edges.push([s,x.slice(-3),3*d-2]);
}
const h=new Map(suffixes.map(s=>[s,0]));
for(let i=0;i<suffixes.length;i++)
 for(const [s,t,w] of edges) h.set(t,Math.min(h.get(t),h.get(s)+w));
assert.equal(edges.length,101);
assert.equal(h.get(""),0);
assert.equal(Math.min(...h.values()),-4);
for(const [s,t,w] of edges) assert.ok(w>=h.get(t)-h.get(s));
console.log({vertices:suffixes.length,edges:edges.length,minPotential:Math.min(...h.values())});
