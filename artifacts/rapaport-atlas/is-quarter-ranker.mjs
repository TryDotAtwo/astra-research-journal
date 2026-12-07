export function makeISRanker(n) {
 if(!Number.isInteger(n)||n<4||n>18)throw new RangeError("n must be 4..18");
 const fact=[1];for(let i=1;i<=n;i++)fact[i]=fact[i-1]*i;
 const base=Array.from({length:n},(_,i)=>i);
 const choose2=m=>m*(m-1)/2;
 const before=(m,i)=>i*(m-1)-i*(i-1)/2;
 const pairRank=(m,a,b)=>before(m,a)+b-a-1;
 function popPair(xs,r){
   const m=xs.length;let a=0;while(r>=m-a-1){r-=m-a-1;a++;}
   const b=a+1+r,out=[xs[a],xs[b]];xs.splice(b,1);xs.splice(a,1);return out;
 }
 function rank(p) {
  if(p.length!==n||new Set(p).size!==n||Array.from(p).some(x=>!Number.isInteger(x)||x<0||x>=n))throw new RangeError("not a permutation");
  const x=Array.from(p);
  if(x[0]>x[1])[x[0],x[1]]=[x[1],x[0]];
  if(x[2]>x[3])for(let i=2;i+1<n;i+=2)[x[i],x[i+1]]=[x[i+1],x[i]];
  const r1=pairRank(n,x[0],x[1]);let rest=base.filter(t=>t!==x[0]&&t!==x[1]);
  const r2=pairRank(n-2,rest.indexOf(x[2]),rest.indexOf(x[3]));
  rest=rest.filter(t=>t!==x[2]&&t!==x[3]);
  let r=(r1*choose2(n-2)+r2)*fact[n-4];
  for(let i=4;i<n;i++){let j=rest.indexOf(x[i]);r+=j*fact[n-1-i];rest.splice(j,1);}
  return r;
 }
 function unrank(r) {
  if(!Number.isSafeInteger(r)||r<0||r>=fact[n]/4)throw new RangeError("rank outside quotient");
  const a=Math.floor(r/fact[n-4]),m=choose2(n-2),rest=base.slice(),p=[...popPair(rest,Math.floor(a/m)),...popPair(rest,a%m)];
  r%=fact[n-4];for(let i=4;i<n;i++){let f=fact[n-1-i];p.push(rest.splice(Math.floor(r/f),1)[0]);r%=f;}
  return p;
 }
 return {rank,unrank,size:fact[n]/4};
}