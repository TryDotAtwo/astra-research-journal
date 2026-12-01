// Input JSON [{id,p: literal comma-separated zero-based permutation,w: dot-separated I/S/K word}].
// n=16 pilot; no original competition inputs are embedded.

function patternPilot(rows){
const n=16,I=Array.from({length:n},(_,i)=>i),K=I.slice(),S=I.slice();
for(let i=0;i+1<n;i+=2)[I[i],I[i+1]]=[I[i+1],I[i]];
for(let i=1;i+1<n;i+=2)[K[i],K[i+1]]=[K[i+1],K[i]];
[S[0],S[1]]=[S[1],S[0]];
const gs=[I,S,K], encode=a=>a.reduce((z,p,i)=>z|(p<<(4*i)),0);
const dsts=[[0,1,2,3],[0,4,8,12],[0,5,10,15],[1,4,9,14],[2,3,12,13],[5,6,9,10],[12,13,14,15],[0,1,14,15]];
const costs=[[1,1,1],[0,1,0],[1,0,1],[1,0,0],[0,0,1]];
const profiles=rows.map(({id,p,w})=>{const a=p.split(',').map(Number),inv=Array(n);a.forEach((v,i)=>inv[v]=i);return {id,U:w.replaceAll('.','').length,inv,vals:costs.map(()=>0)}});
for(const target of dsts)for(let z=0;z<costs.length;z++){
const d=new Uint8Array(65536).fill(255), buckets=Array.from({length:200},()=>[]);
const y=encode(target);d[y]=0;buckets[0].push(y);
for(let l=0;l<buckets.length;l++)for(let j=0;j<buckets[l].length;j++){
const x=buckets[l][j];if(d[x]!==l)continue;
for(let g=0;g<3;g++){
let t=0;for(let k=0;k<4;k++)t|=gs[g][(x>>(4*k))&15]<<(4*k);
const c=l+costs[z][g];if(c<d[t]){d[t]=c;buckets[c].push(t);}
}}
for(const r of profiles){const s=encode(target.map(x=>r.inv[x]));if(d[s]===255)throw Error('unreachable');r.vals[z]=Math.max(r.vals[z],d[s]);}
}
return profiles.map(({inv,...r})=>({...r,bound:Math.max(r.vals[0],r.vals[1]+Math.max(r.vals[2],r.vals[3]+r.vals[4]))}));
}
const rows=JSON.parse(require('node:fs').readFileSync(process.argv[2],'utf8'));console.log(JSON.stringify(patternPilot(rows),null,2));
