'use strict';
const assert = require('node:assert/strict');
function sign(p) {
  return p.reduce((b,x,i)=>b ^ (p.slice(i+1).filter(y=>y<x).length % 2),0);
}
function tighten(cap, parity, generators) {
  if (!generators.length || generators.some(g=>sign(g)!==1)) return cap;
  return cap - ((cap ^ parity)&1);
}
const X=[1,0,2,3,4], L=[1,2,3,0,4], R=[3,0,1,2,4];
assert.equal(tighten(219,0,[L,R,X]),218);
assert.equal(tighten(218,1,[L,R,X]),217);
// A length-three rotation is even: an even permutation can have odd distance.
assert.equal(tighten(1,0,[[1,2,0],[1,0,2]]),1);
const resident=[665979623145324n,1300807190632176n,729246290710212n];
const odd=resident.reduce((s,m,r)=>{
  assert.equal(m%18n,0n);
  return s+(m/18n)*BigInt(171-3*r);
},0n);
assert.equal(odd,25152431197291164n);
console.log('PASS: parity guards and n=19 published count arithmetic; not a route audit.');
