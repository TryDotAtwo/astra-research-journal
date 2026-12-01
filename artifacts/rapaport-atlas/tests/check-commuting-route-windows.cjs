// node check-commuting-route-windows.cjs rows.json
// Input: [{id, p: comma-separated zero-based literal permutation, w: dot-separated I/S/K word}]

function tryRows(rows){
 const all=[];
 for(const {id,p,w} of rows.map(r=>({...r,w:r.w.replaceAll('.', '')}))){
  const orig=p.split(',').map(Number);const n=orig.length,N=2*n;
  if(!/^[ISK]+$/.test(w))throw Error("unexpected word");
  const I=orig.map((_,i)=>i),K=I.slice();
  for(let i=0;i+1<n;i+=2)[I[i],I[i+1]]=[I[i+1],I[i]];
  for(let i=1;i+1<n;i+=2)[K[i],K[i+1]]=[K[i+1],K[i]];
  const frames=[orig.map((_,i)=>i)];
  for(let h=0;h<N-1;h++)frames.push((h%2?K:I).map(j=>frames.at(-1)[j]));
  function key(a){return a.slice().sort((x,y)=>x-y).join(",")}
  const pairs=frames.map(fr=>fr.slice(0,2)), ports=new Map();
  pairs.forEach((a,h)=>{const k=key(a);if(!ports.has(k))ports.set(k,[]);ports.get(k).push(h)});
  if(ports.size!==n||[...ports.values()].some(x=>x.length!==2))throw Error("exposure");
  function step(h,c){return (h+((h%2===0)===(c==="I")?1:-1)+N)%N}
  function walk(a,b){const d=(b-a+N)%N<=n?1:-1;let s="";while(a!==b){const next=(a+d+N)%N;s+=((d===1?a:next)%2?"K":"I");a=next}return s}
  const walks=frames.map((_,a)=>frames.map((_,b)=>walk(a,b)));
  function replay(s){let q=orig.slice();for(const c of s)if(c==="S")[q[0],q[1]]=[q[1],q[0]];else q=(c==="I"?I:K).map(i=>q[i]);return q.join(",")}
  const truth=orig.map((_,i)=>i).join(",");
  if(replay(w)!==truth)throw Error("incumbent replay");
  function solveB(seq,begin,end){
   const k=seq.length,P=seq.map(x=>pairs[x]),pr=P.map((e,j)=>P.slice(0,j).reduce((m,f,i)=>m|(e.some(x=>f.includes(x))?1<<i:0),0));
   if(pr.every((p,j)=>j===0||(p&(1<<(j-1)))))return null;
   const tab=Array.from({length:1<<k},()=>new Map());tab[0].set(begin,"");
   for(let m=0;m<(1<<k)-1;m++)for(const [h,s] of tab[m])for(let j=0;j<k;j++)if(!(m&(1<<j))&&((pr[j]&m)===pr[j])){
    for(const b of ports.get(key(P[j]))){const v=s+walks[h][b]+"S",t=tab[m|(1<<j)],u=t.get(b);if(u===undefined||v.length<u.length)t.set(b,v);}
   }
   let best=null;for(const [h,s] of tab.at(-1)){const v=s+walks[h][end];if(best===null||v.length<best.length)best=v}return best;
  }
  let word=w,passes=0,windows=0,alternatives=0;
  for(;passes<6;passes++){
   let events=[],h=0;for(let x=0;x<word.length;x++){const c=word[x];if(c==="S")events.push({i:x,h});else h=step(h,c)}
   let best=word;
   for(let j=0;j<events.length;j++)for(const k of [6,9,12]){
    if(j+k>events.length)continue;windows++;
    const left=j?events[j-1].i+1:0,right=j+k<events.length?events[j+k].i:word.length;
    const s=solveB(events.slice(j,j+k).map(x=>x.h),j?events[j-1].h:0,j+k<events.length?events[j+k].h:h);
    if(s===null)continue;alternatives++;
    if(word.length+s.length-(right-left)<best.length)best=word.slice(0,left)+s+word.slice(right);
   }
   if(best===word)break;
   if(replay(best)!==truth)throw Error("candidate replay");
   word=best;
  }
  all.push({id,n,U:w.length,L:word.length,windows,alternatives,passes,word})
 }return all;
}
const rows=JSON.parse(require('node:fs').readFileSync(process.argv[2],'utf8'));
console.log(JSON.stringify(tryRows(rows).map(({word,...metrics})=>metrics),null,2));
