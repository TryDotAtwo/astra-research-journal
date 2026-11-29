// Adapted from the journal's pinned replay of Mobius's frozen Task 9 row 1067 segment.
// Run: node reproduce-row-1067-tail.mjs
// Input: Mobius's published 48-letter prefix, frozen in ../task9-fixed-walk-segment-1067.md.
// Scope: fixed named exchanges and dependencies, fixed signed terminal head, one route segment.
const result = (() => {
const n=30, N=2*n, id=Array.from({length:n},(_,i)=>i);
const match=o=>{let a=id.slice();for(let i=o;i+1<n;i+=2)[a[i],a[i+1]]=[a[i+1],a[i]];return a;};
const G={I:match(0),K:match(1),S:[1,0,...id.slice(2)]}, perm=(a,g)=>g.map(i=>a[i]), frames=[id], swap=(a,i,j)=>{[a[i],a[j]]=[a[j],a[i]];};
const eq=(a,b)=>a.every((v,i)=>v===b[i]), mod=i=>(i%N+N)%N;
for(let h=0;h<N;h++)frames.push(perm(frames[h],G[h%2?"K":"I"]));
if(!eq(frames[N],id)||new Set(frames.slice(0,N).map(a=>a.join(","))).size!==N)throw Error("frame cycle");
const original="SKISKSKISKIKSKSKIKISKIKSKSKISKISKIKISKIKISKIKSKS", alternate="SKSIKSKSIKIKSKSKIKSIKIKSKSKSIKSIKIKSIKIKSIKIKSKS";
const bonds=frames.slice(0,N).map(a=>a.slice(0,2)), key=q=>q.slice().sort((a,b)=>a-b).join(",");
function walk(word){let h=0, neg=0, physical=id.slice(), direct=id.slice(), events=[];for(const c of word){direct=perm(direct,G[c]);if(c==="S"){const b=bonds[mod(h)],p=b.map(i=>physical[i]);events.push({b,p});swap(physical,...b);}else if(c===(mod(h)%2?"K":"I"))h++;else{h--;neg++;}}if(!eq(perm(physical,frames[mod(h)]),direct))throw Error("literal replay");return {h,neg,physical,direct,events};}
const a=walk(original),alt=walk(alternate), terminal=a.h, M=a.events.length, full=(1<<M)-1, needs=[], where=[], last=[];
for(let j=0;j<M;j++){const {b,p}=a.events[j];needs[j]=p.reduce((m,v)=>m|(last[v]===undefined?0:1<<last[v]),0);p.forEach(v=>last[v]=j);where[j]=bonds.map((c,h)=>key(c)===key(b)?h:-1).filter(h=>h>=0);}
if(terminal!==21||a.neg!==6||M!==15||alt.h!==terminal||!eq(a.direct,alt.direct))throw Error("input controls");
for(const [kind,x] of [["alternate",alt]]){let s=0;for(const e of x.events){const j=a.events.findIndex(t=>key(t.p)===key(e.p));if(j<0||s>>j&1||(s&needs[j])!==needs[j]||key(e.b)!==key(a.events[j].b))throw Error(kind);s|=1<<j;}if(s!==full)throw Error(kind);}
function close(h,s){const r=mod(h);for(let j=0;j<M;j++)if(!(s>>j&1)&&(s&needs[j])===needs[j]&&where[j].includes(r))s|=1<<j;return s;}
function tail(h,s){const at=[];for(let j=0;j<M;j++){if(s>>j&1)continue;let t=h;for(let i=0;i<j;i++)if(needs[j]>>i&1)t=Math.max(t,at[i]??h);at[j]=Math.min(...where[j].map(r=>r+N*Math.ceil((t-r)/N)));if(at[j]>terminal)return false;}return true;}
function bfs(cap,useTail){let maxNeg=(cap-terminal)/2,s=close(0,0),queue=[[0,0,s]],seen=new Set(["0,0,"+s]),processed=0,generated=0,queries=0;let pass=false;for(let k=0;k<queue.length;k++){const [h,d,s]=queue[k];processed++;if(h===terminal&&s===full)pass=true;if(useTail&&d===maxNeg){queries++;pass=tail(h,s)||pass;continue;}for(const dir of [1,-1]){const nh=h+dir,nd=d+(dir<0);if(nd>maxNeg||nh>terminal+maxNeg-nd)continue;generated++;const ns=close(nh,s),key=[nh,nd,ns].join(",");if(!seen.has(key)){seen.add(key);queue.push([nh,nd,ns]);}}}return {processed,generated,queries,pass};}
function idealDP(){const states=Array.from({length:1<<M},()=>new Map());states[0].set(0,0);for(let s=0;s<full;s++)for(const [h,cost] of states[s])for(let j=0;j<M;j++){if((s>>j&1)||(s&needs[j])!==needs[j])continue;const target=states[s|1<<j];for(const r of where[j])for(let t=r-N;t<=r+N;t+=N){const c=cost+Math.abs(t-h);if(c>33||c+Math.abs(t-terminal)>33)continue;if(c<(target.get(t)??Infinity))target.set(t,c);}}return Math.min(...Array.from(states[full],([h,c])=>c+Math.abs(h-terminal)));}
const results=[21,23,25,27,29,31,33].map(cap=>({cap,baseline:bfs(cap,false),tail:bfs(cap,true)})), opt=idealDP();
if(opt!==33||results.some(x=>x.baseline.pass!==x.tail.pass||x.tail.pass!==(x.cap===33)))throw Error("comparison");
const bs=where.map(r=>r[0]>>1), pred=needs.map((m,j)=>Array.from({length:j},(_,i)=>i).filter(i=>m>>i&1));
if(where.some(r=>r.length!==2||r[0]%2!==0||r[1]!==r[0]+1))throw Error("non-paired exposure");
const mr=(x,p)=>(x%p+p)%p, summary=[];
for(const sign of [1,-1]){
  const labels=bs.map(b=>sign>0?b:mr(-b-1,n));
  const arcs=pred.flatMap((ps,j)=>ps.map(i=>[i,j,mr(labels[j]-labels[i],n)]));
  if(arcs.some(([, ,delta])=>![0,1,n-1].includes(delta)))throw Error("non-local dependency");
  const back=arcs.filter(([, ,delta])=>delta===n-1);
  const possible=back.length?Array.from(new Set(back[0].slice(0,2).map(i=>labels[i]))).filter(c=>back.every(([u,v])=>labels[u]===c||labels[v]===c)):[];
  if(!back.length||possible.length)throw Error("expects empty backward-arc seam intersection");
  const thresholds=[];
  for(let x=0;x<N;x++){
    const y=sign*x+(sign<0?-1:0),c=Math.floor(y/2),a=labels.map(b=>mr(b-c,n)),q=[],t=[];
    for(let j=0;j<M;j++){
      q[j]=Math.max(0,...pred[j].map(i=>q[i]+Number(a[j]<a[i])));
      const lo=Math.max(0,...pred[j].map(i=>t[i]));
      t[j]=lo+Math.min(...where[j].map(r=>mr(sign*(r-x)-lo,N)));
      if(Math.max(0,2*(a[j]+n*q[j])-mr(y,2))!==t[j])throw Error("threshold disagreement");
    }
    thresholds.push(Math.max(...t));
  }
  if(thresholds.some(h=>h<=N))throw Error("one-lap completion found");
  summary.push({sign,starts:N,backwardArcs:back.length,possibleSeams:possible,fromLift0:thresholds[0],minimum:Math.min(...thresholds)});
}
if(summary[0].minimum!==119||summary[1].minimum!==289||summary[0].fromLift0!==120)throw Error("threshold control");
return {terminal,swaps:M,negative:a.neg,opt,summary};
})();
console.log(JSON.stringify(result, null, 2));
