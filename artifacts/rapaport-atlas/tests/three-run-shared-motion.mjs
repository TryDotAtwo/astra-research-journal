// Node.js: exact reduced line model, both phases per bond, fixed cursor endpoints.
function verify(q) {
  const n=3*q, H=2*(n-1), origin=2*(q-1), pow=Array.from({length:n},(_,i)=>3**i);
  const input=Array.from({length:n},(_,i)=>Math.floor(i/q));
  const target=Array.from({length:n},(_,i)=>2-Math.floor(i/q));
  const encode=a=>a.reduce((z,x,i)=>z+x*pow[i],0);
  const start=encode(input)*H+origin, goal=encode(target)*H+origin;
  const queue=[start], predecessor=new Uint8Array(3**n*H);
  predecessor[start]=255;
  let examined=0;
  for(let i=0;i<queue.length;i++){
    const k=queue[i], s=Math.floor(k/H), h=k%H, b=Math.floor(h/2);
    examined++;
    if(k===goal)break;
    function visit(z,move){if(!predecessor[z]){predecessor[z]=move;queue.push(z);}}
    if(h>0)visit(k-1,1);
    if(h+1<H)visit(k+1,2);
    const x=Math.floor(s/pow[b])%3, y=Math.floor(s/pow[b+1])%3;
    if(x<y)visit(k+(y-x)*(pow[b]-pow[b+1])*H,3);
  }
  if(!predecessor[goal])throw Error("unreachable");
  const rev=[];
  for(let k=goal;k!==start;){
    const move=predecessor[k];rev.push("-+S"[move-1]);
    if(move!==3){k+=(move===1?1:-1);continue;}
    const s=Math.floor(k/H),b=Math.floor((k%H)/2),x=Math.floor(s/pow[b])%3,y=Math.floor(s/pow[b+1])%3;
    k+=(y-x)*(pow[b]-pow[b+1])*H;
  }
  const word=rev.reverse().join("");let h=origin,swaps=0;
  // Carry exact labels as well as colors so that stable output is checked.
  const tape=Array.from({length:n},(_,i)=>i);
  for(const m of word){if(m==="S"){const b=Math.floor(h/2);if(Math.floor(tape[b]/q)>=Math.floor(tape[b+1]/q))throw Error("bad swap");[tape[b],tape[b+1]]=[tape[b+1],tape[b]];swaps++;}else h+=(m==="+"?1:-1);if(h<0||h>=H)throw Error("line boundary");}
  const stable=target.map((c,i)=>c*q+i%q);
  if(h!==origin||tape.some((x,i)=>x!==stable[i])||swaps!==3*q*q)throw Error("wrong terminal");
  return {q,cost:word.length,swaps,moves:word.length-swaps,examined,macro:12*q*q-5*q,word};
}
const results=[1,2,3,4].map(verify);
if(results.some((x,i)=>x.cost!==[7,34,81,148][i]))throw Error("oracle difference");
console.log(JSON.stringify(results,null,2));
