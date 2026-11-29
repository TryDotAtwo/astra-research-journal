// Minimum paid I/K moves only, for one given bond order and signed terminal H.
// Infinity means no route within M; it does not exclude other orders or lifts.
// Complexity: O(m(M+1)) time and O(M+1) space for m requested bonds.
'use strict';

function signedHeadCost(n, bonds, H, M) {
  const mod = (x, k) => (x % k + k) % k;
  if (![n, H, M].every(Number.isSafeInteger) || n < 3 || M < 0 ||
      !Array.isArray(bonds) || bonds.some(b => !Number.isSafeInteger(b) || b < 0 || b >= n))
    throw new RangeError("Expected n >= 3, valid bond residues, a signed endpoint, and a nonnegative safe budget");
  if (Math.abs(H) > M) return Infinity;
  const extra = Math.floor((M - Math.abs(H)) / 2);
  const lo = Math.min(0, H) - extra, hi = Math.max(0, H) + extra;
  let cost = new Float64Array(hi - lo + 1).fill(Infinity);
  cost[-lo] = 0;
  for (const bond of bonds) {
    for (let j = 1; j < cost.length; j++) cost[j] = Math.min(cost[j], cost[j - 1] + 1);
    for (let j = cost.length - 2; j >= 0; j--) cost[j] = Math.min(cost[j], cost[j + 1] + 1);
    for (let j = 0; j < cost.length; j++) {
      const h = lo + j;
      if (mod(Math.floor(h / 2), n) !== bond || cost[j] + Math.abs(H - h) > M)
        cost[j] = Infinity;
    }
  }
  let out = Infinity;
  for (let j = 0; j < cost.length; j++) out = Math.min(out, cost[j] + Math.abs(H - lo - j));
  return out <= M ? out : Infinity;
}

module.exports = {signedHeadCost};
