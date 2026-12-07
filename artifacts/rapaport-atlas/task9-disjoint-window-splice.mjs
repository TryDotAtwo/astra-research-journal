import {planDisjointBatch,compileDisjointBatch} from "./task9-disjoint-batch-compiler.mjs";
const mod=(x,m)=>(x%m+m)%m;
// Return the best single splice among disjoint windows up to maxSwaps.
export function bestDisjointSplice(n,word,{start=0,maxSwaps=16}={}){
  if(!Number.isSafeInteger(n)||n<3||n>Math.floor(Number.MAX_SAFE_INTEGER/8))throw RangeError("invalid n");
  const N=2*n;if(typeof word!=="string"||/[^IKS]/.test(word))throw TypeError("expected I/K/S word");
  if(!Number.isSafeInteger(start)||start<0||start>=N||!Number.isSafeInteger(maxSwaps)||maxSwaps<2)throw RangeError("invalid frame or window limit");
  const swaps=[];let f=start;
  for(let p=0;p<word.length;p++){
    const g=word[p];
    if(g==="S")swaps.push({p,f,b:mod(-Math.ceil(f/2),n)});
    else f=mod(f+((f%2===0)===(g==="K")?1:-1),N);
  }
  let best={word,gain:0,startFrame:start,finishFrame:f};
  for(let j=0;j<swaps.length;j++){
    const left=swaps[j],B=[],used=new Set();
    for(let k=j;k<Math.min(j+maxSwaps,swaps.length);k++){
      const right=swaps[k],v=mod(right.b+1,n);
      if(used.has(right.b)||used.has(v))break;
      used.add(right.b);used.add(v);B.push(right.b);
      if(k===j)continue;
      const p=planDisjointBatch(n,B,left.f,right.f);
      const stop=right.p+1,oldLength=stop-left.p,gain=oldLength-p.length;
      if(gain>best.gain){const out=compileDisjointBatch(n,B,left.f,right.f,{maxOutput:oldLength});
        best={word:word.slice(0,left.p)+out.word+word.slice(stop),gain,startFrame:start,finishFrame:f,window:[left.p,stop],bonds:[...B],replacement:out.word};}
    }
  }
  return best;
}
