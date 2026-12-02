// Finite checks for task12-arithmetic-half-shift.md; these check the
// displacement relaxation, not exact shortest words.
"use strict";
const assert = require("node:assert/strict");
const mod = (x, n) => ((x % n) + n) % n;
const dist = (a, b, n) => Math.min(mod(a-b, n), mod(b-a, n));
for (let n=8; n<=128; n+=8) {
  const I = x => x ^ 1;
  const K = x => x===0 || x===n-1 ? x : x%2 ? x+1 : x-1;
  const chart = [0];
  for (let j=1; j<n; ++j) chart.push(I(K(chart[j-1])));
  assert.equal(new Set(chart).size, n);
  assert.equal(I(K(chart[n-1])), 0);
  const inverse = new Map(chart.map((x,j)=>[x,j]));
  const half = chart.map(x => inverse.get(mod(x+n/2,n)));
  assert.equal(half.filter((x,j)=>mod(x-j,n)===n/4).length,n/2);
  assert.equal(half.filter((x,j)=>mod(x-j,n)===3*n/4).length,n/2);
  const frameCost=(sgn,c,permutation)=>permutation.reduce(
    (a,x,j)=>a+dist(x,sgn*j+c,n),0);
  const frames=(sgn,p)=>Array.from({length:n},(_,c)=>frameCost(sgn,c,p));
  assert.equal(Math.min(...frames(1,half)), n*n/4);
  assert.equal(Math.min(...frames(-1,half)), n*n/8);
  const productRotation=chart.map(x=>inverse.get(I(K(x))));
  assert.equal(Math.min(...frames(1,productRotation)),0);
}
console.log("16 sizes: chart convention, two dihedral-frame minima and zero-cost rotation control passed");
