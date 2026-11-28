'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
const {build,replay}=require('./exact-window-scan'),pack=require('./window-pack');
const hash=x=>crypto.createHash('sha256').update(x).digest('hex');
const b=fs.readFileSync('current2480829.csv'),p=fs.readFileSync('patch96.jsonl');
assert.equal(hash(b),'2acf65c1054178c064731074caec99fd94e0fa64a69af1dac1d4d5981fac37d3');
assert.equal(hash(p),'4a161e459662f269d070a8566c1fb3beb36bb3c555685fa220a49dbbbfa853b6');
const skip=new Set(p.toString().trimEnd().split(/\r?\n/).slice(1).map(x=>String(JSON.parse(x).id)));
assert.equal(skip.size,96);
const L=26,bySize={},ws=[],ds=new Map(),count={total:0,probes:0,changed:0,moves:0,saved:0,replays:0};
for(const row of b.toString().trimEnd().split(/\r?\n/).slice(1)){
 const m=/^(\d+),"([\d,]+)",([IKS.]+)$/.exec(row);assert(m);
 const [,id,start,word]=m;if(skip.has(id))continue;
 const n=start.split(',').length,s=word.replaceAll('.',''),ref=Math.min(n,2*L+3);
 if(!ds.has(ref))ds.set(ref,build(n,L));const d=ds.get(ref);assert.equal(d.ref,ref);
 const g=bySize[n]??={rows:0,changed:0,moves:0,saved:0};g.rows++;g.moves+=s.length;
 count.total++;count.moves+=s.length;
 const x=pack(s,d);count.probes+=x.probes;
 if(x.saving){
  assert.equal(replay(n,s),replay(n,x.out));count.replays++;
  g.changed++;g.saved+=x.saving;count.changed++;count.saved+=x.saving;
  const a=start.split(',').map(Number),moveMap=replay(n,x.out).split(',').map(Number);
  assert(moveMap.every((v,j)=>a[v]===j));
  ws.push({id,n,before:s.length,after:x.out.length,word:x.out});
 }
 if(count.total%400===0)console.error(JSON.stringify(count));
}
assert.equal(count.total,2305);assert.equal(count.moves+96929,2480829);
console.log(JSON.stringify({L,skip:96,sourceSha:hash(b),bySize,count,receipts:ws}));
