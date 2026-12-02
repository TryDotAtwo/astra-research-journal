// Run directly with Node or import displacement(p). Input uses IK cycle order.
"use strict";
const mod=(x,n)=>(x%n+n)%n;
function frameCosts(p,sign) {
  const n=p.length;
  if(n<3 || n>Math.sqrt(Number.MAX_SAFE_INTEGER/4) || new Set(p).size!==n ||
     p.some(x=>!Number.isInteger(x)||x<0||x>=n) || (sign!==1&&sign!==-1))
    throw new Error("Expected a permutation of 0..n−1 and a frame sign ±1.");
  const m=Math.floor(n/2),h=Array(n).fill(0);
  for(let j=0;j<n;j++)h[mod(p[j]-sign*j,n)]++;
  const d=k=>{const a=mod(k,n);return Math.min(a,n-a);};
  let s0=0,s1=0;
  for(let r=0;r<n;r++){s0+=h[r]*d(r);s1+=h[r]*d(1-r);}
  const s=[s0,s1];
  for(let c=1;c+1<n;c++){
    const delta2=2*h[c]-h[mod(c-m,n)]-h[mod(c-(n-m),n)];
    s.push(2*s[c]-s[c-1]+delta2);
  }
  return s;
}
function displacement(p) {
  const rotations=frameCosts(p,1),reflections=frameCosts(p,-1);
  let Fstar=rotations[0],sign=1,c=0;
  for(const [e,values] of [[1,rotations],[-1,reflections]])
    for(let j=0;j<values.length;j++)
      if(values[j]<Fstar){Fstar=values[j];sign=e;c=j;}
  return {F:rotations[0],Fstar,frame:{sign,c}};
}
function runTests(){
  let seed=9,checked=0;
  for(let n=3;n<=128;n++)for(let sample=0;sample<16;sample++){
    const p=Array.from({length:n},(_,j)=>j);
    for(let j=n-1;j>0;j--){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const k=Math.floor(seed/2**32*(j+1));
      [p[j],p[k]]=[p[k],p[j]];
    }
    let directMin=Infinity;
    for(const sign of [1,-1]){
      const found=frameCosts(p,sign);
      for(let c=0;c<n;c++){
        const expected=p.reduce((s,x,j)=>{const v=mod(c-(x-sign*j),n);return s+Math.min(v,n-v);},0);
        if(found[c]!==expected)throw new Error("Frame recurrence disagrees with direct evaluation.");
        directMin=Math.min(directMin,expected);
        checked++;
      }
    }
    if(displacement(p).Fstar!==directMin)throw new Error("Wrong minimizing frame.");
  }
  const p=[1,2,3,4,5,6,7,0],r=displacement(p);
  if(r.F!==8||r.Fstar!==0||r.frame.sign!==1||r.frame.c!==1)
    throw new Error("Rotation convention control failed.");
  return checked;
}
if(require.main===module)console.log("Checked "+runTests()+" exact frame costs and a convention control.");
module.exports={displacement,frameCosts};
