// Usage: node margin-proof.js receipt.jsonl
const fs = require('node:fs');
const assert = require('node:assert/strict');
const [b,a,c] = fs.readFileSync(process.argv[2],'utf8').trim().split('\n').map(JSON.parse);
assert.equal(b.N,3628800); assert.equal(b.T,224); assert.equal(b.S,262144);
assert.deepEqual([a.mode,c.mode],['adjacent','crossing']);
const S=BigInt(b.S), w=2n*(800n*S)**2n, q=1600n*S*S;
const den=10000000n;
// Matrix scaled by positive 2*w*den.
function shifted(num,sign) {
 return b.G.map((row,i)=>row.map((g,j)=>den*((w/q)*(BigInt(a.Q[i][j])+BigInt(a.Q[j][i])-BigInt(c.Q[i][j])-BigInt(c.Q[j][i]))+2n*sign*(BigInt(a.W[i][j])+BigInt(c.W[i][j])))-2n*w*num*BigInt(g)));
}
// Leading principal determinants from fraction-free symmetric elimination.
function leading(M) {
 let last=1n; const out=[];
 for(let i=0;i<M.length;i++){
  const p=M[i][i]; out.push(p>0n?1:p<0n?-1:0);
  if(p<=0n)break;
  for(let j=i+1;j<M.length;j++)for(let k=i+1;k<M.length;k++){
   const v=M[j][k]*p-M[j][i]*M[i][k];
   assert.equal(v%last,0n); M[j][k]=v/last;
  }
  last=p;
 }
 return out;
}
assert.deepEqual(leading(b.G.map(row=>row.map(BigInt))),[1,1,1,1]);
const lower=leading(shifted(513497n,-1n));
const upper=leading(shifted(513499n,1n));
assert.deepEqual(lower,[1,1,1,1]);
assert.deepEqual(upper,[1,1,1,-1]);
console.log(JSON.stringify({exact_interval:['0.0513497','0.0513499'],lower,upper}));
