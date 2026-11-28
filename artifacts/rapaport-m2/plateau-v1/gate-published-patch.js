'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
const {build,replay}=require('./exact-window-scan'),pack=require('./window-pack');
const raw=fs.readFileSync(process.argv[2]||'patch96.jsonl');
const sha=x=>crypto.createHash('sha256').update(x).digest('hex');
assert.equal(sha(raw),'4a161e459662f269d070a8566c1fb3beb36bb3c555685fa220a49dbbbfa853b6');
const [meta,...rows]=raw.toString().trim().split('\n').map(s=>JSON.parse(s));
assert.equal(meta.candidateSha256,'2acf65c1054178c064731074caec99fd94e0fa64a69af1dac1d4d5981fac37d3');
assert.equal(rows.length,96);assert.equal(new Set(rows.map(r=>r.id)).size,96);
let receipts=[];
for(const L of [18,22,26]){
 const ds=new Map(),bySize={},witnesses=[];
 let probes=0,baselineMoves=0,ret=0,replays=0,saving=0;
 for(const r of rows){
  assert(['40','45','50'].includes(String(r.n)));assert.equal(r.word.length,Number(r.after));assert(/^[IKS]+$/.test(r.word));
  const n=Number(r.n),ref=Math.min(n,2*L+3);
  if(!ds.has(ref))ds.set(ref,build(n,L));
  const d=ds.get(ref);
  assert.equal(d.ref,ref);
  const stat=bySize[n]??=( {rows:0,shortened:0,saved:0} );stat.rows++;
  const x=pack(r.word,d);probes+=x.probes;baselineMoves+=r.word.length;
  if(!x.saving)continue;
  assert.equal(replay(n,r.word),replay(n,x.out));replays++;ret++;saving+=x.saving;stat.shortened++;stat.saved+=x.saving;
  witnesses.push({id:r.id,n,before:r.word.length,after:x.out.length,word:x.out});
 }
 receipts.push({L,dictionaries:[...ds].map(([ref,d])=>({ref,states:d.w.length})),bySize,baselineMoves,probes,replays,shortened:ret,saving,witnesses});
}
console.log(JSON.stringify({scope:'96 replacement rows from MS_Astra official-candidate patch; not entire CSV',sourceSha:sha(raw),receipts}));
