'use strict';
const assert = require('node:assert/strict');
function prefix(s,u,v){
  const q=Math.floor(u/s), r=u%s, h=Math.floor(v/s), t=v%s;
  return q*h+Math.max(0,q-s+t)+Math.min(r,h)+Number(t>0 && r>h && q>=s-t);
}
let checks=0;
for(let s=2;s<=15;s++){
  const m=s*s,n=m+1;
  for(let u=0;u<=m;u++) for(let v=0;v<=m;v++){
    let exact=0;
    for(let x=1;x<=u;x++) exact+=Number((s*x)%n<=v);
    const c=prefix(s,u,v);
    assert.equal(c,exact);
    assert.ok(4*Math.abs(m*c-u*v)<=m*(s+4));
    checks++;
  }
}
for(let s=2;s<=24;s+=2){
  assert.equal(prefix(s,s/2,s*s/2)-s/4,s/4);
}
console.log(checks+' exact prefix counts and even-size lower controls');
