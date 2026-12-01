function run(n,policy,lambda=0,look=1){
 const k=Math.round(n**(1/3)), p=[];
 for(let a=0;a<k;a++) for(let j=a;j<n;j+=k)p.push(j);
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
  let choices=[];
  function apply(q,side,j){
   if(!side){if(j+1<n)[q[j],q[j+1]]=[q[j+1],q[j]];else [q[j],q[0]]=[q[0]+n,q[j]-n];}
   else {const t=via(q);const i=norm(t[j],n),ii=norm(t[(j+1)%n],n);q[i]++;q[ii]--;}
  }
  for(let side=0;side<2;side++)for(let j=0;j<n;j++){
   let a=side?inv:q;if(a[j]<=a[(j+1)%n]+(j===n-1?n:0))continue;
   for(let p=2*j;p<=2*j+1;p++)choices.push([dist(heads[side],p),side,j,p]);
  }
  choices.sort((a,b)=>a[0]-b[0]);
  choices=choices.slice(0,policy);
  let z=null;
  for(let [gap,side,j,p] of choices){
   let b=q.slice();apply(b,side,j);let iv=via(b);
   let next=2*n;
   for(let s=0;s<2;s++){let a=s?iv:b,h=s===side?p:heads[s];
    for(let i=0;i<n;i++)if(a[i]>a[(i+1)%n]+(i===n-1?n:0))
     next=Math.min(next,dist(h,2*i),dist(h,2*i+1));
   }
   if(next===2*n)next=dist(p,heads[1-side]);
   let score=gap+look*next+lambda*(dist(p,heads[1-side])-dist(heads[0],heads[1]));
   if(!z||score<z[0])z=[score,side,j,p];
  }
  if(!z)throw Error('no affine descent');
  const [,side,j,port]=z;
  move(heads[side],port,tapes[side]);heads[side]=port;tapes[side].push('S');
  apply(q,side,j);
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
for(let n of [24,48,96,192]){let rows=[];for(let w of [0,.33])for(let l of [.5,1,1.5])rows.push([w,l,...run(n,10,w,l)]);rows.sort((a,b)=>a[2]-b[2]);console.log(n,rows);}
