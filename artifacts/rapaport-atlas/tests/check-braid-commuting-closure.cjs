// Input JSON: [{id, p: comma-separated zero-based literal permutation, w: dot-separated I/S/K word}].
// Search 8- and 10-swap windows; a cap hit is not an exhausted component.

const opt=(rows)=>rows.map(({id,p,w})=>{
let q=p.split(',').map(Number),n=q.length,N=2*n;w=w.replaceAll('.','');
const I=q.map((_,i)=>i),K=I.slice();
for(let i=0;i+1<n;i+=2)[I[i],I[i+1]]=[I[i+1],I[i]];
for(let i=1;i+1<n;i+=2)[K[i],K[i+1]]=[K[i+1],K[i]];
const frames=[q.map((_,i)=>i)];
for(let h=0;h<N-1;h++)frames.push((h%2?K:I).map(j=>frames.at(-1)[j]));
const pairs=frames.map(fr=>fr.slice(0,2));
const dist=(a,b)=>Math.min((b-a+N)%N,(a-b+N)%N);
function walk(a,b){let s="",d=(b-a+N)%N<=n?1:-1;while(a!==b){const t=(a+d+N)%N;s+=((d===1?a:t)%2?"K":"I");a=t}return s}
function replay(s){let z=q.slice();for(const c of s)if(c==="S")[z[0],z[1]]=[z[1],z[0]];else z=(c==="I"?I:K).map(i=>z[i]);return z.every((v,i)=>v===i)}
if(!replay(w))throw Error("baseline replay");
let b=[],h=0;for(let c of w){if(c==="S")b.push(Math.floor(h/2));else h=(h+((h%2===0)===(c==="I")?1:-1)+N)%N}
function route(seq,make=false){let ports=[0],p=[0],tr=[];
 for(let k of seq){let to=[2*k,2*k+1],s=to.map(t=>ports.map((f,j)=>p[j]+dist(f,t)+1)),z=s.map(row=>row[0]<=row[1]||row.length===1?0:1);
 p=z.map((j,i)=>s[i][j]);ports=to;if(make)tr.push(z)}
 const tail=ports.map((v,j)=>p[j]+dist(v,h));let j=tail[0]<=tail[1]||tail.length===1?0:1;const cost=tail[j];
 if(!make)return cost;
 let j2=j,t=[h];for(let i=seq.length-1;i>=0;i--){t.push(2*seq[i]+j2);j2=tr[i][j2]}t.push(0);t.reverse();return t.slice(1).map((v,i)=>walk(t[i],v)).join('S')
}
if(!replay(route(b,true)))throw Error("optimized replay");let tested=0, distinct=0, caps=0, gain=0, curr=w.length, witness;
const shared=(a,c)=>pairs[2*a].some(v=>pairs[2*c].includes(v));
for(let i=0;i<b.length;i++)for(const k of [8,10]){
if(i+k>b.length)continue;
tested++;
const first=b.slice(i,i+k), queue=[first], seen=new Set([String(first)]);
for(let t=0;t<queue.length;t++){
const s=queue[t];if(t>0){const whole=b.slice(0,i).concat(s,b.slice(i+k));const z=route(whole);if(z<curr){const word=route(whole,true);if(word.length!==z||!replay(word))throw Error("closure replay");curr=z;witness=[i,k,t];}}
for(let j=0;j+1<k;j++){
const a=s[j],c=s[j+1];if(a===c)continue;
const cand=[];
if(!shared(a,c)){const u=s.slice();u[j]=c;u[j+1]=a;cand.push(u);}
if(j+2<k&&a===s[j+2]&&shared(a,c)){const u=s.slice();u[j]=u[j+2]=c;u[j+1]=a;cand.push(u);}
for(const u of cand){const key=String(u);if(!seen.has(key)&&seen.size<2500){seen.add(key);queue.push(u)}}
}
}
distinct+=queue.length-1;caps+=seen.size===2500;
}return {id,U:w.length,curr,tested,distinct,caps,witness};
});
console.log(JSON.stringify(opt(JSON.parse(require('node:fs').readFileSync(process.argv[2],'utf8'))),null,2));
