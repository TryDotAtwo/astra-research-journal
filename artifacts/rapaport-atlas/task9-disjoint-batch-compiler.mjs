// Companion proof: task9-disjoint-batch-frame-compiler.md
// Checked against independent subset BFS and literal physical replay on 9000 seeded cases.
// Unit-cost Rapaport M2, identity-frame convention of greedy-frame-compiler.md.
// A frame is in 0..2n-1. A logical bond b joins b and b+1 mod n.
const mod=(x,m)=>(x%m+m)%m;
const cycleDistance=(a,b,N)=>Math.min(Math.abs(a-b),N-Math.abs(a-b));
function upperBound(sorted,x){
  let lo=0,hi=sorted.length;
  while(lo<hi){const m=lo+Math.floor((hi-lo)/2);if(sorted[m]<=x)lo=m+1;else hi=m;}
  return lo;
}
export function planDisjointBatch(n,bonds,start=0,finish=0){
  if(!Number.isSafeInteger(n)||n<3||n>Math.floor(Number.MAX_SAFE_INTEGER/8))throw RangeError("invalid n");
  const N=2*n;
  for(const f of [start,finish])if(!Number.isSafeInteger(f)||f<0||f>=N)throw RangeError("invalid frame");
  const B=[...bonds],seen=new Set(B);
  if(B.length!==seen.size||B.some(b=>!Number.isSafeInteger(b)||b<0||b>=n||seen.has(mod(b-1,n))))throw RangeError("bonds must be pairwise disjoint");
  const H=B.map(b=>mod(-2*b-1,N)).sort((a,b)=>a-b),k=H.length;
  const cuts=new Set([start,finish,...H,...H.map(h=>mod(h+1,N))]);
  let plan={kind:"lap",movement:N+cycleDistance(start,finish,N)};
  for(const e of cuts){
    const un=x=>mod(x-e-1,N),s=un(start),t=un(finish);
    const j=upperBound(H,e),prev=(j+k-1)%k,split=k>0&&H[prev]===e;
    let L=Math.min(s,t),R=Math.max(s,t);
    if(k>Number(split)){
      const first=H[j%k],last=H[(prev+k-Number(split))%k];
      L=Math.min(L,un(first)+1);R=Math.max(R,un(last));
    }
    if(split){
      if(R<=N-1-L)L=0;
      else R=N-1;
    }
    const movement=2*(R-L)-Math.abs(s-t);
    if(movement<plan.movement)plan={kind:"line",movement,cut:e,waypoints:s<=t?[L,R,t]:[R,L,t]};
  }
  return {...plan,length:plan.movement+k};
}
export function compileDisjointBatch(n,bonds,start=0,finish=0,{maxOutput=1_000_000}={}){
  const B=[...bonds],plan=planDisjointBatch(n,B,start,finish);
  if(plan.length>maxOutput)throw RangeError("native output exceeds maxOutput");
  const N=2*n,exposed=new Map(),swapped=new Set(),word=[],order=[];
  for(const b of B)for(const f of [mod(-2*b,N),mod(-2*b-1,N)])exposed.set(f,b);
  let f=start;
  function visit(){
    const b=exposed.get(f);
    if(b!==undefined&&!swapped.has(b)){word.push("S");swapped.add(b);order.push(b);}
  }
  function step(dir){
    word.push((f%2===0)===(dir>0)?"K":"I");
    f=mod(f+dir,N);visit();
  }
  visit();
  if(plan.kind==="line"){
    let x=mod(f-plan.cut-1,N);
    for(const t of plan.waypoints)while(x!==t){const dir=Math.sign(t-x);step(dir);x+=dir;}
  }else{
    for(let i=0;i<N;i++)step(1);
    const fw=mod(finish-f,N),bw=mod(f-finish,N);
    for(let i=Math.min(fw,bw);i>0;i--)step(fw<=bw?1:-1);
  }
  if(f!==finish||order.length!==B.length||word.length!==plan.length)throw Error("invalid reconstruction");
  return {...plan,word:word.join(""),order};
}
