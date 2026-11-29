'use strict';
function representatives(start,end,period,earliest){
  if(!Number.isInteger(period)||period<1)throw Error('positive integer period required');
  const cuts=[...new Set([start,...earliest.filter(x=>start<x&&x<=end),end+1])].sort((a,b)=>a-b);
  return cuts.slice(0,-1).flatMap((l,i)=>Array.from({length:Math.min(period,cuts[i+1]-l)},(_,j)=>l+j));
}
function controls(){
  let checked=0;
  for(let n=1;n<=12;n++)for(let h=-5;h<=60;h++)
    for(let a=-6;a<=10;a++)for(let b=-3;b<=13;b++){
      const A=[a,b];const seen=new Set(),ref=[];
      for(let v=-5;v<=h;v++){
        const key=A.filter(x=>x<=v).length+':'+((v%n+n)%n);
        if(!seen.has(key)){seen.add(key);ref.push(v);}
      }
      const out=representatives(-5,h,n,A);
      if(String(out)!==String(ref))throw Error('representatives differ');
      checked++;
    }
  return checked;
}
if(require.main===module) console.log(controls()+' representative-set checks');
module.exports={representatives};
