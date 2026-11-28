'use strict';
const assert=require('node:assert/strict');
const chars='IKS';
const identity=n=>String.fromCharCode(...Array.from({length:n},(_,i)=>i+33));
function move(s,c) {
 const a=s.split('');
 for(let j=c==='K'?1:0;j+1<a.length;j+=2) {
  [a[j],a[j+1]]=[a[j+1],a[j]];
  if(c==='S')break;
 }
 return a.join('');
}
function build(n,L) {
 if(!Number.isInteger(n)||n<3||!Number.isInteger(L)||L<1)throw Error('bad n or width');
 const ref=Math.min(n,2*L+3), id=identity(ref);
 const s=[id], index=new Map([[id,0]]), w=[''], trans=[];
 for(let i=0;i<s.length;i++){
  if(w[i].length===L)break;
  for(const c of chars){
   const e=move(s[i],c);
   if(!index.has(e)){index.set(e,s.length);s.push(e);w.push(w[i]+c);}
   trans.push(index.get(e));
  }
 }
 return {L,ref,w,trans:Uint32Array.from(trans)};
}
function shortenOnce(word,d,from=1) {
 if(/[^IKS]/.test(word))throw Error('unrecognized move');
 let best=null, probes=0;
 for(let i=0;i<word.length;i++){
  let at=0;
  for(let j=i;j<Math.min(i+d.L,word.length);j++){
   at=d.trans[3*at+chars.indexOf(word[j])];
   assert(at!==undefined);probes++;
   const width=j-i+1, gain=width-d.w[at].length;
   if(width>=from&&gain>0&&(!best||gain>best.gain))best={i,j:j+1,gain,replacement:d.w[at]};
  }
 }
 return {probes,best,word:best?word.slice(0,best.i)+best.replacement+word.slice(best.j):word};
}
function replay(n,word) {
 const a=Array.from({length:n},(_,i)=>i);
 for(const c of word){
  for(let j=c==='K'?1:0;j+1<n;j+=2){const t=a[j];a[j]=a[j+1];a[j+1]=t;if(c==='S')break;}
 }
 return a.join(',');
}
if(require.main===module) {
 const sample='SKSKSKIKSKSKS';
 let assertions=0;
 for(const n of [8,16,39,40,64]){
  const d=build(n,18);
  assert.equal(shortenOnce(sample,build(n,10)).best,null);
  const x=shortenOnce(sample,d);
  assert.equal(x.best.gain,2);
  assert.equal(replay(n,sample),replay(n,x.word));
  assertions+=3;
 }
 const L=18,d=build(64,L);
 assert.equal(d.w.length,13113);
 let routes=0,savings=0,probes=0;
 let seed=0x01020304;
 function pick(k){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed>>>13)%k;}
 // Controlled planted witness, not official or representative routes.
 for(const n of [39,40,41,64,128])for(let trial=0;trial<20;trial++){
  let r='';
  for(let j=0;j<400;j++){const a=[...chars].filter(c=>!r.endsWith(c));r+=a[pick(a.length)];}
  const cut=100+pick(200);r=r.slice(0,cut)+sample+r.slice(cut);
  const z=shortenOnce(r,d);
  assert(z.best.gain>=2);assert.equal(replay(n,r),replay(n,z.word));
  routes++;savings+=z.best.gain;probes+=z.probes;
 }
 console.log(JSON.stringify({states:d.w.length,buildAt:d.ref,labeledTransitions:d.trans.length,positiveControls:routes,witnessChecks:assertions,probes,savings,scope:'planted synthetic controls only'}));
}
module.exports={build,shortenOnce,replay};
