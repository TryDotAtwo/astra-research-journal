// node winding-profile-frontier.mjs
import assert from "node:assert/strict";
let seed=20261129;
const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n);
const mod=(x,p)=>((x%p)+p)%p;
function exactDP(p,delta,events){
  const m=events.length,B=(m+1)*(p-1),lo=Math.min(0,delta-B),hi=Math.max(B,delta);
  const states=Array.from({length:1<<m},()=>new Map());
  states[0].set(0,0);
  for(let mask=0;mask<states.length;mask++)for(const [x,c] of states[mask]){
    for(let e=0;e<m;e++){
      const bit=1<<e,ev=events[e];
      if((mask&bit)||(ev.need&mask)!==ev.need)continue;
      const ns=states[mask|bit];
      for(const r of ev.phases)for(let y=lo+mod(r-lo,p);y<=hi;y+=p){
        const v=c+Math.abs(y-x);if(v<(ns.get(y)??Infinity))ns.set(y,v);
      }
    }
  }
  return Math.min(...[...states.at(-1)].map(([x,c])=>c+Math.abs(delta-x)));
}
function enumTraces(p,delta,events){
  const m=events.length;
  let best=Infinity,traces=0;
  function visit(mask,last,res){
    if(mask===(1<<m)-1){
      const ds=[...res,mod(delta-last,p)],D=ds.reduce((a,b)=>a+b,0),K=(delta-D)/p;
      ds.sort((a,b)=>b-a);
      best=Math.min(best,D+p*Math.abs(K)-2*ds.slice(0,Math.max(0,-K)).reduce((a,b)=>a+b,0));
      traces++;
      return;
    }
    for(let i=0;i<m;i++)if(!(mask&(1<<i))&&(events[i].need&mask)===events[i].need)
      for(const r of events[i].phases)visit(mask|(1<<i),r,[...res,mod(r-last,p)]);
  }
  visit(0,0,[]);return [best,traces];
}
let count=0;
for(let t=0;t<500;t++){
  const p=2+rnd(11),delta=rnd(6*p+1)-3*p,m=rnd(6),ev=[];
  for(let e=0;e<m;e++){
    let need=0;for(let j=0;j<e;j++)if(rnd(7)<2)need|=1<<j;
    const phases=[...new Set(Array.from({length:1+rnd(3)},()=>rnd(p)))];
    ev.push({need,phases});
  }
  const [b,tcount]=enumTraces(p,delta,ev);count+=tcount;
  assert.equal(exactDP(p,delta,ev),b);
}
console.log("500 posets; "+count+" phase/order traces; no disagreements");

// A merged profile can be nonconvex even when each trace is convex.
const commuting=[{need:0,phases:[4]},{need:0,phases:[8]}];
const lifted=[-12,0,12].map(x=>exactDP(12,x,commuting));
assert.deepEqual(lifted,[12,16,12]);
assert.equal(2*lifted[1]-lifted[0]-lifted[2],8);
console.log("nonconvex winding fixture: "+lifted.join(","));
