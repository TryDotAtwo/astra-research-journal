// node check-bidirectional-large-sample.cjs rows.json
// Each private input row: [official ID, literal permutation, independently replayed incumbent length, incumbent terminal phase].
// No competition inputs or incumbent route words are embedded here.
const data=JSON.parse(require('node:fs').readFileSync(process.argv[2],'utf8'));
function run(n,policy,lambda=0,source=null,terminal=0,literal=null,withWord=false){
 const k=Math.round(n**(1/3)), p=[];
 if(source)p.push(...source);
 else for(let a=0;a<k;a++) for(let j=a;j<n;j+=k)p.push(j);
 const residues=p.map((v,i)=>(v-i+n)%n);
 const take=residues.reduce((a,b)=>a+b,0)/n;
 const wrapped=new Set(Array.from({length:n},(_,i)=>i).sort((i,j)=>residues[j]-residues[i]||i-j).slice(0,take));
 const q=residues.map((r,i)=>i+r-(wrapped.has(i)?n:0));
 const m=2*n, norm=(v,M)=>((v%M)+M)%M;
 const dist=(a,b)=>Math.min(norm(b-a,m),norm(a-b,m));
 const tapes=[[],[]], heads=[0,terminal];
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
 if(literal)state=literal.slice();
 for(const op of word){if(op==='S')[state[0],state[1]]=[state[1],state[0]];else state=(op==='I'?I:K).map(i=>state[i]);}
 if(!state.every((x,i)=>x===i))throw Error('replay failed');
 return [word.length,swaps,withWord?word.join(''):null]
}

function gen(n){const I=Array.from({length:n},(_,i)=>i),K=I.slice();for(let i=0;i+1<n;i+=2)[I[i],I[i+1]]=[I[i+1],I[i]];for(let i=1;i+1<n;i+=2)[K[i],K[i+1]]=[K[i+1],K[i]];const ring=[0];for(let i=1;i<n;i++)ring.push(I[K[ring[i-1]]]);const rank=Array(n);ring.forEach((k,i)=>rank[k]=i);let frames=[Array.from({length:n},(_,i)=>i)];for(let i=0;i<2*n-1;i++)frames.push((i%2===0?I:K).map(j=>frames.at(-1)[j]));return {I,K,ring,rank,frames}}
function replay(p,w,f){let q=p.slice();for(let op of w){if(op==='S')[q[0],q[1]]=[q[1],q[0]];else q=(op==='I'?f.I:f.K).map(i=>q[i]);}return q;}
function bestWord(p,f){let best=[Infinity];for(let h=0;h<2*p.length;h++){let z=f.ring.map(j=>f.rank[f.frames[h][p[j]]]);for(let [pol,t] of [[0,0],[1,0],[1,.33]]){let item=run(p.length,pol,t,z,h,p,true);if(item[0]<best[0])best=item;}}return best[2]}

function swapFloor(p){
 let n=p.length,r=p.map((x,i)=>(x-i+n)%n), k=r.reduce((a,b)=>a+b,0)/n,order=Array.from({length:n},(_,i)=>i).sort((a,b)=>r[b]-r[a]||a-b);
 for(let j=0;j<k;j++)r[order[j]]-=n;
 let q=r.map((x,i)=>x+i),low=Math.min(...q),span=Math.max(...q)-low+1,bit=new Int32Array(span+1);
 function prefix(x){let i=Math.min(span,x-low+1),s=0;for(;i>0;i-=i&-i)s+=bit[i];return s;}
 let total=0;for(let j=0;j<n;j++){let x=q[j];total+=j-prefix(x)+prefix(x-n);for(let i=x-low+1;i<=span;i+=i&-i)bit[i]++;}
 return total;
}
function compare(n){
 let f=gen(n), stats=[0,0,0,0,0,0],rows=[];
 for(const [id,p,U,prior] of data.filter(x=>x[1].length===n)){
  let candidates=f.frames.map((fr,h)=>{let z=f.ring.map(j=>f.rank[fr[p[j]]]), c=swapFloor(z);return [c+Math.max(Math.min(h,2*n-h),Math.floor((3*c-4)/2)),h,z,c];});
  let selected=[...new Set([0,prior,...candidates.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,6).map(x=>x[1])])];
  let best=[Infinity,Infinity,Infinity];
  for(let h of selected)for(let [i,pol,w] of [[0,0,0],[1,1,0],[2,1,.33]]){
   let x=run(n,pol,w,candidates[h][2],h,p);
   if(x[1]!==candidates[h][3])throw Error('wrong exchange count');
   best[i]=Math.min(best[i],x[0]);
  }
  let b=Math.min(...best),d=U-b;rows.push([U,b]);
  stats[0]+=U;stats[1]+=b;stats[2]+=d>0;stats[3]+=Math.max(d,0);stats[4]+=d===0;stats[5]+=selected.length*3;
 }
 return {n,stats,minGap:Math.min(...rows.map(([a,b])=>b-a)),maxGap:Math.max(...rows.map(([a,b])=>b-a))};
}
console.log([compare(75),compare(100)]);
