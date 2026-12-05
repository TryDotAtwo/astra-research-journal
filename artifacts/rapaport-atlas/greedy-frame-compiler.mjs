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
  let suffixFrame=F, suffixCost=0;
  for (let i=bonds.length-1; i>=0; i--) {
    const b=bonds[i];
    if (i>=1) {
      const a=bonds[i-1],delta=mod(a-b,n);
      if (delta>1&&delta<n-1) {
        const p=frames[i-1], q=go(p,b), r=go(q,a);
        out.push({index:i-1,cost:pref[i-1]+d(p,q)+d(q,r)+2+d(r,suffixFrame)+suffixCost});
      }
    }
    const y=go(suffixFrame,b);
    suffixCost+=d(suffixFrame,y)+1;
    suffixFrame=y;
  }
  return {baseline:pref.at(-1)+d(frames.at(-1),F),candidates:out.reverse()};
}

// Compiled costs only: a point edit need not preserve the logical permutation.
export function buildTraceCostIndex(n, trace, startFrame, finishFrame) {
  checkN(n);
  checkInteger(startFrame);
  checkInteger(finishFrame);
  const L=2*n, bonds=Array.from(trace), m=bonds.length;
  const start=mod(startFrame,L), finish=mod(finishFrame,L);
  const d=(a,b)=>Math.min(mod(a-b,L),mod(b-a,L));
  const make=b=>{
    checkInteger(b);
    const a=mod(-2*mod(b,n),L), e=mod(a-1,L);
    return [[a,a,1],[e,e,1]];
  };
  const apply=(s,x)=>{
    if (!s) return [x,0];
    const [a,b]=s;
    const [p,y,c]=d(x,a[0])<d(x,b[0])?a:b;
    return [y,d(x,p)+c];
  };
  const merge=(a,b)=>!a?b:!b?a:a.map(([p,q,c])=>{
    const [r,e]=apply(b,q);
    return [p,r,c+e];
  });
  let N=1;
  while(N<m) N*=2;
  const tree=Array(2*N).fill(null);
  for(let i=0;i<m;i++) tree[N+i]=make(bonds[i]);
  for(let i=N-1;i>0;i--) tree[i]=merge(tree[2*i],tree[2*i+1]);
  return {
    set(index,bond){
      if(!Number.isSafeInteger(index)||index<0||index>=m) throw new RangeError("invalid trace index");
      let i=N+index;
      tree[i]=make(bond);
      while(i>1){i=Math.floor(i/2);tree[i]=merge(tree[2*i],tree[2*i+1]);}
    },
    cost(){
      const [x,c]=apply(tree[1],start);
      return c+d(x,finish);
    }
  };
}
