// Checks the one-use edge endpoint formula and paid construction; scope n=3..16.
const mod=(x,n)=>(x%n+n)%n;
const ident=(n)=>Array.from({length:n},(_,i)=>i);
function endpoint(n,order){const b=ident(n);for(const e of order){const f=(e+1)%n;[b[e],b[f]]=[b[f],b[e]];}const p=ident(n);b.forEach((x,i)=>p[x]=i);return p;}
function literal(n,order){
 const cycle=[0,...ident(Math.floor(n/2)).map(i=>2*i+1),...ident(Math.floor((n-1)/2)).map(i=>2*(Math.floor((n-1)/2)-i))];
 const b=ident(n),idx=ident(n);cycle.forEach((x,i)=>idx[x]=i);
 let frame=0, moves=0;
 const gen=(g)=>{for(let k=g==="K"?1:0;k<(g==="S"?1:n-1);k+=2)[b[k],b[k+1]]=[b[k+1],b[k]];moves++;};
 function turn(e){let d=mod(e-frame,n);if(d>n/2)d-=n;for(let k=0;k<Math.abs(d);k++){gen(d>0?"I":"K");gen(d>0?"K":"I");}frame=e;}
 for(const e of order){turn(e);gen("S");}turn(0);
 const p=ident(n);b.forEach((x,i)=>p[idx[x]]=idx[i]);return {p,moves};
}
function predicted(n,plus){const p=ident(n);for(const sign of [true,false]){const set=ident(n).filter(i=>plus(i)===sign);set.forEach((x,k)=>p[x]=set[mod(k+(sign?1:-1),set.length)]);}return p;}
function orderFor(n,plus){
 const source=ident(n).find(e=>plus(e)&&!plus((e+1)%n));
 const nplus=ident(n).filter(plus).length;
 const step=(nplus <= n-nplus)?1:-1;
 const ring=ident(n).map(k=>mod(source+k*step,n));
 function backwards(i){return step===1?plus(ring[i+1]):!plus(ring[i]);}
 const order=[];
 for(let i=0;i<n;){let j=i;while(j<n-1&&backwards(j))j++;for(let h=j;h>=i;h--)order.push(ring[h]);i=j+1;}
 return order;
}
function perms(a,at,fn){if(at===a.length){fn(a);return;}for(let i=at;i<a.length;i++){[a[at],a[i]]=[a[i],a[at]];perms(a,at+1,fn);[a[at],a[i]]=[a[i],a[at]];}}

// p[j] is the target site of the token at j, in IK cycle coordinates.
// Null means no exact labelled endpoint in this restricted one-use class.
function oneUseSchedule(p){
 const n=p.length;
 if(n<3||new Set(p).size!==n||p.some(x=>!Number.isInteger(x)||x<0||x>=n))throw Error("Expected a permutation on at least three sites.");
 const group=Array(n).fill(-1); let count=0;
 for(let j=0;j<n;j++)if(group[j]===-1){
  if(count===2)return null;
  for(let k=j;group[k]===-1;k=p[k])group[k]=count;
  count++;
 }
 if(count!==2)return null;
 for(let id=0;id<2;id++){
  const plus=i=>group[i]===id;
  if(predicted(n,plus).some((x,j)=>x!==p[j]))continue;
  const order=orderFor(n,plus), parts=[];let exposed=0;
  function turn(e){
   let d=mod(e-exposed,n);if(d>n/2)d-=n;
   parts.push(d>=0?"IK".repeat(d):"KI".repeat(-d));exposed=e;
  }
  for(const e of order){turn(e);parts.push("S");}turn(0);
  return {order,word:parts.join("")};
 }
 return null;
}

// Named start and target are both in natural physical site order.
function oneUseFromBoards(start,target){
 const {ordinaryReplay}=require("./replay-task9-ordinary.js");
 const {p}=ordinaryReplay(start,"",target);
 return oneUseSchedule(p);
}

// A prescribed accumulated I/K frame D is not a free target relabeling.
function oneUseScheduleToFrame(p,frame){
 const n=p.length, {sign,c}=frame;
 if(n<3||!Number.isSafeInteger(c)||(sign!==1&&sign!==-1)||new Set(p).size!==n||
    p.some(x=>!Number.isInteger(x)||x<0||x>=n))throw Error("Expected a permutation and a dihedral frame.");
 const shift=mod(c,n), residual=Array.from({length:n},(_,j)=>p[mod(sign*(j-shift),n)]);
 const repair=oneUseSchedule(residual);
 if(!repair)return null;
 let steps=shift;
 if(steps>n/2)steps-=n;
 const pref=(sign===-1?"K":"")+(steps>=0?"KI".repeat(steps):"IK".repeat(-steps));
 // The local bond order becomes D^{-1} of those bonds in the original frame.
 const order=repair.order.map(e=>{
  const a=mod(sign*(e-shift),n), b=mod(sign*(e+1-shift),n);
  return b===mod(a+1,n)?a:b;
 });
 return {word:pref+repair.word,order,frame:{sign,c:shift}};
}

// Null means the 3n lower bound is not tight for this named endpoint
// in the frame-returning one-use class. The equality shortcut needs n>=4.
function oneUseAt3n(p){
 const n=p.length;
 if(n<4||new Set(p).size!==n||p.some(x=>!Number.isInteger(x)||x<0||x>=n))
  throw Error("Expected a permutation on at least four sites.");
 for(const first of ["I","K"])for(const lastZero of [false,true]){
  let s=1,c=0;const order=[],word=[],seen=new Uint8Array(n);
  for(let t=0;t<=2*n;t++){
   const a=mod(-s*c,n),b=mod(s*(1-c),n),e=b===mod(a+1,n)?a:b;
   if(!seen[e]&&(!lastZero||e!==0||t===2*n)){
    seen[e]=1;order.push(e);word.push("S");
   }
   if(t<2*n){
    const h=t%2===0?first:first==="I"?"K":"I";
    word.push(h);s=-s;c=mod((h==="I"?1:0)-c,n);
   }
  }
  if(order.length===n&&endpoint(n,order).every((x,j)=>x===p[j]))
   return {order,word:word.join("")};
 }
 return null;
}

if(require.main===module){
if(oneUseSchedule(ident(8))!==null || oneUseSchedule([1,2,3,0,5,6,7,4])!==null)
 throw Error("bad endpoints passed");
let rules=0,words=0;
for(let n=3;n<=16;n++){
 const predictedEndpoints=new Set();
 for(let mask=1;mask<(1<<n)-1;mask++){
  const plus=i=>Boolean(mask&(1<<i));
  const p=predicted(n,plus), order=orderFor(n,plus), out=literal(n,order);
  const candidate=oneUseSchedule(p);
  if(!candidate || candidate.word.length!==literal(n,candidate.order).moves ||
     endpoint(n,candidate.order).toString()!==p.toString() || candidate.word.length>7*n)
    throw Error("public API mismatch");
  const t=ident(n);order.forEach((e,i)=>t[e]=i);
  if(ident(n).some(i=>plus(i)!==(t[i]<t[mod(i-1,n)]))||p.toString()!==out.p.toString()||out.moves>7*n)throw Error(JSON.stringify({n,mask,p,out,order}));
  predictedEndpoints.add(p.toString());rules++;
 }
 if(n<=8){
  const actual=new Set();
  perms(ident(n),0,ord=>{actual.add(endpoint(n,ord).toString());words++;});
  if(actual.size!==predictedEndpoints.size||[...actual].some(x=>!predictedEndpoints.has(x)))throw Error("endpoint exhaustion");
 }
}
console.log({rules,words});

}
module.exports={oneUseSchedule,oneUseFromBoards,oneUseScheduleToFrame,oneUseAt3n};
