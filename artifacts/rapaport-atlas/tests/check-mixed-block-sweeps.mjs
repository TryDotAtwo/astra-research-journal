// Fixed reduced line model: distinct-label replay with two physical ports per bond.
// This tests a constructive upper bound, not optimality or a cyclic diameter.
function run(q){let a=Array.from({length:3*q},(_,i)=>i),target=[...a.slice(2*q),...a.slice(q,2*q),...a.slice(0,q)],s=2*(q-1),h=s,m=0,steps=0;function swap(j,p){if((p>>1)!==j||Math.floor(a[j]/q)>=Math.floor(a[j+1]/q))throw Error("illegal "+[q,j,p,a]);[a[j],a[j+1]]=[a[j+1],a[j]];m+=Math.abs(p-h);h=p;steps++;}for(let t=0;t<q;t++){for(let j=q-1;j<=3*q-t-2;j++)swap(j,2*j);for(let j=2*q-2;j>=t;j--)swap(j,2*j+1);}m+=Math.abs(h-s);if(a.join()!==target.join()||steps!==3*q*q||m!==8*q*q-6*q+2)throw Error([q,m,steps]);return {q,m,length:m+steps};}
const cases=Array.from({length:100},(_,i)=>run(i+1));
if(cases[3].length!==154||cases[99].length!==109402)throw Error('control mismatch');
console.log({checked:cases.length, size4:cases[3], size100:cases[99]});
