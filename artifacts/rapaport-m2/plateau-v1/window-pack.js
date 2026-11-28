'use strict';
const assert=require('node:assert/strict');
const {build,shortenOnce,replay}=require('./exact-window-scan.js');
const chars='IKS';
function pack(word,d){
 if(/[^IKS]/.test(word))throw Error('unrecognized move');
 const n=word.length,gain=new Uint32Array(n+1),parent=new Array(n+1);
 let probes=0;
 for(let i=0;i<n;i++){
  if(gain[i]>=gain[i+1]){gain[i+1]=gain[i];parent[i+1]=[i,word[i],0];}
  let state=0;
  for(let j=i+1;j<=Math.min(n,i+d.L);j++){
   state=d.trans[3*state+chars.indexOf(word[j-1])];probes++;
   assert(state!==undefined);
   const r=d.w[state],saving=j-i-r.length;
   if(saving>0&&gain[i]+saving>gain[j]){
    gain[j]=gain[i]+saving;parent[j]=[i,r,saving];
   }
  }
 }
 const words=[],edits=[];
 for(let j=n;j>0;){
  const [i,r,k]=parent[j];words.push(r);if(k)edits.push({i,j,r,k});j=i;
 }
 const out=words.reverse().join('');
 assert.equal(n-out.length,gain[n]);
 return {out,probes,saving:gain[n],edits:edits.reverse()};
}
function control(){
 const n=8, caps=[3,5,7], ds=caps.map(L=>build(n,L));
 let words=[''],checked=0;
 // Independent depth-to-endpoint table, then exhaustive partition recursion.
 let layer=[''];const dist=new Map([[replay(n,''),0]]);
 for(let k=1;k<=7;k++){
  layer=layer.flatMap(s=>[...chars].map(c=>s+c));
  for(const s of layer){const v=replay(n,s);if(!dist.has(v))dist.set(v,k);}
 }
 for(let len=1;len<=7;len++){
  words=words.flatMap(s=>[...chars].map(c=>s+c));
  for(const s of words){
   for(const d of ds){
   function enumerate(i){
    if(i===len)return 0;
    let best=Infinity;
    for(let j=i+1;j<=Math.min(len,i+d.L);j++)best=Math.min(best,dist.get(replay(n,s.slice(i,j)))+enumerate(j));
    return best;
   }
   const p=pack(s,d);assert.equal(p.out.length,enumerate(0));
   assert.equal(replay(n,s),replay(n,p.out));checked++;
   }
  }
 }
 const dl=build(64,18), sample='SKSKSKIKSKSKS';
 let seed=0x01020304;function pick(k){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed>>>13)%k;}
 let routes=0,packedGain=0,singleGain=0,probes=0,edits=0;
 for(const n of [39,40,41,64,128])for(let t=0;t<20;t++){
  let r='';for(let j=0;j<400;j++){const a=[...chars].filter(c=>!r.endsWith(c));r+=a[pick(a.length)];}
  const c=100+pick(200);r=r.slice(0,c)+sample+r.slice(c);
  const z=pack(r,dl),x=shortenOnce(r,dl);
  assert(z.saving>=x.best.gain);assert.equal(z.probes,x.probes);
  assert.equal(replay(n,r),replay(n,z.out));
  routes++;packedGain+=z.saving;singleGain+=x.best.gain;probes+=z.probes;edits+=z.edits.length;
 }
 console.log(JSON.stringify({exhaustiveWordWidthCases:checked,syntheticRoutes:routes,singleGain,packedGain,probes,edits,scope:'one pass with fixed disjoint original windows'}));
}
if(require.main===module)control();
module.exports=pack;
