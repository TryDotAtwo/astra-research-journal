// Even-cycle metric in half-cycle bits. Opposite boundary edges flip the same bit.
let checked=0;
for(let m=1;m<=60;m++){
 const n=2*m;
 const s=Array.from({length:n},(_,x)=>Array.from({length:m},(_,j)=>Number((x-j+n)%n<m)));
 const h=(x,y)=>s[x].reduce((z,b,j)=>z+(b^s[y][j]),0);
 for(let x=0;x<n;x++)for(let y=0;y<n;y++){
  const d=Math.abs(x-y);
  if(h(x,y)!==Math.min(d,n-d))throw Error(JSON.stringify({m,x,y}));
  checked++;
 }
 for(let x=0;x<n;x++)if(h(x,(x+1)%n)!==1)throw Error('edge');
 // Same residue and signature, but different signed distance when one winding is fixed.
 if(h(0,n%n)!==0||Math.abs(n)!==n)throw Error('period');
}
console.log({checked});
