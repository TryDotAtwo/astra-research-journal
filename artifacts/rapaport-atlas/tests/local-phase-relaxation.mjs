// Eight-state phase lower bound for a fixed local swap order.
// 1 = AB, 2 = BC, 3 = AC; compare to an explicit 0/1 shortest-path state graph.
function local(events,side){let dp=new Map([[side*4+3,0]]);for(const bits of [...events,0]){let next=new Map();for(const [state,val] of dp){let prev=state>>2,ready=state&3;for(let end=0;end<2;end++){if(bits===0&&end!==side)continue;for(let seen=1;seen<=3;seen++){if(!((seen>>prev)&1)||!((seen>>end)&1)||((ready|seen)&bits)!==bits)continue;const move=prev!==end?1:(seen===3?2:0);const key=end*4+((ready|seen)&~bits);next.set(key,Math.min(next.get(key)??Infinity,val+move));}}}dp=next;}return Math.min(...dp.values());}
function bfs(events,side){
  const start=side*4+3, target=events.length*8+side*4;
  const q=[[start,0]], best=new Map([[start,0]]);
  function add(k,d){if(d<(best.get(k)??Infinity)){best.set(k,d);q.push([k,d]);}}
  for(let j=0;j<q.length;j++){
    const [key,d]=q[j];if(best.get(key)!==d)continue;
    const i=key>>3,s=(key>>2)&1,mask=key&3;
    add(i*8+s*4+(mask|1<<s),d);
    add(i*8+(1-s)*4+(mask|1<<(1-s)),d+1);
    if(i<events.length && (mask&events[i])===events[i])add((i+1)*8+s*4+(mask&~events[i]),d);
  }
  return Math.min(...[0,1,2,3].map(m=>best.get(target+m)??Infinity));
}
let count=0;
function enumerate(word,rest){
  for(const side of [0,1]){
    if(local(word,side)!==bfs(word,side))throw Error(JSON.stringify({word,side}));
    count++;
  }
  if(rest)for(const e of [1,2,3])enumerate([...word,e],rest-1);
}
enumerate([],7);
console.log({count});
