'use strict';
function allowed(v,H,B,C){
  const hi=H+1;
  const blocked=B.map((b,e)=>[Math.max(v,b+2),Math.min(hi,C[e]-1)]).filter(([l,r])=>l<=r).sort((a,b)=>a[0]-b[0]);
  const result=[]; let p=v;
  for(const [l,r] of blocked){if(p<l)result.push([p,l-1]);p=Math.max(p,r+1);}
  if(p<=hi)result.push([p,hi]); return result;
}
function controls(){
  let checked=0;
  for(let a=-4;a<=6;a++)for(let b=-4;b<=6;b++)for(let c=-4;c<=6;c++)for(let d=-4;d<=6;d++){
    const B=[a,b],C=[c,d],spans=allowed(-1,4,B,C);
    for(let w=-1;w<=5;w++){
      if(spans.some(([l,r])=>l<=w&&w<=r)!==C.every((x,i)=>w<B[i]+2||w>=x))throw Error('interval mismatch');
      checked++;
    }
  }
  return checked;
}
if(require.main===module)console.log(controls()+' interval-control endpoints');
module.exports={allowed,controls};
