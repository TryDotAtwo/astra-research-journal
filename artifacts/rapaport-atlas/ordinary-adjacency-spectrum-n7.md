# Rapaport M2 exact ordinary adjacency spectrum at n=7

This finite certificate was computed by the Astra research team and reproduced using the standalone exact calculator below. It uses the ordinary, unnormalized unit-generator adjacency (A=S+I+K) on (S_7), with zero-based position swaps (S=(0 1)), (I=(0 1)(2 3)(4 5)), and (K=(1 2)(3 4)(5 6)). The multiplicities at +2, 0, and −2 are 14, 28, and 14, respectively; the +2 root belongs only to the (5,2) block. Exact regular traces were checked at all degrees 0 through 36. This settles the finite spectrum only, not the all-size spectrum or limiting density.

Each row gives the partition, regular exponent d, and characteristic polynomial coefficients in descending order. Multiply the block polynomials to the indicated powers. This describes all 5,040 eigenvalues with multiplicity.

```text
7 | 1 | 1 -3
6,1 | 6 | 1 -4 -1 16 -8 -8 2
5,2 | 14 | 1 -10 25 62 -386 366 1055 -2452 832 1712 -1198 -264 271 -14 0
5,1,1 | 15 | 1 1 -21 -19 162 134 -563 -443 882 722 -572 -520 107 131 4 -6
4,3 | 14 | 1 -4 -14 68 52 -408 32 1040 -443 -1072 548 420 -194 -44 18
4,2,1 | 35 | 1 -7 -26 278 126 -4802 3237 47461 -61008 -297418 509327 1239577 -2574312 -3515734 8595430 6854922 -19661459 -9228043 31320743 8610523 -34934477 -5612641 27182758 2593816 -14556159 -859225 5224376 195152 -1200865 -24047 163335 -143 -11303 349 276 -18
4,1,1,1 | 20 | 1 0 -27 0 290 0 -1594 0 4837 0 -8281 0 8078 0 -4382 0 1214 0 -140 0 4
3,3,1 | 21 | 1 5 -21 -135 131 1467 137 -8201 -5122 24894 23962 -39352 -49540 27398 48121 -4321 -21637 -2637 4245 957 -277 -75
3,2,2 | 21 | 1 -5 -21 135 131 -1467 137 8201 -5122 -24894 23962 39352 -49540 -27398 48121 4321 -21637 2637 4245 -957 -277 75
3,2,1,1 | 35 | 1 7 -26 -278 126 4802 3237 -47461 -61008 297418 509327 -1239577 -2574312 3515734 8595430 -6854922 -19661459 9228043 31320743 -8610523 -34934477 5612641 27182758 -2593816 -14556159 859225 5224376 -195152 -1200865 24047 163335 143 -11303 -349 276 18
3,1,1,1,1 | 15 | 1 -1 -21 19 162 -134 -563 443 882 -722 -572 520 107 -131 4 6
2,2,2,1 | 14 | 1 4 -14 -68 52 408 32 -1040 -443 1072 548 -420 -194 44 18
2,2,1,1,1 | 14 | 1 10 25 -62 -386 -366 1055 2452 832 -1712 -1198 264 271 14 0
2,1,1,1,1,1 | 6 | 1 4 -1 -16 -8 8 2
1,1,1,1,1,1,1 | 1 | 1 3
```

## Structural cross-check: conjugate partitions

When n≡3 mod 4, each of the two ordinary matchings has an odd number of swaps, and S is also odd. Tensoring a Specht module with the sign representation conjugates its partition and negates the adjacency block. If d is the block dimension, the two monic polynomials satisfy `χ_λ′(x)=(-1)^d χ_λ(-x)`; in descending order the coefficient of index j changes by `(-1)^j`. This is an exact convention check, not a substitute for the block calculation. It does not apply as an all-negative twist for mixed generator parity.

The following standalone JavaScript uses exact BigInt arithmetic and runs under Node.js. It checks all Coxeter relations in each rational seminormal block and independently counts identity words in the ordinary generators to verify regular traces through degree 36.

```js
const n=7, L=60n;
const dim=(A)=>A.length;
const mat=(d)=>Array.from({length:d},()=>Array(d).fill(0n));
const eye=(d)=>{const A=mat(d);for(let i=0;i<d;i++) A[i][i]=1n;return A};
const add=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j]));
const scale=(A,c)=>A.map(r=>r.map(x=>x*c));
function mul(A,B){const d=dim(A),C=mat(d); for(let i=0;i<d;i++)for(let k=0;k<d;k++)if(A[i][k])for(let j=0;j<d;j++)if(B[k][j])C[i][j]+=A[i][k]*B[k][j];return C;}
const same=(A,B)=>A.every((r,i)=>r.every((x,j)=>x===B[i][j]));
const tr=A=>A.reduce((s,r,i)=>s+r[i],0n);
function* parts(m,k=m){if(m===0){yield [];return;}for(let x=Math.min(m,k);x>=1;x--)for(const p of parts(m-x,x))yield [x,...p];}
function tableaux(p){
  const out=[];
  function go(s,cells){
    if(cells.length===n){out.push(cells);return;}
    for(let r=0;r<p.length;r++)if(s[r]<p[r]&&(r===0||s[r]<s[r-1])){
      const next=s.slice();next[r]++;
      go(next,[...cells,[r,s[r]]]);
    }
  }
  go(p.map(()=>0),[]);return out;
}
function check(ok,msg){if(!ok)throw Error(msg);}
const blocks=[];
for(const p of parts(n)){
  const T=tableaux(p),d=T.length,E=eye(d),scaled=scale(E,L*L);
  const index=new Map(T.map((t,i)=>[t.toString(),i]));
  const s=Array.from({length:n-1},(_,i)=>{
    const M=mat(d);
    for(let j=0;j<d;j++){
      const t=T[j],[r,c]=t[i],[R,C]=t[i+1],delta=BigInt(C-R-c+r),diag=L/delta;
      M[j][j]=diag;
      if(r!==R&&c!==C){const u=t.slice();[u[i],u[i+1]]=[u[i+1],u[i]];M[index.get(u.toString())][j]=L+diag;}
    }
    return M;
  });
  for(let i=0;i<s.length;i++){
    check(same(mul(s[i],s[i]),scaled),"square");
    for(let j=i+1;j<s.length;j++){
      const a=mul(s[i],s[j]),b=mul(s[j],s[i]);
      check(j===i+1?same(mul(a,s[i]),mul(b,s[j])):same(a,b),"coxeter");
    }
  }
  const S=scale(s[0],L*L),I=mul(mul(s[0],s[2]),s[4]),K=mul(mul(s[1],s[3]),s[5]);
  const A=add(add(S,I),K),q=L**3n;
  for(const G of [S,I,K])check(same(mul(G,G),scale(E,q*q)),"generator involution");
  const moments=[BigInt(d)];
  let P=E;
  for(let k=1;k<=Math.max(d,36);k++){
    P=mul(P,A);
    const t=tr(P),div=q**BigInt(k);
    check(t%div===0n,"non-integral trace");
    moments.push(t/div);
  }
  const coeff=[1n];
  for(let k=1;k<=d;k++){
    let a=0n;for(let j=1;j<=k;j++)a-=coeff[k-j]*moments[j];
    check(a%BigInt(k)===0n,"non-integral coeff");
    coeff.push(a/BigInt(k));
  }
  blocks.push({p,d,coeff,moments});
}
const generators=[[0],[0,2,4],[1,3,5]], start="0123456";
const right=(v,g)=>{let w=v.split("");for(let i of g)[w[i],w[i+1]]=[w[i+1],w[i]];return w.join("");};
let layer=new Map([[start,1n]]),walks=[1n];
for(let k=1;k<=36;k++){
  const next=new Map();for(const [v,count] of layer)for(const g of generators){const w=right(v,g);next.set(w,(next.get(w)??0n)+count);}
  layer=next;walks.push(layer.get(start)??0n);
}
check(blocks.reduce((a,b)=>a+b.d*b.d,0)===5040,"degree");
for(let k=0;k<=36;k++)check(blocks.reduce((a,b)=>a+BigInt(b.d)*b.moments[k],0n)===5040n*walks[k],"regular moment "+k);
const byPartition=new Map(blocks.map(b=>[b.p.join(","),b]));
for(const b of blocks){
 const pT=Array.from({length:b.p[0]},(_,j)=>b.p.filter(x=>x>j).length);
 const conjugate=byPartition.get(pT.join(","));
 check(conjugate && conjugate.d===b.d && b.coeff.every((c,j)=>conjugate.coeff[j]===(j%2?-c:c)), "sign-twist parity");
}
function multRoot(coeff,x){
 let m=0;
 while(coeff.length>1){const q=[coeff[0]];for(let j=1;j<coeff.length-1;j++)q.push(coeff[j]+x*q[j-1]);if(coeff.at(-1)+x*q.at(-1)!==0n)break;m++;coeff=q;}
 return m;
}
const result={blocks:blocks.map(b=>({p:b.p,d:b.d,coeff:b.coeff.map(String),two:multRoot(b.coeff,2n),zero:multRoot(b.coeff,0n)})),walks:walks.map(String)};
console.log(JSON.stringify(result,null,2));
```
