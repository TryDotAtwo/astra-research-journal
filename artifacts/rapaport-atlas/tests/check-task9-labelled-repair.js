// p[j] is the desired site of the token currently at j, in IK cycle order.
// planRepair emits a paid frame-returning word in O(n + word.length) time.
// checkRepair separately replays it on literal physical site permutations.
"use strict";
const assert = require("node:assert/strict");
const {displacement} = require("./check-task9-frame-displacement.js");
const mod=(x,n)=>(x%n+n)%n;
function bestCut(p){const n=p.length,v=Array(n+1).fill(0);let base=0;for(let a=0;a<n;a++){const lo=Math.min(a,p[a]),hi=Math.max(a,p[a]),d=hi-lo;base+=d;if(d){v[lo+1]+=n-2*d;v[hi+1]-=n-2*d;}}const costs=Array(n);for(let c=0;c<n;c++){base+=v[c];costs[c]=base;}return costs;}

function planRepair(p) {
  const n=p.length;
  const {F,Fstar,frame:alignedFrame}=displacement(p);
  const cutCosts=bestCut(p);
  let cut=0;
  for(let c=1;c<n;c++)if(cutCosts[c]<cutCosts[cut])cut=c;
  const foot=cutCosts[cut];
  assert(foot<=2*F);
  let frame=0, swaps=0;
  const word=[];
  function rotate(want){
    let steps=mod(want-frame,n);
    if(steps>n/2)steps-=n;
    while(steps>0){word.push("K","I");steps--;}
    while(steps<0){word.push("I","K");steps++;}
    frame=mod(want,n);
  }
  const line=Array.from({length:n},(_,j)=>mod(p[mod(j+cut,n)]-cut,n));
  for(let i=1;i<n;i++){
    for(let j=i;j>0&&line[j-1]>line[j];j--){
      rotate(-(j-1+cut));
      word.push("S");
      [line[j-1],line[j]]=[line[j],line[j-1]];
      swaps++;
    }
  }
  rotate(0);
  assert.equal(frame,0);
  assert(line.every((x,j)=>x===j),"sorted line");
  assert(swaps<=foot && 2*swaps>=F);
  assert(word.length<=10*F+4*n);
  return {F,Fstar,alignedFrame,cut,swaps,word:word.join("")};
}

function planRepairToFrame(p,frame) {
  const n=p.length, {sign,c}=frame;
  if((sign!==1&&sign!==-1)||!Number.isSafeInteger(c))throw Error("Invalid dihedral frame.");
  const shift=mod(c,n);
  const aligned=Array.from({length:n},(_,j)=>p[mod(sign*(j-shift),n)]);
  const r=planRepair(aligned);
  let steps=shift;
  if(steps>n/2)steps-=n;
  const rotation=steps>=0?"KI".repeat(steps):"IK".repeat(-steps);
  const prefix=(sign===-1?"K":"")+rotation;
  return {Fprescribed:r.F,frame:{sign,c:shift},word:prefix+r.word,swaps:r.swaps};
}

function checkRepair(p) {
  const r=planRepair(p), n=p.length;
  const I=x=>x%2 ? x-1 : x+1<n ? x+1 : x;
  const K=x=>x===0 ? x : x%2 ? (x+1<n ? x+1 : x) : x-1;
  const S=x=>x===0 ? 1 : x===1 ? 0 : x;
  const chart=[0];
  for(let j=1;j<n;j++)chart.push(I(K(chart[j-1])));
  assert.equal(new Set(chart).size,n);
  let board=Array(n), frame=Array.from({length:n},(_,j)=>j);
  for(let j=0;j<n;j++)board[chart[j]]=chart[p[j]];
  for(const letter of r.word){
    const g={I,K,S}[letter], after=Array(n);
    for(let j=0;j<n;j++)after[g(j)]=board[j];
    board=after;
    if(letter!=="S")frame=frame.map(g);
  }
  assert(frame.every((x,j)=>x===j),"literal frame return");
  assert(board.every((x,j)=>x===j),"literal named endpoint");
  return r;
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
module.exports={planRepair,planRepairToFrame,checkRepair};

