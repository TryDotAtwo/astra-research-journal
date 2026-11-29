'use strict';
function validateEarliest(period,start,A){
  if(!A.length)return true;
  const t=[...new Set(A)].sort((a,b)=>a-b);
  if(t[0]<start||t[0]-start>=period)return false;
  return t.slice(1).every((x,i)=>x-t[i]<=period);
}
function controls(){
  if(!validateEarliest(6,0,[5,11,17,17]))throw Error('valid depth chain failed');
  if(validateEarliest(6,0,[5,12]))throw Error('impossible gap accepted');
  if(validateEarliest(6,0,[6]))throw Error('impossible initial exposure accepted');
  if(!validateEarliest(6,0,[]))throw Error('empty DAG lost');
}
if(require.main===module){controls();console.log('PASS: periodic earliest-prefix sanity guards');}
module.exports={validateEarliest};
