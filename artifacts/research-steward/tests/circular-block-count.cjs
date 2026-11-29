// Independent n=17 marked-block inclusion-exclusion. No source scripts executed.
// A marked block has width four, with two adjacency-free internal orders.
// Source-edge contraction and target-gap placement count free assignments.
const assert=require("node:assert/strict"),tab=new Map();
function* comps(k,n,A=[]){if(k===1){yield [...A,n];return;}for(let i=0;i<=n;i++)yield* comps(k-1,n-i,[...A,i]);}
function sourceProfile(g){let map=new Map();const mask=g.reduce((a,x)=>a+Math.max(x-1,0),0);for(let m=0;m<1<<mask;m++){let k=0,r=0,L=[],t=0;for(const u of g){if(!u)continue;let l=1;for(let i=1;i<u;i++){if(m>>t++&1){l++;k++;}else{L.push(l);r+=l>1;l=1;}}L.push(l);r+=l>1;}let key=L.sort((a,b)=>a-b).join(",");map.set(key,(map.get(key)||0n)+(k%2?-1n:1n)*2n**BigInt(r));}return map;}
function place(lengths,G){const key=lengths.join(",")+"|"+G.join(",");if(tab.has(key))return tab.get(key);const v=new Map();for(const l of lengths)v.set(l,(v.get(l)||0)+1);function go(i,j){if(i===G.length)return 1n;if(j===G[i])return go(i+1,0);let r=0n;for(const [l,c] of v)if(c&&j+l<=G[i]){v.set(l,c-1);r+=BigInt(c)*go(i,j+l);v.set(l,c);}return r;}let r=go(0,0);tab.set(key,r);return r;}
function compute(n,j){let sum=0n;const al=[...comps(j,n-4*j)];let target=new Map();for(const g of al){const key=[...g].sort((a,b)=>a-b).join(",");target.set(key,(target.get(key)||0n)+1n)}for(const g of al){for(const [L,w] of sourceProfile(g)){if(!w)continue;for(const [G,m] of target)sum+=w*m*place(L?L.split(",").map(Number):[],G.split(",").map(Number));}}let f=1n;for(let t=2;t<=j;t++)f*=BigInt(t);sum*=BigInt(n*n)*f*2n**BigInt(j);if(sum%BigInt(j*j))throw Error();return sum/BigInt(j*j);}
const coeff=[1,2,3,4].map(j=>compute(17,j));
assert.deepEqual(coeff,[480481896524n,4094505760n,30324192n,110976n]);
const residents=36889393903794n-coeff[0]+coeff[1]-coeff[2]+coeff[3];
assert.equal(residents*16n*18n/17n,616878657314496n);
console.log({coeff,residents,physical:residents*16n*18n/17n});

const n=17,patterns=[[1,3,0,2],[2,0,3,1]];
let overlapControls=0;
for(let ds=1;ds<=3;ds++)for(let t=0;t<n;t++)
for(const A of patterns)for(const B of patterns){
  const forward=new Map(),inverse=new Map();
  let ok=true;
  for(const [s,q,P] of [[0,0,A],[ds,t,B]])for(let k=0;k<4;k++){
    const x=(s+k)%n,y=(q+P[k])%n;
    if((forward.has(x)&&forward.get(x)!==y)||(inverse.has(y)&&inverse.get(y)!==x))ok=false;
    forward.set(x,y); inverse.set(y,x);
  }
  assert.equal(ok,false);
  overlapControls++;
}
assert.equal(overlapControls,204);
const widthFive=[0,2,4,1,3,5,7,9,6,8,10,12,14,11,16,13,15];
assert.equal(new Set(widthFive).size,n);
assert(widthFive.every((x,i)=>![1,16].includes(Math.abs(x-widthFive[(i+1)%n]))));
for(const s of [0,1])assert.deepEqual(widthFive.slice(s,s+5).sort((a,b)=>a-b),[s,s+1,s+2,s+3,s+4]);
console.log({overlapControls,widthFiveCounterexample:true});
