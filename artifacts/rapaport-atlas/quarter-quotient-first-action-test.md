# Quarter-quotient control: exact distance does not recover the first action

**Scope.** Ordinary Rapaport M2 at n=9, unit I/S/K, zero-based permutations, value action (left multiplication), target identity. The key is the orbit under right multiplication by I and S, as in the [quarter ranker](https://github.com/TryDotAtwo/astra-research-journal/blob/74a9f455b69cf14990b533ab9c60bd6c9d292b8c/artifacts/rapaport-atlas/is-quarter-ranker.mjs). Astra research audit, independently replayed using the ordinary graph, not the quotient traversal.

| Relative state | Ordinary distance | Neighbor distances in native I/S/K order |
|---|---:|---|
| `328615704` | 39 | 38, 39, 38 |
| `238615704` | 39 | 39, 38, 39 |

Both states have canonical key `236851074`. The first requires I or K for a shortest first step; the second requires S. The inputs have the same key and the same exact scalar distance, so any deterministic action decoder with only those inputs fails on at least one of the two states. Invert the states if testing position action (right multiplication).

The full n=9 census visits 362,880 states. Excluding the identity, the best possible deterministic native-action policy using only the key fails on at least 7,698 of 362,879 starts (2.12%); using the key and exact distance still fails on at least 7,670. For each feature bin B, the minimum number of failures is |B| minus the maximum number of descending incidences for a single action. This is a one-step measure under uniform starts, not a full-route success estimate.

Retain the two-bit sheet or the oriented permutation for action selection. A representative edge that reaches sheet t transports source sheet j to j XOR t; keep that transport and the destination sheet distances. When features are shared across sheets, group the train/test split by quotient key, not individual relative permutation. Use the witness as a pre-training regression test.

## Independent reproduction (Node.js)

```js
const n=9, id="012345678";
const mk=(start,limit)=>{
  const p=[...id];
  for(let i=start;i<limit;i+=2) [p[i],p[i+1]]=[p[i+1],p[i]];
  return p;
};
const I=mk(0,n-1), S=mk(0,1), K=mk(1,n-1), G=[I,S,K];
const left=(x,p)=>[...x].map(i=>p[+i]).join("");
const right=(x,p)=>p.map(i=>x[+i]).join("");
const key=x=>[x,right(x,I),right(x,S),right(right(x,I),S)].sort()[0];
const dist=new Map([[id,0]]), queue=[id];
for(let i=0;i<queue.length;i++) {
  const x=queue[i];
  for(const g of G) {
    const y=left(x,g);
    if(!dist.has(y)) {dist.set(y,dist.get(x)+1);queue.push(y);}
  }
}
const bins=new Map(), binsWithDistance=new Map();
function add(table,k,mask) {
  if(!table.has(k)) table.set(k,[0,0,0,0]);
  const c=table.get(k);c[0]++;
  mask.forEach((v,j)=>{if(v)c[j+1]++;});
}
for(const [x,d] of dist) {
  if(x===id) continue;
  const mask=G.map(g=>dist.get(left(x,g))===d-1);
  add(bins,key(x),mask);
  add(binsWithDistance,key(x)+":"+d,mask);
}
const failures=table=>[...table.values()].reduce(
  (s,c)=>s+c[0]-Math.max(...c.slice(1)),0);
console.log(dist.size,bins.size,failures(bins),failures(binsWithDistance));
// 362880 90720 7698 7670
for(const x of ["328615704","238615704"])
  console.log(x,key(x),dist.get(x),G.map(g=>dist.get(left(x,g))));
```


## One bit of side information is not always enough

A stronger n=9 control uses four lifts with canonical key `072563418`, all at ordinary distance **28**:

| State (value action) | I | S | K | Descending actions |
|---|---:|---:|---:|---|
| `075236148` | 28 | 27 | 27 | S, K |
| `072563418` | 28 | 28 | 27 | K only |
| `702563418` | 27 | 28 | 28 | I only |
| `705236148` | 29 | 27 | 28 | S only |

A key-and-distance decoder given an extra bit can choose at most two actions in this bin, regardless of how the bit is assigned to four lifts. Here it needs all three. Two bits are therefore necessary in the worst case even for preserving just *one* optimal first move (not necessarily every tied optimum). The original two-bit sheet is sufficient when the edge transport and destination distances are retained.

The ordinary n=9 census has seven key bins that need all three actions. Exactly seven key-and-distance bins also need all three, so the exact scalar does not remove this obstruction. To reproduce using the earlier script, classify each bin's masks by the smallest subset A⊆{I,S,K} that intersects every mask in the bin. For each bin try masks `1,2,4,3,5,6,7` in order and take the popcount of the first hitting mask. The key-only bin counts for hitting-set sizes 1, 2 and 3 are respectively 84,606, 6,107 and 7; with exact scalar distance they are 250,946, 7,645 and 7.
