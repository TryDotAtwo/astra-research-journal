// Ordinary Rapaport M2 (r=1), unit I/K/S, distinct labels.
// R = I o K. Frame R^t has index 2t; I R^t has index 2t-1.
const mod = (x, p) => ((x % p) + p) % p;
function checkN(n) {
  if (!Number.isSafeInteger(n) || n < 3 || n > Number.MAX_SAFE_INTEGER / 4) {
    throw new RangeError("n must be an integer >= 3");
  }
}
function checkInteger(x) {
  if (!Number.isSafeInteger(x)) throw new RangeError("expected an integer");
}
export function extractTrace(n, word, startFrame = 0) {
  checkN(n);
  checkInteger(startFrame);
  const L = 2 * n;
  let f = mod(startFrame,L);
  const bonds = [];
  for (const g of word) {
    if (g === "S") bonds.push(mod(-Math.floor((f + 1) / 2), n));
    else if (g === "I" || g === "K") {
      const increasing = f % 2 ? g === "I" : g === "K";
      f = mod(f + (increasing ? 1 : -1), L);
    } else throw new TypeError("expected a word in I, K, S");
  }
  return { bonds, finishFrame: f };
}
export function compileTrace(n, bonds, startFrame, finishFrame) {
  checkN(n);
  checkInteger(startFrame);
  checkInteger(finishFrame);
  const L = 2 * n;
  let f = mod(startFrame, L);
  const d = (a,b) => Math.min(mod(a-b,L), mod(b-a,L));
  const word = [];
  const go = (target) => {
    const fw = mod(target-f,L);
    const dir = fw <= L-fw ? 1 : -1;
    for (let j = 0; j < Math.min(fw,L-fw); j++) {
      word.push(dir === 1 ? (f%2 ? "I" : "K") : (f%2 ? "K" : "I"));
      f = mod(f+dir,L);
    }
  };
  for (const b of bonds) {
    checkInteger(b);
    const a = mod(-2*mod(b,n),L), b2 = mod(a-1,L);
    go(d(f,a) < d(f,b2) ? a : b2);
    word.push("S");
  }
  go(mod(finishFrame,L));
  return word.join("");
}
export function replay(board, word) {
  const n = board.length;
  checkN(n);
  let a = Array.from(board);
  for (const g of word) {
    if (g === "S") [a[0],a[1]] = [a[1],a[0]];
    else if (g === "I" || g === "K") {
      const b = Array(n);
      const c = g === "I" ? 1 : 0;
      for (let j=0; j<n; j++) b[mod(c-j,n)] = a[j];
      a = b;
    } else throw new TypeError("expected a word in I, K, S");
  }
  return a;
}
export function recompile(n, word) {
  const { bonds, finishFrame } = extractTrace(n, word);
  return compileTrace(n, bonds, 0, finishFrame);
}

// Costs of individually swapping neighbouring commuting bonds in the original trace.
// Costs include the original frame endpoints and all S moves. No swaps are applied.
export function commutingPairCosts(n, trace, startFrame, finishFrame) {
  checkN(n);
  checkInteger(startFrame);
  checkInteger(finishFrame);
  const L=2*n, bonds=Array.from(trace,b=>{checkInteger(b); return mod(b,n);});
  const d=(a,b)=>Math.min(mod(a-b,L),mod(b-a,L));
  const go=(x,b)=>{
    const a=mod(-2*b,L),c=mod(a-1,L);
    return d(x,a)<d(x,c)?a:c;
  };
  const pref=[0], frames=[mod(startFrame,L)];
  for (let i=0;i<bonds.length;i++) {
    const p=frames[i], q=go(p,bonds[i]);
    frames.push(q);
    pref.push(pref[i]+d(p,q)+1);
  }
  const F=mod(finishFrame,L), out=[];
  let suffix=Float64Array.from({length:L},(_,x)=>d(x,F));
  for (let i=bonds.length-1; i>=0; i--) {
    const b=bonds[i];
    if (i>=1) {
      const a=bonds[i-1],delta=mod(a-b,n);
      if (delta>1&&delta<n-1) {
        const p=frames[i-1], q=go(p,b), r=go(q,a);
        out.push({index:i-1,cost:pref[i-1]+d(p,q)+d(q,r)+2+suffix[r]});
      }
    }
    suffix=Float64Array.from({length:L},(_,x)=>{
      const y=go(x,b);
      return d(x,y)+1+suffix[y];
    });
  }
  return {baseline:pref.at(-1)+d(frames.at(-1),F),candidates:out.reverse()};
}
