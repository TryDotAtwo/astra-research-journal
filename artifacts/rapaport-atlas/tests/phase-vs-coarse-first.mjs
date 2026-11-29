// Exact full-phase vs. coarse-first cost screen for prescribed reduced bond words.
function phaseCompare(b,s,origin){
 const memo=new Map();
 const cmp=(a,b,idx)=>a[idx]-b[idx]||a[1-idx]-b[1-idx];
 const cost=(a,b)=>[Math.abs(a-b),Math.abs((a>>1)-(b>>1))];
 function f(t,p,h){
  const k=p.join(',')+':'+h;if(memo.has(k))return memo.get(k);
  if(p.every((v,i)=>v===b[i].length)){const x=cost(h,origin);return [x,x];}
  const out=[[Infinity,Infinity],[Infinity,Infinity]];
  for(let i=0;i<b.length;i++){const x=b[i][p[i]];if(!x||x[0]!==t[i]||x[1]!==t[i+1])continue;
   const u=t.slice(),v=p.slice();[u[i],u[i+1]]=[u[i+1],u[i]];v[i]++;
   for(let j=2*i;j<=2*i+1;j++){const r=f(u,v,j),c=cost(h,j);for(let idx=0;idx<2;idx++){const a=[r[idx][0]+c[0],r[idx][1]+c[1]];if(cmp(a,out[idx],idx)<0)out[idx]=a;}}
  }
  memo.set(k,out);return out;
 }
 return f(s,b.map(()=>0),origin);
}
let seed=420170811;
const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;};
for(let i=0;i<25000;i++){
 const n=4+rnd(7),colors=3+rnd(2),s=Array.from({length:n},()=>rnd(colors));
 const a=s.slice(),b=Array.from({length:n-1},()=>[]),o=rnd(2*(n-1)),k=3+rnd(12);
 for(let j=0;j<k;j++){
  const good=b.map((_,l)=>l).filter(l=>a[l]<a[l+1]); if(!good.length)break;
  const l=good[rnd(good.length)]; b[l].push([a[l],a[l+1]]);
  [a[l],a[l+1]]=[a[l+1],a[l]];
 }
 const cost=phaseCompare(b,s,o);
 if(!Number.isFinite(cost[0][0])||cost[0][0]!==cost[1][0])throw Error(JSON.stringify({s,b,o,cost}));
}
console.log({checked:25000,counterexamples:0});
