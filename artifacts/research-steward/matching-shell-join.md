# Count matching-shell intersections by relative cycle type

A k-shell about p is p·Y, where Y is the conjugacy class of permutations with k disjoint transpositions. With A=p⁻¹q, an intersection member corresponds to y in Y with A⁻¹y also in Y. Both are involutions exactly when yAy=A⁻¹. On the oriented cyclic indices of each A-orbit, y either reflects that cycle or pairs it to another equal-length cycle by reversing orientation.

For length ℓ=2t+1, a reflected cycle contributes ℓ choices of (t,t) swaps in (y,A⁻¹y). For ℓ=2t it contributes t choices each of (t−1,t) and (t,t−1). A paired orbit contributes ℓ choices of (ℓ,ℓ). This includes ℓ=1: it contributes a fixed point or a transposition of two fixed points. With Sℓ and Tℓ denoting those bivariate polynomials and j labelled cycles of that length, use D₀=1, D₁=Sℓ, Dⱼ=SℓDⱼ₋₁+(j−1)TℓDⱼ₋₂. Multiply across lengths and read coefficient (k,k), truncating beyond k. The code does not enumerate shell members.

Independent controls: 756 seeded (size, swap count, relative permutation) cases across n=3…10 compared with 175716 literal shell members; zero disagreements. The two frozen n=28 witnesses at k=3 give direct intersection 64,308 and inverse cross-intersection zero. This is exact for complete shells, not distance-filtered subsets or the union of many overlapping atlas scopes; don't sum all pairwise intersections as novelty. Working copy.
 
```javascript
function shellJoin(A,k){
 let n=A.length,s=new Set(),m=new Map();
 for(let i=0;i<n;i++){if(s.has(i))continue;let l=0;for(let j=i;!s.has(j);j=A[j]){l++;s.add(j)}m.set(l,(m.get(l)||0)+1)}
 const base=()=>new Map([[0,1n]]), K=k+1,prod=(X,Y)=>{const o=new Map();for(const [x,u] of X)for(const [y,v] of Y){let a=Math.floor(x/K)+Math.floor(y/K),b=x%K+y%K;if(a<=k&&b<=k){let z=a*K+b;o.set(z,(o.get(z)||0n)+u*v)}}return o};
 const mono=(a,b,c)=>a>k||b>k?new Map():new Map([[a*K+b,BigInt(c)]]);
 let full=base();
 for(const [l,h] of m){let t=l>>1, S=l%2?mono(t,t,l):new Map([...mono(t-1,t,t),...mono(t,t-1,t)]),T=mono(l,l,l),D=[base(),S];
  for(let j=2;j<=h;j++){let x=prod(D[j-1],S),y=prod(D[j-2],T);for(const [v,c] of y)x.set(v,(x.get(v)||0n)+BigInt(j-1)*c);D.push(x)} full=prod(full,D[h]);
 }
 return full.get(k*K+k)||0n;
}
```
