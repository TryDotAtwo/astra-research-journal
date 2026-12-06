// Exact Rapaport M2 distance with S paid and I/K free.
// All positions below are in IK-cycle coordinates.
export function rotationCosts(dest) {
  const n = dest.length;
  if (n < 3 || new Set(dest).size !== n ||
      dest.some(x => !Number.isInteger(x) || x < 0 || x >= n))
    throw new RangeError("dest must be a permutation of 0,...,n-1, n>=3");
  const order = Array.from({length:n}, (_,j)=>j);
  const d = dest.map((r,j)=>(r-j+n)%n);
  const M = d.reduce((a,b)=>a+b,0)/n;
  order.sort((a,b)=>d[b]-d[a] || a-b);
  for (let i=0;i<M;i++) d[order[i]]-=n;
  order.sort((a,b)=>d[b]-d[a] || a-b);
  const y=d.map((v,j)=>j+v);
  // A nonzero pair loses one unit strictly between its two updates;
  // a zero pair gains one. E/F count nonzero pairs with earlier/later partners.
  const ys=[...new Set(y)].sort((a,b)=>a-b);
  function lb(v, inclusive=false){
    let l=0,r=ys.length;
    while(l<r){const m=(l+r)>>>1;if(ys[m]<v||(inclusive&&ys[m]===v))l=m+1;else r=m;}
    return l;
  }
  let tree=new Uint32Array(ys.length+1);
  function sum(k){let ans=0;for(;k>0;k-=k&-k)ans+=tree[k];return ans;}
  function add(v){for(let k=lb(v)+1;k<tree.length;k+=k&-k)tree[k]++;}
  const E=new Float64Array(n), F=new Float64Array(n);
  for(let p=0;p<n;p++){
    E[p]=p-sum(lb(y[p],true));
    F[p]=sum(lb(y[p]-n,true));
    add(y[p]);
  }
  tree=new Uint32Array(ys.length+1);
  for(let p=n-1;p>=0;p--){
    E[p]+=n-1-p-sum(lb(y[p]+n));
    F[p]+=sum(lb(y[p]));
    add(y[p]);
  }
  let L=E.reduce((a,b)=>a+b,0);
  const out=[];
  for(let t=0;t<n;t++){
    out.push(L);
    const p=order[t];
    L+=n-1-2*t+2*(E[p]-F[p]);
  }
  return out;
}

// target[j] = destination of the visible token initially at j, or null if hidden.
export function namedSOnlyDistance(target) {
  const n=target.length;
  const seen=new Set(), hidden=[];
  if(n<3) throw new RangeError("n must be at least 3");
  for(let j=0;j<n;j++){
    const a=target[j];
    if(a===null){hidden.push(j);continue;}
    if(!Number.isInteger(a)||a<0||a>=n||seen.has(a))
      throw new RangeError("invalid visible target");
    seen.add(a);
  }
  let best=Infinity, witness=null;
  for(const reflected of [false,true]){
    const dest=target.map(v=>v===null?null:reflected?(n-v)%n:v);
    const used=new Set(dest.filter(v=>v!==null));
    const holes=Array.from({length:n},(_,j)=>j).filter(j=>!used.has(j));
    const h=hidden.length;
    for(let shift=0;shift<Math.max(1,h);shift++){
      hidden.forEach((j,k)=>dest[j]=holes[(k+shift)%h]);
      rotationCosts(dest).forEach((cost,rotation)=>{
        if(cost<best){best=cost;witness={reflected,shift,rotation};}
      });
    }
  }
  return {cost:best,...witness};
}
