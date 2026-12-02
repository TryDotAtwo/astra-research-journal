// Usage: node verify-hook-eigenvalue-two.js [max_n]
const maxN = Number(process.argv[2] ?? 36);
if (!Number.isInteger(maxN) || maxN < 4 || maxN > 60) throw Error("max_n must be an integer from 4 to 60");
const prime = 101;
const residue = x => ((x % prime) + prime) % prime;
const inv = Array.from({length: prime}, (_, a) => a ? Array.from({length: prime}, (_, b) => b).find(b => a*b % prime === 1) : 0);
for (let n = 4; n <= maxN; n++) {
  const cyclic = x => ((x % n) + n) % n;
  const generators = [j => cyclic(1-j), j => cyclic(-j), j => j < 2 ? 1-j : j];
  const pairs = [];
  const index = new Int32Array(n*n);
  for (let i=0; i<n; i++) for (let j=i+1; j<n; j++) {
    index[i*n+j] = pairs.length; pairs.push([i,j]);
  }
  const d = pairs.length;
  const matrix = Array.from({length:d}, () => new Int16Array(d));
  for (let k=0; k<d; k++) {
    matrix[k][k] -= 2;
    const [i,j] = pairs[k];
    for (const g of generators) {
      const a=g(i), b=g(j);
      matrix[index[Math.min(a,b)*n+Math.max(a,b)]][k] += a<b ? 1 : -1;
    }
  }
  let rank=0;
  for (let j=0; j<d; j++) {
    let i=rank;
    while (i<d && residue(matrix[i][j])===0) i++;
    if (i===d) continue;
    [matrix[i],matrix[rank]]=[matrix[rank],matrix[i]];
    const inversePivot=inv[residue(matrix[rank][j])];
    for (let k=rank+1; k<d; k++) {
      const factor=residue(matrix[k][j]*inversePivot);
      if (factor) for (let l=j; l<d; l++)
        matrix[k][l]=residue(matrix[k][l]-factor*matrix[rank][l]);
    }
    rank++;
  }
  const expected=n%3===1 ? Math.floor((n-4)/6) : 0;
  if (d-rank!==expected) throw Error(`n=${n}: modular nullity ${d-rank} differs from expected ${expected}`);
  console.log(`n=${n}: dimension=${d}, rank_mod_101=${rank}, nullity_upper_bound=${d-rank}`);
}
