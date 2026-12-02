// Run: node artifacts/rapaport-atlas/tests/check-terminal-row-continuant.js
// Task 7 proof-method regression, not a reconstruction of its pair-sector matrix.
"use strict";
const M = 3125n;
const mod = x => ((x % M) + M) % M;
function continuant(d, c) {
  let prev = 1n, prevPrev = 0n;
  for (let j = 0; j < d.length; ++j) {
    const next = mod(d[j] * prev - (j ? c[j - 1] ** 2n * prevPrev : 0n));
    [prevPrev, prev] = [prev, next];
  }
  return prev;
}
// Independent small reference: Laplace expansion over an explicit dense matrix.
function det(a) {
  if (!a.length) return 1n;
  return a[0].reduce((z, x, j) => x === 0n ? z :
    z + (j % 2 ? -x : x) * det(a.slice(1).map(row => row.filter((_, k) => k !== j))), 0n);
}
const dense = (d, c) => d.map((x, i) => d.map((_, j) =>
  i === j ? x : Math.abs(i - j) === 1 ? c[Math.min(i, j)] : 0n));
function eq(actual, expected) {
  if (actual !== expected) throw Error(`expected ${expected}, got ${actual}`);
}
eq(continuant([2n, 1n, 2n], [1n, 1n]), 0n);
eq(continuant([2n, 1n, 3n], [1n, 1n]), 1n);
eq(continuant([5n, 1n], [1n]), 4n);
let count = 0;
for (let size = 1; size <= 9; ++size) for (let seed = 0; seed < 32; ++seed) {
  const d = Array.from({length: size}, (_, i) => BigInt((seed * (i + 1) + i * i) % 17 - 8));
  const c = d.slice(1).map((_, i) => BigInt((seed - 7 * i) % 9));
  eq(continuant(d, c), mod(det(dense(d, c))));
  // If the extra row is present with off-diagonal -1, then D' = a D - D_prev.
  const a = -2n - 4n * BigInt(seed) + 1250n * BigInt(seed);
  const extended = continuant([...d, a], [...c, -1n]);
  eq(extended, mod(det(dense([...d, a], [...c, -1n]))));
  eq(extended, mod(a * continuant(d, c) - continuant(d.slice(0, -1), c.slice(0, -1))));
  count += 2;
}
console.log(`${count} dense comparisons and 3 controls passed modulo ${M}`);
