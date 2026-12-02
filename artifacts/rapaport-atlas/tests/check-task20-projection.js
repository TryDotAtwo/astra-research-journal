// Run: node artifacts/rapaport-atlas/tests/check-task20-projection.js
// Rapaport M2 Task 20, n=8: a projection need not preserve geodesic intervals.
// Source: https://rooms.dlgt.io/189d4749-563b-4544-9fa1-122a17b89992?section=discussion&after_seq=4106#message-4107
// Full positions by label; both sides use cycle coordinates throughout.
const C = [0,1,3,5,7,6,4,2]; // cycle site -> ordinary position (also label map)
const toCycle = ordinary => C.indexOf(ordinary);
const I = x => (9-x)%8, K = x => (8-x)%8, S = x => x<2 ? 1-x : x;
const gen = {I,K,S}, key = p => p.join("");
const a = [0,7,2,1,4,3,6,5], b = [0,1,2,3,4,5,6,7];
function distances(start) {
  const d = new Map([[key(start),0]]), q=[start];
  for (let i=0; i<q.length; i++) for (const g of Object.values(gen)) {
    const p=q[i].map(g), k=key(p);
    if (!d.has(k)) { d.set(k,d.get(key(q[i]))+1); q.push(p); }
  }
  return d;
}
function equal(actual, expected) {
  if (JSON.stringify(actual)!==JSON.stringify(expected))
    throw new Error(JSON.stringify({actual,expected}));
}
const d=distances(a), e=distances(b), D=d.get(key(b));
const full=[...d].filter(([p,x])=>x+e.get(p)===D).map(([p])=>[...p].map(Number));
const word="IKISKIKISKIKISKIKS";
const route=[a];
for (const letter of word) route.push(route.at(-1).map(gen[letter]));
equal([d.size,D,full.length,word.length,route.at(-1)],[40320,18,22,18,b]);
const results=[];
for (const [ordinary,expected] of [
  [[0,1,3],[[0,7,2],[0,1,2],5,18,6,14,7,[9,14]]],
  [[0,1,2],[[0,7,5],[0,1,7],9,18,17,15,11,[4,9]]],
]) {
  const labels=ordinary.map(toCycle), p=x=>labels.map(j=>x[j]);
  const start=p(a), end=p(b), x=distances(start), y=distances(end);
  const quotient=x.get(key(end)), w=key(p(route[1]));
  const inter=new Set([...x].filter(([k,z])=>z+y.get(k)===quotient).map(([k])=>k));
  const proj=new Set(full.map(t=>key(p(t))));
  const stutters=route.slice(1).flatMap((t,i)=>key(p(t))===key(p(route[i]))?[i+1]:[]);
  const actual=[start,end,quotient,proj.size,inter.size,[...proj].filter(k=>!inter.has(k)).length,
                x.get(w)+y.get(w),stutters];
  equal(actual,expected);
  results.push({ordinary, actual});
}
console.log(JSON.stringify({fullDistance:D,fullInterval:full.length,results}));
