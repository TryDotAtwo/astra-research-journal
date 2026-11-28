'use strict';
const assert=require('node:assert/strict'), fs=require('node:fs'),crypto=require('node:crypto');
const sha=x=>crypto.createHash('sha256').update(x).digest('hex');
const p=fs.readFileSync('base1495.csv'),nl=p.includes(Buffer.from('\r\n'))?'\r\n':'\n';
assert.equal(sha(p),'0f2b0c359ddf4b4c19f4ede77e16f0a26725a947035a504cadfb7e9dad4529ae');
const [header,...lines]=p.toString().trimEnd().split(/\r?\n/);
assert.equal(header,'id,permutation,solution');
function rows(t){
 return t.map(line=>{const m=/^(\d+),"([\d,]+)",([IKS.]+)$/.exec(line);assert(m);return {id:m[1],start:m[2],n:m[2].split(',').length,word:m[3].replaceAll('.','')};});
}
const R=rows(lines), idx=new Map(R.map(x=>[x.id,x]));
assert.equal(R.length,2401);assert.equal(idx.size,2401);
function validate(x){
 const a=x.start.split(',').map(Number);for(const c of x.word)for(let i=c==='K'?1:0;i+1<a.length;i+=2){[a[i],a[i+1]]=[a[i+1],a[i]];if(c==='S')break;}
 assert(a.every((v,i)=>v===i),'does not sort '+x.id);
}
const chain=[['patch1063.jsonl','665e941fbb53d5b60c63995bda65f02d57f65ef55d4a241861d7a8e2aa9ae165','af3e83bad8d0f8088116a4f1ea645bd0eb85b3866784ba5cad63975775372028',2481063,33],
 ['patch1037.jsonl','56e8aa911ea668cba751d4f4e893eebe9e8ee06b2712743693cf5216dc778cf7','e6a2be5e1eaf3849ed5fbba8b92f8c3e14e49b2d92b9aa3320320817fa21f5f8',2481037,13],
 ['patch96.jsonl','4a161e459662f269d070a8566c1fb3beb36bb3c555685fa220a49dbbbfa853b6','2acf65c1054178c064731074caec99fd94e0fa64a69af1dac1d4d5981fac37d3',2480829,96]];
let current=sha(p);
for(const [path,auth,expect,moves,count] of chain){
 const b=fs.readFileSync(path);assert.equal(sha(b),auth);
 const [m,...records]=b.toString().trimEnd().split(/\r?\n/).map(JSON.parse);assert.equal(m.sha256,current);
 assert(records.every(r=>r.type==='improvement'||r.type==='summary'));const ed=records.filter(r=>r.type==='improvement');assert.equal(ed.length,count);assert.equal(new Set(ed.map(x=>x.id)).size,count);
 for(const e of ed){
  const r=idx.get(String(e.id));assert(r);assert.equal(r.n,Number(e.n));assert.equal(r.word.length,Number(e.before));
  assert(/^[IKS]+$/.test(e.word));assert.equal(e.word.length,Number(e.after));assert(Number(e.after)<Number(e.before));
  r.word=e.word;validate(r);
 }
 const c=[header,...R.map(r=>r.id+',"'+r.start+'",'+[...r.word].join('.'))].join(nl)+nl;
 current=sha(c);assert.equal(current,expect);
 assert.equal(R.reduce((s,x)=>s+x.word.length,0),moves);
 console.log(JSON.stringify({moves,sha:current,changed:count}));if(moves===2480829)fs.writeFileSync('current2480829.csv',c);
}
R.forEach(validate);console.log(JSON.stringify({fullReplay:R.length,exceptions:0,rawStartSource:'verified archived table, no fresh fetch'}));
