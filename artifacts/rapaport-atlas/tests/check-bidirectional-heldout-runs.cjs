function run(n,policy,lambda=0,source=null){
 const k=Math.round(n**(1/3)), p=[];
 if(source)p.push(...source);
 else for(let a=0;a<k;a++) for(let j=a;j<n;j+=k)p.push(j);
 const residues=p.map((v,i)=>(v-i+n)%n);
 const take=residues.reduce((a,b)=>a+b,0)/n;
 const wrapped=new Set(Array.from({length:n},(_,i)=>i).sort((i,j)=>residues[j]-residues[i]||i-j).slice(0,take));
 const q=residues.map((r,i)=>i+r-(wrapped.has(i)?n:0));
 const m=2*n, norm=(v,M)=>((v%M)+M)%M;
 const dist=(a,b)=>Math.min(norm(b-a,m),norm(a-b,m));
 const tapes=[[],[]], heads=[0,0];
 function move(h,p,t){
  const plus=norm(p-h,m),sgn=plus<=n?1:-1;
  while(h!==p){let nh=norm(h+sgn,m);t.push((sgn>0?h:nh)%2?'K':'I');h=nh}
 }
 function via(a){const out=new Array(n);for(let i=0;i<n;i++){const r=norm(a[i],n);out[r]=i+r-a[i]}return out;}
 let swaps=0;
 for(;q.some((x,i)=>x!==i);swaps++){
  if(swaps>n*n)throw Error('not descending');
  const inv=via(q);
  let z=null;
  for(let side=0;side<(policy===0?1:2);side++)for(let j=0;j<n;j++){
   const a=side?inv:q;
   if(a[j]<=a[(j+1)%n]+(j===n-1?n:0))continue;
   for(let port=2*j;port<=2*j+1;port++){
    let gap=dist(heads[side],port);
    let score=gap+lambda*(dist(port,heads[1-side])-dist(heads[0],heads[1]));
    if(policy===2)score+=side===swaps%2?0:1.2;
    if(!z||score<z[0])z=[score,side,j,port];
   }
  }
  if(!z)throw Error('no affine descent');
  const [,side,j,port]=z;
  move(heads[side],port,tapes[side]);heads[side]=port;tapes[side].push('S');
  if(!side){if(j+1<n)[q[j],q[j+1]]=[q[j+1],q[j]];else [q[j],q[0]]=[q[0]+n,q[j]-n];}
  else {const i=norm(inv[j],n), ii=norm(inv[(j+1)%n],n);q[i]++;q[ii]--;}
 }
 move(heads[0],heads[1],tapes[0]);
 const word=tapes[0].concat(tapes[1].reverse());
 // Independently replay on literal permutation positions using the dihedral physical chart.
 const I=Array.from({length:n},(_,i)=>i), K=I.slice();
 for(let i=0;i+1<n;i+=2)[I[i],I[i+1]]=[I[i+1],I[i]];
 for(let i=1;i+1<n;i+=2)[K[i],K[i+1]]=[K[i+1],K[i]];
 const ring=[0];for(let i=1;i<n;i++)ring.push(I[K[ring[i-1]]]);
 let state=Array(n);for(let i=0;i<n;i++)state[ring[i]]=ring[p[i]];
 for(const op of word){if(op==='S')[state[0],state[1]]=[state[1],state[0]];else state=(op==='I'?I:K).map(i=>state[i]);}
 if(!state.every((x,i)=>x===i))throw Error('replay failed');
 return [word.length,swaps]
}
function runGrouped(n,policy,lambda=0,runMax=8,source=null){
 const k=Math.round(n**(1/3)), p=[];
 if(source)p.push(...source);
 else for(let a=0;a<k;a++) for(let j=a;j<n;j+=k)p.push(j);
 const residues=p.map((v,i)=>(v-i+n)%n);
 const take=residues.reduce((a,b)=>a+b,0)/n;
 const wrapped=new Set(Array.from({length:n},(_,i)=>i).sort((i,j)=>residues[j]-residues[i]||i-j).slice(0,take));
 const q=residues.map((r,i)=>i+r-(wrapped.has(i)?n:0));
 const m=2*n, norm=(v,M)=>((v%M)+M)%M;
 const dist=(a,b)=>Math.min(norm(b-a,m),norm(a-b,m));
 const tapes=[[],[]], heads=[0,0];
 function move(h,p,t){
  const plus=norm(p-h,m),sgn=plus<=n?1:-1;
  while(h!==p){let nh=norm(h+sgn,m);t.push((sgn>0?h:nh)%2?'K':'I');h=nh}
 }
 function via(a){const out=new Array(n);for(let i=0;i<n;i++){const r=norm(a[i],n);out[r]=i+r-a[i]}return out;}
 let swaps=0;
 for(;q.some((x,i)=>x!==i);swaps++){
  if(swaps>n*n)throw Error('not descending');
  const inv=via(q);
  let z=null;
  const swap=(a,j)=>{if(j+1<n)[a[j],a[j+1]]=[a[j+1],a[j]];else [a[j],a[0]]=[a[0]+n,a[j]-n];};
  const descent=(a,j)=>a[j]>a[(j+1)%n]+(j===n-1?n:0);
  for(let side=0;side<(policy===0?1:2);side++){
    const a=side?inv:q;
    let opts=[];
    for(let j=0;j<n;j++)if(descent(a,j))for(const dir of [-1,1]){
      let port=2*j+(dir===1?1:0);
      opts.push([dist(heads[side],port),j,dir,port]);
    }
    opts.sort((x,y)=>x[0]-y[0]);
    for(let [gap,j,dir,port] of opts.slice(0,12)){
      let b=a.slice();let j1=j;
      for(let len=1;len<=runMax&&descent(b,j1);len++){
        swap(b,j1);
        let end=2*j1+(dir===1?1:0);
        let score=(gap+2*(len-1)+1+lambda*(dist(end,heads[1-side])-dist(heads[0],heads[1])))/len;
        if(!z || score<z[0] || (score===z[0]&&len>z[4]))z=[score,side,j,port,len,dir];
        j1=norm(j1+dir,n);
      }
    }
  }
  if(!z)throw Error('no affine descent');
  const [,side,j,port,len,dir]=z;
  for(let offset=0;offset<len;offset++){
    const j1=norm(j+dir*offset,n),p1=2*j1+(dir===1?1:0);
    move(heads[side],p1,tapes[side]);heads[side]=p1;tapes[side].push('S');
    if(!side)swap(q,j1);
    else {const inv1=via(q);const i=norm(inv1[j1],n),ii=norm(inv1[(j1+1)%n],n);q[i]++;q[ii]--;}
  }
  swaps+=len-1;
 }
 move(heads[0],heads[1],tapes[0]);
 const word=tapes[0].concat(tapes[1].reverse());
 // Independently replay on literal permutation positions using the dihedral physical chart.
 const I=Array.from({length:n},(_,i)=>i), K=I.slice();
 for(let i=0;i+1<n;i+=2)[I[i],I[i+1]]=[I[i+1],I[i]];
 for(let i=1;i+1<n;i+=2)[K[i],K[i+1]]=[K[i+1],K[i]];
 const ring=[0];for(let i=1;i<n;i++)ring.push(I[K[ring[i-1]]]);
 let state=Array(n);for(let i=0;i<n;i++)state[ring[i]]=ring[p[i]];
 for(const op of word){if(op==='S')[state[0],state[1]]=[state[1],state[0]];else state=(op==='I'?I:K).map(i=>state[i]);}
 if(!state.every((x,i)=>x===i))throw Error('replay failed');
 return [word.length,swaps]
}

let seed=1804;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296;}
for(let n of [48,96,192]){
 const stats=[0,0,0,0,0,0];
 for(let t=0;t<10;t++){
  const p=Array.from({length:n},(_,i)=>i);
  for(let j=n-1;j>0;j--){let i=Math.floor(rand()*(j+1));[p[i],p[j]]=[p[j],p[i]];}
  const two=run(n,1,.33,p);
  const comp=[0,2,4,8,16].map(cap=>cap?runGrouped(n,0,0,cap,p):run(n,0,0,p));
  if(comp.some(x=>x[1]!==two[1]))throw Error('swap counts');
  const best=Math.min(...comp.map(x=>x[0]));
  const d=best-two[0];
  stats[0]+=best;stats[1]+=two[0];stats[2]+=d>0;stats[3]+=d===0;stats[4]+=d<0;stats[5]+=Math.max(d,0);
 }
 console.log(n,stats);
}
