// Compare the weighted adjacent-site prefix grid to explicit interleavings.
function minGate(L,R,s,t,z){
 const dp=Array.from({length:L.length+1},()=>Array.from({length:R.length+1},()=>Array(6).fill(Infinity)));
 dp[0][0][s+3*z]=0;
 for(let i=0;i<=L.length;i++)for(let j=0;j<=R.length;j++)for(let k=0;k<6;k++){
  const col=k%3, side=k/3|0,c=dp[i][j][k];
  if(i<L.length&&col===L[i][1])dp[i+1][j][L[i][0]]=Math.min(dp[i+1][j][L[i][0]],c+side);
  if(j<R.length&&col===R[j][0]){const p=R[j][1]+3;dp[i][j+1][p]=Math.min(dp[i][j+1][p],c+1-side);}
 }
 const end=dp[L.length][R.length];return Math.min(end[t]+z,end[t+3]+1-z);
}
function brute(l,r,s,t,z){
 let best=Infinity;
 function walk(i,j,c,k,w){
  if(i===l.length&&j===r.length){if(c===t)best=Math.min(best,w+Number(k!==z));return;}
  if(i<l.length&&c===l[i][1])walk(i+1,j,l[i][0],0,w+k);
  if(j<r.length&&c===r[j][0])walk(i,j+1,r[j][1],1,w+1-k);
 }
 walk(0,0,s,z,0);return best;
}
const pairs=[[0,1],[0,2],[1,2]];
let words=[[]];
for(let n=1;n<=3;n++)words.push(...words.filter(w=>w.length===n-1).flatMap(w=>pairs.map(e=>[...w,e])));
let tested=0;
for(const l of words)for(const r of words)for(let s=0;s<3;s++)for(let t=0;t<3;t++)for(const z of [0,1]){
 if(minGate(l,r,s,t,z)!==brute(l,r,s,t,z))throw Error('weighted grid mismatch');
 tested++;
}
if(minGate([],[],0,0,0)!==0)throw Error('empty lists');
console.log({tested});
