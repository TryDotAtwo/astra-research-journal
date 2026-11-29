// Run: node three-run-shared-motion.mjs | node three-run-cut-ledger.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const runs=JSON.parse(readFileSync(0,'utf8'));
assert.deepEqual(runs.map(x=>x.q),[1,2,3,4]);
for(const {q,word} of runs){
  const n=3*q, f=m=>Math.min(q,m,n-m);
  const tape=Array.from({length:n},(_,i)=>Math.floor(i/q));
  const swaps=Array.from({length:n-1},()=>[0,0,0]), gaps=Array(n-2).fill(0);
  let h=2*(q-1);
  for(const c of word){
    if(c==='S'){
      const j=h>>1, x=tape[j],y=tape[j+1];
      assert.ok(x<y); swaps[j][x===0 ? y-1 : 2]++;
      [tape[j],tape[j+1]]=[y,x];
    }else{
      assert.ok(c==='+'||c==='-');
      const edge=c==='+'?h:h-1; if(edge%2===1)gaps[(edge-1)/2]++;
      h+=c==='+'?1:-1; assert.ok(0<=h&&h<2*(n-1));
    }
  }
  let slack=0,required=0;
  for(let j=0;j<n-1;j++){
    const [ab,ac,bc]=swaps[j];
    assert.equal(ab+ac,f(j+1)); assert.equal(bc+ac,f(j+1)); slack+=ab;
    if(j<n-2){const lb=2*(Math.max(f(j+1),f(j+2))-1); assert.ok(gaps[j]>=lb); required+=lb;}
  }
  assert.equal(slack,q*q); assert.equal(required,4*q*(q-1)); assert.equal(h,2*(q-1));
  assert.deepEqual(tape,Array.from({length:n},(_,i)=>2-Math.floor(i/q)));
  console.log({q,required,between:gaps.reduce((a,b)=>a+b,0)});
}
