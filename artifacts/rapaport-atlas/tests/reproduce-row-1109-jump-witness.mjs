// node reproduce-row-1109-jumps-and-gates.mjs [--bench]
// Source: Mobius, CayleyPy Rapaport M2 Task 9 Rooms #1999 and public linked note revision 2.
// Public source link: https://rooms.dlgt.io/cayleypy-rapaportm2-solve-math-mystery-from-1959-926b?env=&section=discussion&after_seq=1998#message-1999
import assert from "node:assert/strict";import {createHash} from 'node:crypto';
const word="KSKSIKSKSKIKSKSKIKSKSKIKSKSKIKSIKIKSKSKIKSKSKIKSKSKIKSIKIKSKSIKSIKSKIKIKIKSKSIKSKIKIKSKSIKSKIKIKSKSIKSKIKIKSIKSKSIKSKSIKIKSIKSIKIKSKSKIKIKSKSIKSKIKIKIKSKSKIKSKSKIKIKSIKSIKSKSIKSIKSIKISKIKSKSKIKSKSKIKSKSKIKISKIKSKSKIKSKSKIKSKSKIKISKISKSKISKISKSKISKISKIKISKISKIKSKSKISKIKISKISKIKISKISKIKISKISKISKISKSKISKISKIKISKSKIKSKSKIKSKSKIKSKSKISKIKSKSKIKISKSKIKSKSKISKIKSKSKIKSKSKIKSKSKIKISKIKIKISKSKISKSKISKIKISKSKIKSKS", initial=[16,3,9,14,1,28,15,18,20,24,10,4,29,23,8,22,5,2,12,0,27,21,25,26,17,6,19,7,13,11];
assert.equal(word.length,407);assert.equal(createHash("sha256").update(word).digest("hex"),"2a554c8b9a40b98d0ad6bb26339c250d35d8ef064e8f414f7f11169637bac6d9");
const n=30,N=2*n,id=Array.from({length:n},(_,i)=>i);
const match=o=>{let a=id.slice();for(let i=o;i+1<n;i+=2)[a[i],a[i+1]]=[a[i+1],a[i]];return a;};
const G={I:match(0),K:match(1),S:[1,0,...id.slice(2)]};
const perm=(a,g)=>g.map(i=>a[i]),mod=i=>(i%N+N)%N,frames=[id];
for(let i=0;i<N;i++)frames.push(perm(frames[i],G[i%2?"K":"I"]));
assert.deepEqual(frames[N],id);
assert.deepEqual([...word].reduce((a,c)=>perm(a,G[c]),initial),id);
const k=q=>q.slice().sort((x,y)=>x-y).join(","),bonds=frames.slice(0,N).map(a=>a.slice(0,2));
function data(seg){let h=0,physical=id.slice(),direct=id.slice(),ev=[],dir=[],prev=0,turn=0;for(const c of seg){direct=perm(direct,G[c]);if(c==="S"){const b=bonds[mod(h)],p=b.map(i=>physical[i]);ev.push({b,p});[physical[b[0]],physical[b[1]]]=[physical[b[1]],physical[b[0]]];}
 else{const s=(c===(mod(h)%2?"K":"I"))?1:-1;dir.push(s);if(prev&&s!==prev)turn++;prev=s;h+=s;}}
 assert.deepEqual(perm(physical,frames[mod(h)]),direct);
 return {h,ev,steps:dir.length,turn,span:Math.abs(h)};}
const idx=[...word].flatMap((c,i)=>c==="S"?[i]:[]);
const cand=idx.slice(0,-14).map((start,q)=>{const end=idx[q+14]+1,seg=word.slice(start,end);return {start,end,seg,...data(seg)};});
const a=cand.slice().sort((a,b)=>b.span-a.span||a.start-b.start)[0];
const b=cand.filter(x=>x.start>=a.end||x.end<=a.start).sort((a,b)=>b.turn-a.turn||a.start-b.start)[0];
function check(w){
 const {h,ev,steps}=w,M=ev.length,full=(1<<M)-1,sign=h<0?-1:1,terminal=Math.abs(h),needs=[],where=[],last=[];
 for(let j=0;j<M;j++){const {b,p}=ev[j];needs[j]=p.reduce((m,v)=>m|(last[v]===undefined?0:1<<last[v]),0);p.forEach(v=>last[v]=j);where[j]=bonds.map((c,t)=>k(c)===k(b)?mod(sign*t):-1).filter(t=>t>=0);}
 function close(h,s){const r=mod(h);for(let j=0;j<M;j++)if(!(s>>j&1)&&(s&needs[j])===needs[j]&&where[j].includes(r))s|=1<<j;return s;}
function tail(h,s){const at=[];for(let j=0;j<M;j++){if(s>>j&1)continue;let t=h;for(let i=0;i<j;i++)if(needs[j]>>i&1)t=Math.max(t,at[i]??h);at[j]=Math.min(...where[j].map(r=>r+N*Math.ceil((t-r)/N)));if(at[j]>terminal)return false;}return true;}
function bfs(cap,useTail){let maxNeg=(cap-terminal)/2,s=close(0,0),queue=[[0,0,s]],seen=new Set(["0,0,"+s]),processed=0,generated=0,queries=0;let pass=false;for(let k=0;k<queue.length;k++){const [h,d,s]=queue[k];processed++;if(h===terminal&&s===full)pass=true;if(useTail&&d===maxNeg){queries++;pass=tail(h,s)||pass;continue;}for(const dir of [1,-1]){const nh=h+dir,nd=d+(dir<0);if(nd>maxNeg||nh>terminal+maxNeg-nd)continue;generated++;const ns=close(nh,s),key=[nh,nd,ns].join(",");if(!seen.has(key)){seen.add(key);queue.push([nh,nd,ns]);}}}return {processed,generated,queries,pass};}
function idealDP(){const states=Array.from({length:1<<M},()=>new Map());states[0].set(0,0);for(let s=0;s<full;s++)for(const [h,cost] of states[s])for(let j=0;j<M;j++){if((s>>j&1)||(s&needs[j])!==needs[j])continue;const target=states[s|1<<j];for(const r of where[j])for(let t=r-N;t<=r+N;t+=N){const c=cost+Math.abs(t-h);if(c>33||c+Math.abs(t-terminal)>33)continue;if(c<(target.get(t)??Infinity))target.set(t,c);}}return Math.min(...Array.from(states[full],([h,c])=>c+Math.abs(h-terminal)));}
function supports(h,d,s,maxNeg){const lo=h-(maxNeg-d),hi=terminal+(maxNeg-d),lowEnd=Math.min(h,terminal),highEnd=Math.max(h,terminal);let L=lowEnd,R=highEnd;for(let j=0;j<M;j++){if(s>>j&1)continue;const low=Math.min(...where[j].map(r=>r+N*Math.ceil((lo-r)/N)));const high=Math.max(...where[j].map(r=>r+N*Math.floor((hi-r)/N)));if(low>hi)return false;if(high<lowEnd)L=Math.min(L,high);if(low>highEnd)R=Math.max(R,low);}return (lowEnd-L)+(R-highEnd)<=maxNeg-d+Math.min(0,terminal-h);}
function gate(cap){let maxNeg=(cap-terminal)/2,s=close(0,0),queue=[[0,0,s]],seen=new Set(["0,0,"+s]),processed=0,generated=0,queries=0,rejects=0,pass=false;for(let k=0;k<queue.length;k++){const [h,d,s]=queue[k];processed++;if(h===terminal&&s===full)pass=true;if(d===maxNeg){queries++;pass=(h<=terminal&&tail(h,s))||pass;continue;}if(!supports(h,d,s,maxNeg)){rejects++;continue;}for(const dir of [1,-1]){const nh=h+dir,nd=d+(dir<0);if(nd>maxNeg||nh>terminal+maxNeg-nd)continue;generated++;const ns=close(nh,s),key=[nh,nd,ns].join(",");if(!seen.has(key)){seen.add(key);queue.push([nh,nd,ns]);}}}return {processed,generated,queries,rejects,pass};}
function jumpGate(cap, prune) {
  const maxNeg=(cap-terminal)/2, q=[[0,0,close(0,0)]],seen=new Set([q[0].join(",")]);
  let generated=0,queries=0,rejects=0,pass=false;
  for(let k=0;k<q.length;k++){
    const [h,d,I]=q[k];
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
      if(!seen.has(key)){seen.add(key);q.push(st);}
    }
  }
  return {processed:q.length,generated,queries,rejects,pass};
}

 function literalWitness(cap,source,events,sign){
 const maxNeg=(cap-terminal)/2,root=[0,0,close(0,0),null],queue=[root],seen=new Set([root.slice(0,3).join(",")]);
 let final=null,tailEnd=false;
 for(let i=0;i<queue.length;i++){
  const q=queue[i],[h,d,I]=q;
  if(h===terminal&&I===full){final=q;break;}
  if(d===maxNeg){if(h<=terminal&&tail(h,I)){final=q;tailEnd=true;break;}continue;}
  if(!supports(h,d,I,maxNeg))continue;
  for(const dir of [-1,1]){
   let l=Infinity;if(I===full){l=dir*(terminal-h);if(l<=0)continue;}
   else for(let j=0;j<M;j++)if(!(I>>j&1)&&(I&needs[j])===needs[j])for(const r of where[j])l=Math.min(l,mod(dir*(r-h))||N);
   if(!Number.isFinite(l))continue;
   const nh=h+dir*l,nd=d+(dir<0?l:0);
   if(nd>maxNeg||nh>terminal+maxNeg-nd)continue;
   const st=[nh,nd,close(nh,I),q],key=st.slice(0,3).join(",");
   if(!seen.has(key)){seen.add(key);queue.push(st);}
  }
 }
 if(!final)throw Error("no witness");let chain=[];for(let q=final;q;q=q[3])chain.push(q);chain.reverse();
 let x=0,I=0,w="",m=0,h=0;const phys=id.slice(),same=(a,b)=>[...a].sort((x,y)=>x-y).join() === [...b].sort((x,y)=>x-y).join();
 function emit(newI){for(let j=0;j<M;j++)if((newI>>j&1)&&!(I>>j&1)){
  const bond=bonds[mod(h)],ev=events[j];if((I&needs[j])!==needs[j]||!same(bond,ev.b)||!same(bond.map(i=>phys[i]),ev.p))throw Error("bad named event");
  [phys[bond[0]],phys[bond[1]]]=[phys[bond[1]],phys[bond[0]]];w+="S";I|=1<<j;
 }}
 function advance(target){const d=Math.sign(target-x);while(x!==target){const base=mod(h)%2?"K":"I";w+=(d*sign>0)?base:(base==="K"?"I":"K");x+=d;h+=d*sign;m++;emit(close(x,I));}}
 emit(root[2]);for(const q of chain.slice(1)){advance(q[0]);if(I!==q[2])throw Error("ideal mismatch");}if(tailEnd)advance(terminal);
 const literal=(s)=>[...s].reduce((p,c)=>perm(p,G[c]),id);
 if(I!==full||x!==terminal||h!==sign*terminal||m!==cap||w.length!==cap+M||literal(w).join()!==literal(source).join())throw Error("literal endpoint/length");
 return {word:w,movement:m,swaps:M,signedEnd:h,tailEnd};
}
const caps=Array.from({length:(steps-terminal)/2+1},(_,i)=>terminal+2*i);const rows=[];
 for(const cap of caps){const e=gate(cap),j=jumpGate(cap,true),u=bfs(cap,false);assert.equal(e.pass,j.pass);assert.equal(e.pass,u.pass);rows.push({cap,e,j,u});if(e.pass)break;}
 assert.equal(rows.at(-1).e.pass,true);
 const cap=rows.at(-1).cap, times=[[],[]], reps=600;
 let checksum=0;
 if(process.argv.includes("--bench"))for(let k=0;k<9;k++)for(const i of [k%2,1-k%2]){const start=performance.now();for(let j=0;j<reps;j++)checksum+=(i===0?gate(cap):jumpGate(cap,true)).generated;if(k>1)times[i].push(performance.now()-start);}
 const med=xs=>xs.slice().sort((a,b)=>a-b)[Math.floor(xs.length/2)]??null;
 return {start:w.start,end:w.end,witness:literalWitness(cap,w.seg,ev,sign)};
}
const got=[check(a),check(b)];
let combined=word;
for(const z of got.slice().sort((u,v)=>v.start-u.start)){
 assert.equal(z.witness.word.length,z.end-z.start);combined=combined.slice(0,z.start)+z.witness.word+combined.slice(z.end);
}
assert.deepEqual([...combined].reduce((a,c)=>perm(a,G[c]),initial),id);
assert.equal(combined.length,407);
assert.equal(createHash("sha256").update(combined).digest("hex"),"cddce7347c32f440b4ab9e39c3274ff3e3790950deb4873e3512ae7d31187ba9");
console.log(JSON.stringify({got,wholeRow:"replayed; 407 letters",changedPositions:[...combined].filter((c,i)=>c!==word[i]).length}));