// Input and output boards use natural physical site order. Output p[j]
// uses the IK cycle chart and is directly accepted by planRepair(p).
"use strict";
const mod=(x,n)=>(x%n+n)%n;
function ordinaryReplay(start, word, target) {
  const n=start.length;
  if(n<3||target.length!==n||new Set(start).size!==n||new Set(target).size!==n)
    throw new Error("Expected equally sized distinct-label boards, n≥3.");
  const I=x=>x%2 ? x-1 : x+1<n ? x+1 : x;
  const K=x=>x===0 ? x : x%2 ? (x+1<n ? x+1 : x) : x-1;
  const chart=[0];
  for(let j=1;j<n;j++)chart.push(I(K(chart[j-1])));
  const targetCycle=new Map(chart.map((x,j)=>[target[x],j]));
  if(start.some(x=>!targetCycle.has(x)))throw new Error("Start and target token sets differ.");
  const logical=chart.map(x=>start[x]);
  let sign=1,c=0,length=0;
  for(const move of word){
    if(move==="I"||move==="K"){sign=-sign;c=mod((move==="I"?1:0)-c,n);}
    else if(move==="S"){
      const a=mod(-sign*c,n),b=mod(sign*(1-c),n);
      [logical[a],logical[b]]=[logical[b],logical[a]];
    }else throw new Error("Unexpected move: "+move);
    length++;
  }
  const physical=Array(n),p=Array(n);
  for(let j=0;j<n;j++){
    const q=mod(sign*j+c,n);
    physical[chart[q]]=logical[j];
    p[q]=targetCycle.get(logical[j]);
  }
  return {physical,p,frame:{sign,c},length};
}
function test() {
  let seed=37,total=0;
  const draw=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};
  for(let n=3;n<=62;n++)for(let trial=0;trial<60;trial++){
    const start=Array.from({length:n},(_,i)=>"token-"+i);
    const word=Array.from({length:100},()=>["I","K","S"][Math.floor(draw()*3)]).join("");
    let physical=start.slice(),frame=Array.from({length:n},(_,i)=>i);
    const I=x=>x%2 ? x-1 : x+1<n ? x+1 : x;
    const K=x=>x===0 ? x : x%2 ? (x+1<n ? x+1 : x) : x-1;
    const S=x=>x===0?1:x===1?0:x;
    for(const h of word) {
      const g={I,K,S}[h],q=Array(n);
      for(let j=0;j<n;j++)q[g(j)]=physical[j];
      physical=q;
      if(h!=="S")frame=frame.map(g);
    }
    const result=ordinaryReplay(start,word,physical);
    if(result.length!==100||result.physical.some((x,j)=>x!==physical[j])||
       result.p.some((x,j)=>x!==j))throw new Error("Named replay mismatch.");
    const chart=[0];
    for(let j=1;j<n;j++)chart.push(I(K(chart[j-1])));
    if(chart.some((x,j)=>frame[x]!==chart[mod(result.frame.sign*j+result.frame.c,n)]))
      throw new Error("Accumulated frame mismatch.");
    total++;
  }
  return total;
}
if(require.main===module)console.log("Passed "+test()+" literal named replay and frame checks.");
module.exports={ordinaryReplay};
