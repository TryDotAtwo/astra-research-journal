// Exact circular adjacent-swap oracle for sparse named positions.
// Inputs are in IK-cycle coordinates. Each pair is [source,destination].
function validate(n,pairs){
  if(!Number.isSafeInteger(n)||n<3)throw new RangeError("n must be an integer at least 3");
  if(n>Math.floor(Number.MAX_SAFE_INTEGER/8/(pairs.length+1)))
    throw new RangeError("integer costs or lift coordinates could exceed JavaScript safe range");
  const src=new Set(),dst=new Set();
  for(const [x,z] of pairs){
    if(!Number.isSafeInteger(x)||!Number.isSafeInteger(z)||x<0||z<0||x>=n||z>=n||src.has(x)||dst.has(z))
      throw new RangeError("positions must be distinct residues on each side");
    src.add(x);dst.add(z);
  }
}
function fixed(n,pairs){
  const r=pairs.length,H=n-r;
  if(!r)return {cost:0,wraps:0,lifts:[]};
  const xs=[...pairs].sort((a,b)=>a[0]-b[0]);
  const ranking=xs.map((_,i)=>i).sort((i,j)=>xs[i][1]-xs[j][1]);
  const ranked=Array(r);
  ranking.forEach((i,t)=>ranked[i]=t);
  const k=xs.map(([x,z])=>+(z<x));
  const delta=xs.map(([x,z])=>z>=x?z-x:z+(n-x));
  const y=ranked.map((v,i)=>v+r*k[i]);
  const offset=xs.map(([x,z],i)=>(z-ranked[i])-(x-i));
  const pair=(i,j,yi,yj)=>Math.abs(Math.floor((i<j?yj-yi:yi-yj)/r));
  const groups=[];
  for(const i of xs.map((_,i)=>i).filter(i=>delta[i]>0).sort((i,j)=>delta[j]-delta[i]||i-j)){
    const g=groups.at(-1);
    if(g&&delta[g[0]]===delta[i])g.push(i);else groups.push([i]);
  }
  let K=k.reduce((a,b)=>a+b,0), pp=0, wraps=0, best={cost:Infinity};
  for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)pp+=pair(i,j,y[i],y[j]);
  function hidden(i,ki,Ki){return H?Math.abs(offset[i]+H*ki+Ki):0;}
  function record(cost,ids){
    if(cost>=best.cost)return;
    const chosen=new Set(ids);
    best={cost,wraps:wraps+ids.length,lifts:xs.map(([x,z],i)=>[x,z+n*(k[i]-+chosen.has(i))])};
  }
  if(H||K===0)record(pp+k.reduce((sum,ki,i)=>sum+hidden(i,ki,K),0),[]);
  for(const group of groups){
    const inGroup=new Set(group);
    const change=group.map(i=>{
      let c=0;
      for(let j=0;j<r;j++)if(!inGroup.has(j))c+=pair(i,j,y[i]-r,y[j])-pair(i,j,y[i],y[j]);
      return c;
    });
    for(let t=1;t<=group.length;t++){
      const Kt=K-t;
      if(!H&&Kt!==0)continue;
      const base=k.reduce((sum,ki,i)=>sum+hidden(i,ki,Kt),0);
      const pick=group.map((i,j)=>[change[j]+hidden(i,k[i]-1,Kt)-hidden(i,k[i],Kt),i]);
      pick.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
      const selected=pick.slice(0,t);
      record(pp+base+t*(group.length-t)+selected.reduce((sum,u)=>sum+u[0],0),selected.map(u=>u[1]));
    }
    pp+=change.reduce((a,b)=>a+b,0);
    for(const i of group){k[i]--;y[i]-=r;}
    K-=group.length;wraps+=group.length;
  }
  return best;
}
export function fixedSparseSOnly(n,pairs){
  validate(n,pairs);
  return fixed(n,pairs);
}
// Evaluate free terminal rotations/reflections; the witness lifts are in the winning frame.
export function sparseSOnlyDistance(n,pairs){
  validate(n,pairs);
  if(!pairs.length)return {cost:0,reflected:false,rotation:0,wraps:0,lifts:[]};
  let best={cost:Infinity};
  for(const reflected of [false,true])for(let rotation=0;rotation<n;rotation++){
    const frame=pairs.map(([x,z])=>{const v=reflected&&z?n-z:z;return [x,v>=n-rotation?v-(n-rotation):v+rotation];});
    const got=fixed(n,frame);
    if(got.cost<best.cost)best={...got,reflected,rotation};
  }
  return best;
}
