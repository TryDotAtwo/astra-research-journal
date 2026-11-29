function obstruction(lengths,merges){
 const n=lengths.length;
 if(n<3)throw Error("Need a simple cycle");
 const root=lengths.indexOf(Math.min(...lengths));
 if(lengths[root]===0)return false;
 // merges[i] interleaves chain i (0) and chain (i+1) mod n (1).
 const pairs=merges.map((w,i)=>{
   const f=new Int32Array(lengths[i]),g=new Int32Array(lengths[(i+1)%n]);let u=0,v=0;
   for(const b of w){if(!b)f[u++]=v;else g[v++]=u;}
   if(u!==f.length||v!==g.length)throw Error("Malformed merge");
   return [f,g];
 });
 for(const d of [-1,1])for(let k=0;k<lengths[root];k++){
   let i=root,j=k;
   for(let s=0;s<n&&j<lengths[i];s++){
     const q=(i+d+n)%n;
     j=d===1?pairs[i][0][j]:pairs[q][1][j];i=q;
   }
   if(i===root&&j<=k)return true;
 }
 return false;
}
function explicit(lengths,merges){
 const n=lengths.length, starts=[0];
 for(const k of lengths)starts.push(starts.at(-1)+k);
 const N=starts.at(-1),edges=Array.from({length:N},()=>[]),deg=new Int32Array(N);
 function edge(a,b){edges[a].push(b);deg[b]++;}
 for(let i=0;i<n;i++){
  const start=[starts[i],starts[(i+1)%n]],p=[0,0];let prev=-1;
  for(const b of merges[i]){const e=start[b]+p[b]++;if(prev>=0)edge(prev,e);prev=e;}
 }
 const queue=[];for(let k=0;k<N;k++)if(!deg[k])queue.push(k);
 for(let j=0;j<queue.length;j++)for(const k of edges[queue[j]])if(--deg[k]===0)queue.push(k);
 return queue.length!==N;
}
let count=0,cycles=0,seed=170501;
const r=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;};
function test(lengths,merges){
 const a=obstruction(lengths,merges),b=explicit(lengths,merges);
 if(a!==b)throw Error(JSON.stringify({lengths,merges,a,b}));
 count++;cycles+=Number(a);
}
for(let n=3;n<=12;n++)for(let k=0;k<5000;k++){
 const w=Array.from({length:n},()=>r(9));
 if(k%2)for(let i=0;i<n;i++)w[i]++;
 const merges=w.map((x,i)=>{let y=w[(i+1)%n],out=[];
  while(x+y){if(r(x+y)<x){out.push(0);x--;}else{out.push(1);y--;}}
  return out;
 });
 test(w,merges);
}
for(const n of [3,4,5,6,7,8,9,10,11,12]) {
 const w=Array(n).fill(1);
 const cyc=w.map(()=>[0,1]);
 if(!obstruction(w,cyc))throw Error("Single event cycle missed");
 test(w,cyc);
 const ac=w.map((_,i)=>i===0?[1,0]:[0,1]);
 if(obstruction(w,ac))throw Error("Broken cycle still detected");
 test(w,ac);
}
console.log({count,cycles});
