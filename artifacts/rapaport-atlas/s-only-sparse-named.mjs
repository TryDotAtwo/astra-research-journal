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
export function sparseSOnlyDistanceByScan(n,pairs){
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

// No loop in n: O(r^3 log(r+1)) arithmetic operations over free frames.
export function sparseSOnlyDistance(n,pairs){
  validate(n,pairs);
  const r=pairs.length,H=n-r;
  if(!r)return {cost:0,reflected:false,rotation:0,wraps:0,lifts:[]};
  const xs=[...pairs].sort((a,b)=>a[0]-b[0]);
  const mod=v=>((v%n)+n)%n;
  let best={cost:Infinity};
  for(const reflected of [false,true]){
    const rs=xs.map(([,z])=>reflected?mod(-z):z);
    const events=new Set([0,n]);
    for(let i=0;i<r;i++)for(const e of [mod(-rs[i]),mod(xs[i][0]-rs[i])]){
      events.add(e);events.add(e+1);
    }
    const ev=[...events].sort((a,b)=>a-b);
    for(let j=0;j+1<ev.length;j++){
      const start=ev[j],R=ev[j+1]-start-1, z=rs.map(v=>mod(v+start));
      const ranks=Array(r);z.map((_,i)=>i).sort((i,j)=>z[i]-z[j]).forEach((i,t)=>ranks[i]=t);
      const d=z.map((v,i)=>mod(v-xs[i][0])), k=z.map((v,i)=>+(v<xs[i][0]));
      const K=k.reduce((a,b)=>a+b,0);
      const cs=z.map((v,i)=>v-ranks[i]-(xs[i][0]-i)+H*k[i]+K);
      const y=ranks.map((v,i)=>v+r*k[i]);
      const pair=(i,j,yi,yj)=>Math.abs(Math.floor((i<j?yj-yi:yi-yj)/r));
      const groups=[];
      for(const i of d.map((_,i)=>i).filter(i=>d[i]>0).sort((i,j)=>d[j]-d[i]||i-j)){
        const g=groups.at(-1);if(g&&d[g.ids[0]]===d[i])g.ids.push(i);else groups.push({ids:[i]});
      }
      let pp=0;
      for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)pp+=pair(i,j,y[i],y[j]);
      const startPair=pp;
      let U=0;
      for(const g of groups){
        const set=new Set(g.ids);
        g.delta=g.ids.map(i=>{
          let change=0;
          for(let j=0;j<r;j++)if(!set.has(j))change+=pair(i,j,y[i]-r,y[j])-pair(i,j,y[i],y[j]);
          return change;
        });
        g.U=U;g.base=pp;
        pp+=g.delta.reduce((a,b)=>a+b,0);U+=g.ids.length;
        for(const i of g.ids)y[i]-=r;
      }
      const wset=new Set();
      for(let T=0;T<=U;T++)if(H||T===K){wset.add(-T);wset.add(R-T);}
      if(H)for(const c of cs){wset.add(-c);wset.add(H-c);}
      let win=null;
      const record=(w,T,cost,prior,pick,t)=>{
        if(cost>=(win?.cost??best.cost)||w+T<0||w+T>R||(!H&&T!==K))return;
        win={w,T,cost,prior,pick,t};
      };
      for(const w of wset){
        if(w < -U||w>R)continue;
        const un=cs.map(c=>H?Math.abs(w+c):0);
        const inc=cs.map((c,i)=>H?Math.abs(w+c-H)-un[i]:0);
        let hh=un.reduce((a,b)=>a+b,0);
        record(w,0,startPair+hh,0,[],0);
        for(let l=0;l<groups.length;l++){
          const {ids,delta,U,base}=groups[l];
          const pick=ids.map((i,j)=>[delta[j]+inc[i],i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
          let pc=0;
          for(let t=1;t<=ids.length;t++){
            pc+=pick[t-1][0];
            record(w,U+t,base+hh+pc+t*(ids.length-t),l,pick,t);
          }
          for(const i of ids)hh+=inc[i];
        }
      }
      if(win){
        const {w,T,cost,prior,pick,t}=win, chosen=new Set();
        for(let l=0;l<prior;l++)for(const i of groups[l].ids)chosen.add(i);
        for(let l=0;l<t;l++)chosen.add(pick[l][1]);
        best={cost,reflected,rotation:start+w+T,wraps:T,
          lifts:xs.map(([x],i)=>[x,z[i]+w+T+n*(k[i]-+chosen.has(i))])};
      }
    }
  }
  return best;
}
