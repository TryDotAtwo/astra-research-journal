// Offline verifier for Task 9, hard row-1032 reduced lift.
// Usage: node artifacts/rapaport-atlas/row-1032-motion-table.mjs
const n = 30, frameCount = 60, codeCount = 15552, ceiling = 168;
const lift = [-7,1,6,7,3,-2,10,-4,19,12,13,2,11,21,15,9,8,16,14,22,25,17,24,18,30,20,35,27,29,34];
const ids = [7,8,25,5];
const maxLeft = [11,0,5,8], maxRight = [0,11,0,1];
const leftStride = [1,0,144,864], rightStride = [0,12,0,7776];
const mod = (x, m = frameCount) => ((x % m) + m) % m;
const dist = (a, b) => Math.min(mod(a-b), mod(b-a));

function successors(code) {
  const l = [code%12,0,Math.floor(code/144)%6,Math.floor(code/864)%9];
  const r = [0,Math.floor(code/12)%12,0,Math.floor(code/7776)%2];
  const positions = ids.map((i,j) => i-l[j]+r[j]);
  if (new Set(positions.map(p => mod(p,n))).size !== ids.length) return [];
  const arcs = [];
  for (let j=0; j<ids.length; j++) for (const direction of [-1,1]) {
    const left = direction < 0;
    if (left ? l[j] === maxLeft[j] : r[j] === maxRight[j]) continue;
    const neighbor = positions[j]+direction, bond = mod(Math.min(positions[j],neighbor),n);
    let increment = left ? leftStride[j] : rightStride[j];
    const q = positions.findIndex((p,i) => i!==j && mod(p,n)===mod(neighbor,n));
    if (q>=0) {
      if (q<j || (left ? r[q]===maxRight[q] : l[q]===maxLeft[q])) continue;
      const translated = lift[ids[q]]+neighbor-positions[q];
      if (left ? lift[ids[j]]>=translated : lift[ids[j]]<=translated) continue;
      increment += left ? rightStride[q] : leftStride[q];
    }
    arcs.push([code+increment,bond]);
  }
  return arcs;
}

function tableFor(endFrame) {
  const table = new Uint8Array(codeCount*frameCount).fill(ceiling);
  for (let f=0; f<frameCount; f++) table[(codeCount-1)*frameCount+f] = dist(f,endFrame);
  for (let code=codeCount-2; code>=0; code--) {
    const base = code*frameCount;
    for (const [next,bond] of successors(code)) for (const f of [mod(-2*bond),mod(-2*bond-1)]) {
      table[base+f] = Math.min(table[base+f],table[next*frameCount+f]);
    }
    // Two turns in each direction suffice for the cyclic distance transform.
    for (let i=0; i<2*frameCount; i++) {
      const f = mod(i);
      table[base+f] = Math.min(table[base+f],table[base+mod(f-1)]+1);
    }
    for (let i=2*frameCount-1; i>=0; i--) {
      const f = mod(i);
      table[base+f] = Math.min(table[base+f],table[base+mod(f+1)]+1);
    }
  }
  return table;
}

const rows = [9,51].map(terminal => {
  const table = tableFor(terminal);
  let finite=0, maximum=0;
  for (const h of table) if (h<ceiling) { finite++; maximum=Math.max(maximum,h); }
  return {terminal, root:table[0], finite, maximum, bytes:table.byteLength};
});
if (rows[0].root!==113 || rows[1].root!==125 || rows.some(row=>row.finite!==660960)) {
  throw new Error("row-1032 reference mismatch");
}
console.log(JSON.stringify(rows, null, 2));
