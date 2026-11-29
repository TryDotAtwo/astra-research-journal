// Test exact realizability of prescribed bond words on an open line, ignoring cursor cost.
function compatible(L,R,start,end){const dp=Array.from({length:L.length+1},()=>new Uint8Array(R.length+1));dp[0][0]=1<<start;const apply=(mask,from,to)=>mask&(1<<from)?1<<to:0;for(let i=0;i<=L.length;i++)for(let j=0;j<=R.length;j++){const v=dp[i][j];if(i<L.length)dp[i+1][j]|=apply(v,L[i][1],L[i][0]);if(j<R.length)dp[i][j+1]|=apply(v,R[j][0],R[j][1]);}return !!(dp[L.length][R.length]&(1<<end));}
function gate(b,s,t){
 for(let i=0;i<s.length;i++)if(!compatible(b[i-1]??[],b[i]??[],s[i],t[i]))return false;
 return true;
}
function brute(b,s,t){
 const pos=b.map(()=>0), a=s.slice(), key=t.join('');
 function dfs(){
  if(pos.every((j,i)=>j===b[i].length))return a.join('')===key;
  for(let i=0;i<b.length;i++){
   const p=b[i][pos[i]];
   if(!p||a[i]!==p[0]||a[i+1]!==p[1])continue;
   pos[i]++;[a[i],a[i+1]]=[a[i+1],a[i]];
   if(dfs())return true;
   pos[i]--;[a[i],a[i+1]]=[a[i+1],a[i]];
  }return false;
 }
 return dfs();
}
const pair=[[0,1],[0,2],[1,2]], word=[[],...pair.map(x=>[x]),...pair.flatMap(x=>pair.map(y=>[x,y]))];
const tape=Array.from({length:27},(_,z)=>[z%3,(z/3|0)%3,z/9|0]);
let tested=0,passes=0;
for(const l of word)for(const r of word)for(const start of tape)for(const end of tape){
 const b=[l,r], ok=gate(b,start,end);
 if(ok!==brute(b,start,end))throw Error(JSON.stringify({b,start,end}));
 tested++;passes+=Number(ok);
}
let seed=2461, random=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n;
for(let k=0;k<4000;k++){
 const n=4+random(4), s=Array.from({length:n},()=>random(3)), a=s.slice(), b=Array.from({length:n-1},()=>[]);
 for(;;){
   const open=b.map((_,i)=>i).filter(i=>a[i]<a[i+1]);
   if(!open.length || random(8)===0)break;
   const i=open[random(open.length)];b[i].push([a[i],a[i+1]]);[a[i],a[i+1]]=[a[i+1],a[i]];
 }
 if(k%2){const i=random(n-1);if(b[i].length>1)b[i].reverse();else a[random(n)]=random(3);}
 const ok=gate(b,s,a);if(ok!==brute(b,s,a))throw Error(JSON.stringify({b,s,a}));
 tested++;passes+=Number(ok);
}
if(compatible([[0,1],[1,2]],[[1,2],[0,1]],1,1))throw Error('deadlock missed');
console.log({tested,passes});
