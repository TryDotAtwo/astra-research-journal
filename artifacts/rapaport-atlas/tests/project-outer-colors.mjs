// Run: node three-run-shared-motion.mjs | node project-outer-colors.mjs
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const runs = JSON.parse(readFileSync(0, 'utf8'));
assert.deepEqual(runs.map(r => r.q), [1,2,3,4]);
for (const {q,word} of runs) {
  const tape = Array.from({length:3*q}, (_,i) => i);
  const keep = x => x<q || x>=2*q;
  const projected = tape.filter(keep);
  const origin = 2*(q-1), max = 2*(2*q-1)-1;
  let h=origin, swaps=0, moves=0;
  const lift = () => Math.min(max, 2*tape.slice(0,Math.floor(h/2)).filter(keep).length + h%2);
  for (const c of word) {
    const p=lift(), b=Math.floor(h/2);
    if(c==='S') {
      const [x,y]=[tape[b],tape[b+1]];
      if(keep(x)&&keep(y)) {
        const j=Math.floor(p/2);
        assert.deepEqual(projected.slice(j,j+2),[x,y]);
        [projected[j],projected[j+1]]=[y,x];
        swaps++;
      }
      [tape[b],tape[b+1]]=[y,x];
      assert.equal(lift(),p);
    } else {
      assert.ok(c==='+' || c==='-');
      h+=c==='+'?1:-1;
      const d=Math.abs(lift()-p);
      assert.ok(d<=1);
      moves+=d;
    }
  }
  assert.equal(lift(),origin);
  assert.equal(swaps,q*q);
  assert.deepEqual(projected,tape.filter(keep));
  assert.ok(moves>=3*q*(q-1));
  console.log({q,swaps,moves});
}
// Negative control for a tempting phase-free projection: odd lift over bond 0
// to even lift over bond 1 is one physical step; when site 0 is retained
// the phase-free expression would jump by two. It is not a paid-move map.
assert.equal(2*1-2*0,2);
assert.equal(Math.abs((2*1+0)-(2*0+1)),1);
