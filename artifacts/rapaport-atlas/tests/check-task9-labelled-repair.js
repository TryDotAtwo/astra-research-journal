// Input p[j] is the desired site of the token at current site j, in IK
// cycle coordinates. This is a constructive upper bound, not an optimizer.
"use strict";
const assert = require("node:assert/strict");
const mod=(x,n)=>(x%n+n)%n;
const circleDist=(x,y,n)=>Math.min(mod(x-y,n),mod(y-x,n));

function checkRepair(p) {
  const n=p.length;
  assert(n>=3 && new Set(p).size===n && p.every(x=>Number.isInteger(x)&&x>=0&&x<n));
  const F=p.reduce((s,x,j)=>s+circleDist(x,j,n),0);
  let Fstar=F, foot=Infinity, cut=0;
  for(let c=0;c<n;c++){
    const v=p.reduce((s,x,j)=>s+Math.abs(mod(x-c,n)-mod(j-c,n)),0);
    if(v<foot){foot=v;cut=c;}
    for(const sign of [1,-1]){
      Fstar=Math.min(Fstar,p.reduce((s,x,j)=>s+circleDist(x,sign*j+c,n),0));
    }
  }
  assert(foot<=2*F);
  const I=x=>x%2 ? x-1 : x+1<n ? x+1 : x;
  const K=x=>x===0 ? x : x%2 ? (x+1<n ? x+1 : x) : x-1;
  const S=x=>x===0 ? 1 : x===1 ? 0 : x;
  const chart=[0];
  for(let j=1;j<n;j++)chart.push(I(K(chart[j-1])));
  assert.equal(new Set(chart).size,n);
  let board=Array(n);
  for(let j=0;j<n;j++)board[chart[j]]=chart[p[j]];
  let frame=0, swaps=0;
  const word=[];
  function emit(letter,map){
    const after=Array(n);
    for(let k=0;k<n;k++)after[map(k)]=board[k];
    board=after;
    word.push(letter);
  }
  function rotate(want){
    let steps=mod(want-frame,n);
    if(steps>n/2)steps-=n;
    while(steps>0){emit("K",K);emit("I",I);steps--;}
    while(steps<0){emit("I",I);emit("K",K);steps++;}
    frame=mod(want,n);
  }
  const line=Array.from({length:n},(_,j)=>mod(p[mod(j+cut,n)]-cut,n));
  for(let i=1;i<n;i++){
    for(let j=i;j>0&&line[j-1]>line[j];j--){
      rotate(-(j-1+cut));
      emit("S",S);
      [line[j-1],line[j]]=[line[j],line[j-1]];
      swaps++;
    }
  }
  rotate(0);
  assert.equal(frame,0);
  assert(board.every((x,j)=>x===j),"literal named endpoint");
  assert(swaps<=foot && 2*swaps>=F);
  assert(word.length<=10*F+4*n);
  return {F,Fstar,cut,swaps,word:word.join("")};
}

if(require.main===module){
  let seed=48281, passed=0;
  function draw(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;}
  for(let n=3;n<=38;n++)for(let k=0;k<100;k++){
    const p=Array.from({length:n},(_,i)=>i);
    for(let i=n-1;i>0;i--){const j=Math.floor(draw()*(i+1));[p[i],p[j]]=[p[j],p[i]];}
    checkRepair(p);
    passed++;
  }
  console.log(`Passed ${passed} literal paid-move replays with frame return.`);
}
module.exports={checkRepair};
