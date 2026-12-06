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
  let L=0;
  for(let i=0;i<n;i++) for(let j=i+1;j<n;j++)
    L+=Math.abs(Math.floor((y[j]-y[i])/n));
  const out=[];
  for(const p of order){
    out.push(L);
    const v=y[p];
    let A=0,B=0;
    for(let i=0;i<p;i++) if(y[i]<=v-n) A++;
    for(let j=p+1;j<n;j++) if(y[j]<v) B++;
    L+=n-1-2*A-2*B;
    y[p]-=n;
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
