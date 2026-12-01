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
function count(cap,n=22) {
  let visits=0, tight=0, two=0, three=0, plusOne=0;
  function walk(h,k,budget) {
    visits++;
    if (!k) {
      tight++;
      const g1=Math.abs(ports[1]-ports[0]);
      const g2=Math.abs(ports[2]-ports[1]);
      for (const sign of [-1,1]) step(h,h+sign*g1,q=>{
        two++;
        for (const next of [-1,1]) {
          step(q,q+next*g2,()=>three++);
          step(q,q+next*(g2+1),()=>plusOne++);
        }
      });
      return;
    }
    const lower=Math.max(0,Math.ceil((3*(k-1)-2)/2));
    for (let g=1;g<=budget-lower;g++) {
      for (const sign of [-1,1]) step(h,h+sign*g,q=>walk(q,k-1,budget-g));
    }
  }
  walk(1,n,cap);
  return {visits,tight,two,three,plusOne};
}
const a=count(36), b=count(37);
assert.deepEqual(a,{visits:6962572,tight:0,two:0,three:0,plusOne:0});
assert.deepEqual(b,{visits:94281775,tight:1394688,two:65536,three:0,plusOne:0});
console.log({cap36:a,cap37:b});

for(const [n,cap,visits] of [[19,30,104621],[20,32,447718],[21,34,1785550]]) {
 const r=count(cap,n);
 assert.equal(r.visits,visits);
 assert.equal(r.tight,0);
 console.log({n,cap,...r});
}
