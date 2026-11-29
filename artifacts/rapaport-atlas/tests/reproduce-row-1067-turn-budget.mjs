// node reproduce-row-1067-turn-budget.mjs
// Fixture extracted from Mobius's pinned physical replay, see reproduce-row-1067-all-seams.mjs.
import assert from "node:assert/strict";
function experiment({pred,models,terminal:T}){
 const P=60,M=pred.length,full=(1<<M)-1,mod=(x,p=P)=>(x%p+p)%p;
 const needs=pred.map(ps=>ps.reduce((m,p)=>m|(1<<p),0)),where=models.map(x=>x.r);
 function leg(x,y,I){const s=Math.sign(y-x)||1,L=Math.abs(y-x),ts=[];let O=I;
  for(let j=0;j<M;j++){if(I>>j&1){ts[j]=0;continue;}const ds=pred[j].filter(i=>!(I>>i&1));const prev=Math.max(0,...ds.map(i=>ts[i]));
   ts[j]=Number.isFinite(prev)?prev+Math.min(...where[j].map(r=>mod(s*(r-x)-prev))):Infinity;
   if(ts[j]<=L)O|=1<<j;else ts[j]=Infinity;
  }return O;}
 const choices=[];for(let z=-57;z<=78;z++)if((z<=0||z>=T)&&Math.abs(z)+Math.abs(z-T)<=135&&leg(z,T,leg(0,z,0))===full)choices.push([Math.abs(z)+Math.abs(z-T),z]);
 choices.sort((a,b)=>a[0]-b[0]);
 function close(h,I){for(let j=0;j<M;j++)if(!(I>>j&1)&&(I&needs[j])===needs[j]&&where[j].includes(mod(h)))I|=1<<j;return I;}
 let search=new Map([["start",[0,close(0,0),0,0]]]),table={};
 for(let m=0;m<=45;m++){
  let next=new Map;
  for(const [x,I,prev,c] of search.values()){
   if(x===T&&I===full)table[m]=Math.min(c,table[m]??Infinity);
   for(const d of [-1,1]){const y=x+d;if(Math.abs(T-y)>44-m)continue;
    const J=close(y,I),f=c+Number(prev!==0&&prev!==d),key=[y,J,d].join(",");
    if(f<(next.get(key)?.[3]??Infinity))next.set(key,[y,J,d,f]);}
  }search=next;
 }
 return {oneTurn:choices[0],firstDistance:Number(Object.keys(table)[0]),turns:[33,35,43,45].map(k=>table[k])};
}
const result=experiment({"pred":[[],[0],[1],[1,2],[0],[3,4],[4],[],[6,7],[7,8],[9],[],[],[],[12,13]],"models":[{"r":[0,1],"pair":true},{"r":[58,59],"pair":true},{"r":[56,57],"pair":true},{"r":[58,59],"pair":true},{"r":[2,3],"pair":true},{"r":[0,1],"pair":true},{"r":[4,5],"pair":true},{"r":[8,9],"pair":true},{"r":[6,7],"pair":true},{"r":[8,9],"pair":true},{"r":[10,11],"pair":true},{"r":[14,15],"pair":true},{"r":[18,19],"pair":true},{"r":[22,23],"pair":true},{"r":[20,21],"pair":true}],"terminal":21});
assert.deepEqual(result,{"oneTurn":[135,-57],"firstDistance":33,"turns":[6,5,4,3]});
console.log(JSON.stringify(result));
