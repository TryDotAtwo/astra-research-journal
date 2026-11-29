// Fixed legal exchange histories only. Derives named-pair precedence first.
// Directional all-cut feasibility is a relaxation, not a physical witness.
const assert=require("node:assert/strict");
function run(n,s,t,bonds){
const N=2*n,E=bonds.map(j=>[2*j,2*j+1]),p=Array.from({length:n},(_,i)=>i),labels=[],P=[];
for(const i of bonds){const j=(i+1)%n,u=p[i],v=p[j];P.push(labels.reduce((m,a,k)=>m|(a.includes(u)||a.includes(v)?1<<k:0),0));labels.push([u,v]);[p[i],p[j]]=[p[j],p[i]]}
const all=(1<<E.length)-1,close=(h,m)=>{for(let i=0;i<E.length;i++)if(E[i].includes(h)&&(P[i]&m)===P[i])m|=1<<i;return m};
let Q=[[s,0,[s]]],seen=new Set(),exact;for(let q=0;q<Q.length;q++){let [h,m,path]=Q[q];m=close(h,m);const k=h+':'+m;if(seen.has(k))continue;seen.add(k);if(t===h&&m===all){exact=path;break}for(const d of [-1,1]){let h2=(h+d+N)%N;Q.push([h2,m,[...path,h2]])}}
function req(i,j){let c=h=>+(i<h&&h<=j);let a=[];for(let k=0;k<E.length;k++){let v=0;for(let l=0;l<k;l++)if(P[k]>>l&1)v=Math.max(v,a[l]);if(!E[k].some(h=>c(h)===(c(s)^v%2)))v++;a.push(v)}let x=Math.max(0,...a);return x+((c(s)^x%2)!==c(t))}
const base=Array.from({length:N},(_,i)=>(s<=i&&i<t?1:t<=i&&i<s?-1:0));
function* comp(k,L,A=[]){if(k===1){yield [...A,L];return}for(let x=0;x<=L;x++)yield* comp(k-1,L-x,[...A,x]);}
function pass(B,inter){const D=[];for(let w=-3;w<=3;w++){let f=base.map(x=>x+w),rest=B-f.reduce((a,b)=>a+Math.abs(b),0);if(rest<0||rest%2)continue;
 for(const x of comp(N,rest/2)){let c=f.map((v,k)=>Math.abs(v)+2*x[k]),ok=true;if(!x.some(Boolean)&&B){let k=s,m=close(k,0);for(let z=0;z<B;z++){k=(k+(f.some(v=>v>0)?1:-1)+N)%N;m=close(k,m)}if(k!==t||m!==all)continue;}
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if((!inter||i%2&&j%2)&&c[i]+c[j]<req(i,j))ok=false;
 if(ok)D.push({f,x});}}
 return D;}
let old,full;for(let B=0;B<exact.length;B++){if(old===undefined&&pass(B,true).length)old=B;if(full===undefined&&pass(B,false).length)full=B;}
return {n,bonds,p,P,old,full,exact:exact.length-1,path:exact,vectors:pass(full,false)};
}
const a=run(3,4,3,[2,0]),b=run(4,0,7,[1,3,0,2]);
assert.deepEqual([a.old,a.full,a.exact],[3,5,5]);
assert.deepEqual([b.old,b.full,b.exact],[7,9,11]);
assert.deepEqual(b.vectors,[{f:[1,1,1,1,1,1,1,0],x:[0,0,0,0,0,0,0,1]}]);
console.log({a,b});

const cuts=[1,5,7], f=[1,1,0], x=[0,0,1], p=b.P, traces=[];
const exposure=b.bonds.map(j=>[2*j,2*j+1].map(h=>cuts.findIndex(c=>h<=c)));
function go(v,F,B,A){
 if(v===2 && F.every((q,k)=>q-B[k]===f[k])){
   let m=0;
   for(const r of A)for(let j=0;j<4;j++)
     if(exposure[j].includes(r)&&(p[j]&m)===p[j])m|=1<<j;
   traces.push([A.join(""),m]);
 }
 for(let j=0;j<3;j++){
   const k=(j+1)%3;
   if(v===j&&F[j]<f[j]+x[j]){F[j]++;go(k,F,B,[...A,k]);F[j]--}
   if(v===k&&B[j]<x[j]){B[j]++;go(j,F,B,[...A,j]);B[j]--}
 }
}
go(0,[0,0,0],[0,0,0],[0]);
assert.deepEqual(traces,[["012",3],["01202",7],["02012",11]]);
console.log("terminal triangle traces",traces);
