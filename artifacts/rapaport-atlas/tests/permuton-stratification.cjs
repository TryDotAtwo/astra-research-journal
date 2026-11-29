'use strict';
const assert = require('node:assert/strict');
// Positive grid indicator: order n=s*s+1, with the (0,0) point excluded.
function isStratified(s, yOfX) {
  for (let a=0; a<s; ++a) {
    const hit = new Set();
    for (let b=1; b<=s; ++b) {
      const y=yOfX(a*s+b);
      if (!Number.isInteger(y) || y<1 || y>s*s) return false;
      hit.add(Math.floor((y-1)/s));
    }
    if (hit.size!==s) return false;
  }
  return true;
}
let points=0, controls=0;
for(let s=2;s<=128;s+=2){
  const n=s*s+1;
  assert.equal(isStratified(s,x=>s*x%n),true);
  assert.equal(isStratified(s,x=>x),false);  // bijection does not imply stratification
  points+=s*s; controls+=2;
}
for(let s=2;s<=10;++s){
  const m=s*s, n=m+1;
  for(let u=0;u<=m;u++) for(let v=0;v<=m;v++){
    let count=0;
    for(let x=1;x<=u;x++) count+=s*x%n<=v;
    assert.ok(Math.abs(m*count-u*v)<=2*s*m);
    controls++;
  }
}
console.log({points,controls});
