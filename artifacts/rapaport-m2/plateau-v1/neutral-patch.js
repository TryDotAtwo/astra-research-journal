'use strict';
const assert=require('node:assert/strict'), fs=require('node:fs'),crypto=require('node:crypto');
const {build,replay}=require('./exact-window-scan');
const raw=fs.readFileSync(process.argv[2]||'patch96.jsonl'),sourceSha=crypto.createHash('sha256').update(raw).digest('hex');
assert.equal(sourceSha,'4a161e459662f269d070a8566c1fb3beb36bb3c555685fa220a49dbbbfa853b6');
const [meta,...rows]=raw.toString().trim().split('\n').map(JSON.parse);
assert.equal(rows.length,96);assert.equal(new Set(rows.map(r=>r.id)).size,96);
const D=26,N=12, cap=128, map=new Map(), from='IKS', tally={rows:0,available:0,attempts:0,selectionProbes:0,scanProbes:0,crossingChecks:0,saved:0}, witness=[];
function seeds(s,d){
 const out=[];
 for(let a=0;a<s.length;a++){let k=0;
  for(let b=a+1;b<=Math.min(s.length,a+N);b++){
   k=d.trans[3*k+from.indexOf(s[b-1])];assert(k!==undefined);tally.selectionProbes++;
   const w=d.w[k];assert.equal(w.length,b-a);
   if(w!==s.slice(a,b))out.push({a,b,w});
  }
 }
 return out;
}
function cross(s,d,{a,b,w}){
 const p=s.slice(0,a)+w+s.slice(b);
 let best=null;
 for(let i=Math.max(0,a-D+1);i<b;i++){
  let k=0;
  for(let j=i+1;j<=Math.min(p.length,i+D);j++){
   k=d.trans[3*k+from.indexOf(p[j-1])];assert(k!==undefined);tally.scanProbes++;
   if(!((i<a&&j>a)||(i<b&&j>b)))continue;
   tally.crossingChecks++;
   const r=d.w[k], saving=j-i-r.length;
   if(saving>0&&(!best||saving>best.saving))best={i,j,r,saving};
  }
 }
 return best&&{...best,p,word:p.slice(0,best.i)+best.r+p.slice(best.j)};
}
for(const row of rows){
 const n=Number(row.n);assert([40,45,50].includes(n));assert(/^[IKS]+$/.test(row.word));assert.equal(row.word.length,Number(row.after));
 if(!map.has(n))map.set(n,build(n,D));const d=map.get(n),C=seeds(row.word,d);
 tally.rows++;tally.available+=C.length;
 let top=null, control=0;
 const take=Math.min(cap,C.length);
 for(let t=0;t<take;t++){
  const seed=C[Math.floor((t+.5)*C.length/take)];tally.attempts++;
  const q=cross(row.word,d,seed);
  if(!q)continue;
  assert.equal(replay(n,row.word),replay(n,q.p));assert.equal(replay(n,row.word),replay(n,q.word));control++;
  if(!top||q.saving>top.saving)top={...q,seed};
 }
 if(top){tally.saved+=top.saving;const {p,...rest}=top;witness.push({id:row.id,n,control,...rest});}
}
console.log(JSON.stringify({sourceSha,n:rows.length,neutralWidth:N,shorteningWidth:D,neutralCapPerRoute:cap,sampler:'deterministic evenly spaced over all differing canonical shortest replacements',tally,witness}));
