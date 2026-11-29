// Frontier dominance formulation and starting experiment: independent research collaborator.
// This file compares dominance as a separate arm under matched physical endpoints.
// Run: node reproduce-row-1067-frontier-dominance.mjs [--bench]
// Source word and semantic scope: ../task9-fixed-walk-segment-1067.md
// Timings are local to this JS implementation, not production performance.
const run = (bench) => {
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
function supports(h,d,s,maxNeg){const lo=h-(maxNeg-d),hi=terminal+(maxNeg-d),lowEnd=Math.min(h,terminal),highEnd=Math.max(h,terminal);let L=lowEnd,R=highEnd;for(let j=0;j<M;j++){if(s>>j&1)continue;const low=Math.min(...where[j].map(r=>r+N*Math.ceil((lo-r)/N)));const high=Math.max(...where[j].map(r=>r+N*Math.floor((hi-r)/N)));if(low>hi)return false;if(high<lowEnd)L=Math.min(L,high);if(low>highEnd)R=Math.max(R,low);}return (lowEnd-L)+(R-highEnd)<=maxNeg-d+Math.min(0,terminal-h);}
function gate(cap){let maxNeg=(cap-terminal)/2,s=close(0,0),queue=[[0,0,s]],seen=new Set(["0,0,"+s]),processed=0,generated=0,queries=0,rejects=0,pass=false;for(let k=0;k<queue.length;k++){const [h,d,s]=queue[k];processed++;if(h===terminal&&s===full)pass=true;if(d===maxNeg){queries++;pass=(h<=terminal&&tail(h,s))||pass;continue;}if(!supports(h,d,s,maxNeg)){rejects++;continue;}for(const dir of [1,-1]){const nh=h+dir,nd=d+(dir<0);if(nd>maxNeg||nh>terminal+maxNeg-nd)continue;generated++;const ns=close(nh,s),key=[nh,nd,ns].join(",");if(!seen.has(key)){seen.add(key);queue.push([nh,nd,ns]);}}}return {processed,generated,queries,rejects,pass};}
function jumpGate(cap, prune, dominance=false) {
  const maxNeg=(cap-terminal)/2, q=[[0,0,close(0,0)]],seen=new Set([q[0].join(",")]);
  const front=new Map([[0,[q[0]]]]);let expanded=0,comparisons=0,generated=0,queries=0,rejects=0,pass=false;
  for(let k=0;k<q.length;k++){
    const entry=q[k];if(entry[3])continue;expanded++;
    const [h,d,I]=entry;
    if(h===terminal&&I===full)pass=true;
    if(prune&&d===maxNeg){queries++;pass=(h<=terminal&&tail(h,I))||pass;continue;}
    if(prune&&!supports(h,d,I,maxNeg)){rejects++;continue;}
    for(const sign of [1,-1]){
      let l=Infinity;
      if(I===full){l=sign*(terminal-h);if(l<=0)continue;}
      else for(let j=0;j<M;j++)if(!(I>>j&1)&&(I&needs[j])===needs[j])for(const r of where[j])l=Math.min(l,mod(sign*(r-h))||N);
      if(!Number.isFinite(l))continue;
      const nh=h+sign*l,nd=d+(sign<0?l:0);
      if(nd>maxNeg||nh>terminal+maxNeg-nd)continue;
      generated++;
      const st=[nh,nd,close(nh,I)],key=st.join(",");
      if(dominance){
        const list=front.get(nh)??[];
        if(list.some(old=>{comparisons++;return old[1]<=nd&&(old[2]&st[2])===st[2];}))continue;
        const kept=list.filter(old=>{comparisons++;if(nd<=old[1]&&(st[2]&old[2])===old[2]){old[3]=true;return false;}return true;});
        kept.push(st);front.set(nh,kept);q.push(st);
      }else if(!seen.has(key)){seen.add(key);q.push(st);}
    }
  }
  return {processed:expanded,comparisons,generated,queries,rejects,pass};
}
const caps=Array.from({length:19},(_,i)=>21+2*i);const result=caps.map(cap=>({cap,tail:bfs(cap,true),extremes:gate(cap),jump:jumpGate(cap,false),stacked:jumpGate(cap,true),frontier:jumpGate(cap,true,true)}));
if(result.some(x=>x.tail.pass!==x.extremes.pass||x.jump.pass!==x.extremes.pass||x.stacked.pass!==x.extremes.pass||x.frontier.pass!==x.extremes.pass||x.extremes.pass!==(x.cap>=33)))throw Error("cap decisions");
for(const [cap, before, after] of [[31,1181,56],[33,1786,157]]){const r=result.find(x=>x.cap===cap);if(r.tail.generated!==before||r.extremes.generated!==after)throw Error("transition counts");}
const batches=(cap)=>{const times=[[],[]],rep=800;let sink=0;for(let k=0;k<9;k++)for(const i of [k%2,1-k%2]){const start=performance.now();for(let j=0;j<rep;j++)sink+=(jumpGate(cap,true,i===1)).generated;if(k>1)times[i].push(performance.now()-start);}const median=xs=>xs.slice().sort((a,b)=>a-b)[Math.floor(xs.length/2)];return {cap,rep,medianMs:times.map(median),sink};};
return {result, benchmark: bench?[batches(33),batches(43),batches(57)]:null};
};
console.log(JSON.stringify(run(process.argv.includes("--bench")),null,2));
