'use strict';
function feasible(v,d,A,B,exposures,period){
  if(d!==1&&d!==2) throw Error('scope is one or two consecutive backsteps');
  const mid=((v-1)%period+period)%period;
  return A.every((a,i)=>a<=v||B[i]>=v-d||(d===2&&exposures[i].includes(mid)));
}
function controls(){
  const A=[3,8,13], B=[-9,-4,1], E=[[3],[2],[1]];
  // Events 3 -> 2 -> 1 require the interior height. A literal replay:
  const replay=walk=>{ let j=0; for(const x of walk) if([3,2,1][j]===x) j++; return j===3; };
  if(!replay([0,1,2,3,2,1,2,3,4])||replay([0,1,2,3,1,2,3,4]))throw Error('midpoint replay');
  if(!feasible(3,2,A,B,E,6)||A.every((a,i)=>a<=3||B[i]>=1))throw Error('midpoint guard');
  if(Array.from({length:9},(_,v)=>feasible(v,1,[2,6,8,12],[-5,-1,1,5],[],8)).some(Boolean))throw Error('one-step fixture');
}
controls();
