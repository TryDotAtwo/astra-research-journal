// Linear forced merge for monotonically oriented swaps; compare to explicit counting.
function uniquelyMerge(L,R,start,end) {
 let i=0,j=0,c=start,order=[];
 while(i<L.length||j<R.length){
  const l=i<L.length&&L[i][1]===c,r=j<R.length&&R[j][0]===c;
  if(l===r)return null;
  if(l){c=L[i++][0];order.push(0);}else{c=R[j++][1];order.push(1);}
 }
 return c===end?order:null;
}
function countMerges(L,R,start,end){
 function visit(i,j,c){
  if(i===L.length&&j===R.length)return Number(c===end);
  return (i<L.length&&L[i][1]===c?visit(i+1,j,L[i][0]):0)
       + (j<R.length&&R[j][0]===c?visit(i,j+1,R[j][1]):0);
 }
 return visit(0,0,start);
}
const pair=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],words=[[]];
for(let n=1;n<=3;n++)words.push(...words.filter(w=>w.length===n-1).flatMap(w=>pair.map(p=>[...w,p])));
let checked=0,feasible=0;
for(const L of words)for(const R of words)for(let s=0;s<4;s++)for(let t=0;t<4;t++){
 const exact=countMerges(L,R,s,t), result=uniquelyMerge(L,R,s,t);
 if(exact!==Number(result!==null))throw Error(JSON.stringify({L,R,s,t,exact}));
 checked++;feasible+=exact;
}
// Nonmonotone negative control. Both orders complete, so uniqueness requires orientation.
const L=[[1,0],[0,1]], R=[[0,1],[1,0]];
if(countMerges(L,R,0,0)!==2||uniquelyMerge(L,R,0,0)!==null)throw Error('negative control');
console.log({checked,feasible});
