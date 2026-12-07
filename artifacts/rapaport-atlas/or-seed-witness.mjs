// Reproduce the raw-seed witness census. No dependencies.
// Usage: node or-seed-witness.mjs

function seedWitnessCensus(dimension) {
  if (![1,2,3].includes(dimension)) throw new RangeError('dimension must be 1, 2 or 3');
  const corners = 1 << dimension, types = 2*corners;
  const popcount = x => { let n=0; for (;x;x&=x-1) n++; return n; };
  const seeds = Array.from({length:types},(_,raw)=>{
    let mask=0; const sheet=raw>>1, slack=raw&1;
    for(let j=0;j<corners;j++){
      const z=slack+popcount(j^sheet);
      if(z===0)mask|=1<<j;
      if(z<=1)mask|=1<<(j+corners);
    }
    return mask;
  });
  const unions=new Uint16Array(1<<types), minima=new Map();
  for(let subset=0;subset<unions.length;subset++){
    if(subset){const bit=subset&-subset;unions[subset]=unions[subset-bit]|seeds[31-Math.clz32(bit)];}
    const mask=unions[subset], n=popcount(subset);
    if(n<(minima.get(mask)??Infinity))minima.set(mask,n);
  }
  const histogram=Array(corners+1).fill(0);
  for(const [mask,minimum] of minima){
    let formula=0;
    for(let j=0;j<corners;j++){
      if((mask>>j)&1){formula++;continue;}
      if(!((mask>>(j+corners))&1))continue;
      let adjacentZero=false;
      for(let t=0;t<dimension;t++)adjacentZero ||= Boolean((mask>>(j^(1<<t)))&1);
      if(!adjacentZero)formula++;
    }
    if(formula!==minimum)throw new Error('formula mismatch at mask '+mask);
    histogram[minimum]++;
  }
  return {dimension,corners,subsets:unions.length,vectors:minima.size,histogram};
}

export { seedWitnessCensus };
for (const dimension of [1,2,3]) console.log(JSON.stringify(seedWitnessCensus(dimension)));
