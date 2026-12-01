// node check-literal-shortcuts.cjs rows.json
// Input [{id,p: comma-separated n=16 permutation,w: dot-separated I/S/K word}].
// Interior targets are relabelled to identity to share a reverse BFS ball across windows.

function suffix(rows) {
const n=16,alpha=String.fromCharCode(...Array.from({length:n},(_,i)=>65+i));
const I=Array.from({length:n},(_,i)=>i),K=I.slice(),S=I.slice();
for(let i=0;i+1<n;i+=2)[I[i],I[i+1]]=[I[i+1],I[i]];
for(let i=1;i+1<n;i+=2)[K[i],K[i+1]]=[K[i+1],K[i]];
[S[0],S[1]]=[S[1],S[0]];
const ops={I,S,K},labels=['I','S','K'];
function apply(p,c){let z='';for(const i of ops[c])z+=p[i];return z;}
function balls(start,lim){const seen=new Map([[start,'']]);let layer=[start];for(let d=0;d<lim;d++){
const nx=[];for(const x of layer)for(const c of labels){const y=apply(x,c);if(seen.has(y))continue;seen.set(y,seen.get(x)+c);nx.push(y);}
layer=nx;}return seen;}
const B=balls(alpha,14);
const ans=[];
for(const row of rows){const {id}=row,word=row.w.replaceAll('.','');const p=String.fromCharCode(...row.p.split(',').map(s=>65+Number(s)));
const states=[p];for(const c of word)states.push(apply(states.at(-1),c));
if(states.at(-1)!==alpha)throw Error("incumbent replay");
let best=word,results=[];
for(const r of [16,24,28,32]){const j=word.length-r,start=states[j],F=balls(start,Math.max(0,r-15));
let shortest=null;
for(const [x,s] of F){const t=B.get(x);if(t===undefined)continue;const v=s+t.split('').reverse().join('');if(v.length>=r)continue;if(shortest===null||v.length<shortest.length)shortest=v;}
if(shortest!==null){const v=word.slice(0,j)+shortest;let u=p;for(const c of v)u=apply(u,c);if(u!==alpha)throw Error("candidate replay");if(v.length<best.length)best=v;}
results.push([r,F.size,shortest?.length??r]);}
ans.push({id,U:word.length,L:best.length,results,word:best});}
return {reverse:B.size,ans};}

function interior(rows) {
const n=16,alpha=String.fromCharCode(...Array.from({length:n},(_,i)=>65+i));
const I=Array.from({length:n},(_,i)=>i),K=I.slice(),S=I.slice();
for(let i=0;i+1<n;i+=2)[I[i],I[i+1]]=[I[i+1],I[i]];
for(let i=1;i+1<n;i+=2)[K[i],K[i+1]]=[K[i+1],K[i]];
[S[0],S[1]]=[S[1],S[0]];
const ops={I,S,K},labels=['I','S','K'];
function apply(p,c){let z='';for(const i of ops[c])z+=p[i];return z;}
function balls(start,lim){const seen=new Map([[start,'']]);let layer=[start];for(let d=0;d<lim;d++){
const nx=[];for(const x of layer)for(const c of labels){const y=apply(x,c);if(seen.has(y))continue;seen.set(y,seen.get(x)+c);nx.push(y);}
layer=nx;}return seen;}
const B=balls(alpha,14);
const ans=[];
for(const row of rows){const {id}=row,word=row.w.replaceAll('.','');const p=String.fromCharCode(...row.p.split(',').map(s=>65+Number(s)));
const states=[p];for(const c of word)states.push(apply(states.at(-1),c));
if(states.at(-1)!==alpha)throw Error("incumbent replay");
let best=word,results=[];
for(const r of [24,30])for(let j=0;j+r<word.length;j+=Math.floor(r/3)){const target=states[j+r],labelToId=Object.fromEntries(Array.from(target, (c,i)=>[c,alpha[i]])),start=Array.from(states[j],c=>labelToId[c]).join(''),F=balls(start,Math.max(0,r-15));
let shortest=null;
for(const [x,s] of F){const t=B.get(x);if(t===undefined)continue;const v=s+t.split('').reverse().join('');if(v.length>=r)continue;if(shortest===null||v.length<shortest.length)shortest=v;}
if(shortest!==null){const v=word.slice(0,j)+shortest+word.slice(j+r);let u=p;for(const c of v)u=apply(u,c);if(u!==alpha)throw Error("candidate replay");if(v.length<best.length)best=v;}
results.push([r,F.size,shortest?.length??r,j]);}
ans.push({id,U:word.length,L:best.length,results,word:best});}
return {reverse:B.size,ans};}

const rows=JSON.parse(require('node:fs').readFileSync(process.argv[2],'utf8'));for(const [name,f] of [['suffix',suffix],['interior',interior]]){const x=f(rows);console.log(JSON.stringify({name,reverse:x.reverse,ans:x.ans.map(({word,...z})=>z)},null,2))}
