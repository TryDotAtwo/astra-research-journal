// Exact literal window replacement on 100 projected n=8 controls from public row 1109.
// This is not a Kaggle submission or a test of the official incumbent routes.
// Node.js, no dependencies. Public input witness: Mobius, Task 9, row 1109.
// Compare a fixed-order projected route with all shortest literal size-eight paths.
// Finite diagnostic, not a diameter proof or score improvement.
function pilot(word,initial){
 const mod=(a,b)=>(a%b+b)%b, assert=(p,m)=>{if(!p)throw Error(m)},eq=(a,b)=>a.join()===b.join();
 const cache={};function M(n){if(cache[n])return cache[n];let id=Array.from({length:n},(_,i)=>i), swap=(a,i,j)=>{[a[i],a[j]]=[a[j],a[i]];},g={S:[1,0,...id.slice(2)]};for(let k of ["I","K"]){g[k]=id.slice();for(let i=k==="I"?0:1;i+1<n;i+=2)swap(g[k],i,i+1);}let app=(a,k)=>g[k].map(i=>a[i]),f=[id];for(let h=0;h<2*n;h++)f.push(app(f[h],h%2?"K":"I"));let C=id.map(j=>f[2*j][0]), ring=a=>C.map(i=>a[i]),unring=a=>{let b=[];C.forEach((v,i)=>{b[v]=a[i]});return b},first=h=>mod(Math.floor(h/2)+mod(h,2),n),ds=h=>mod(h,2)?-1:1,move=(h,s)=>(Boolean(mod(h,2))===(s===1))?"K":"I",delta=(h,k)=>move(h,1)===k?1:-1;return cache[n]={ app, ring,unring,swap,first,ds,move,delta};}
 function lit(w,a){let m=M(a.length);return [...w].reduce(m.app,a);}
 const target=lit(word,initial);assert(target.every((x,i)=>x===i),"original witness");
 function del(w,a,star){
   let N=a.length,n=N-1,G=M(N),R=M(n),p=0,ring=G.ring(a),j=ring.indexOf(star),v="",corr=0;
   function ph(h,x){let s=h-2*x+2,r=mod(s,2*N),q=(s-r)/(2*N);return 2*x-2+2*n*q+(r<2?0:r<4?1:r-2);}
   let h=ph(p,j);if(G.first(p)===mod(j,N)){v+=R.move(h+G.ds(p),-G.ds(p));corr++;}
   for(let c of w){let o=h;if(c==="S"){let b=mod(Math.floor(p/2),N),k=(b+1)%N;if(ring[b]===star||ring[k]===star){j+=ring[b]===star?1:-1;h=ph(p,j);v+=R.move(o,h-o);}else v+="S";G.swap(ring,b,k);}
   else{p+=G.delta(p,c);h=ph(p,j);if(h!==o)v+=R.move(o,h-o);}}
   if(G.first(p)===mod(j,N)){v+=R.move(h,G.ds(p));corr++;}
   let rseq=G.ring(a).filter(x=>x!==star),init=R.unring(rseq),ending=Array.from({length:N},(_,i)=>ring[mod(G.first(p)+i*G.ds(p),N)]).filter(x=>x!==star);assert(eq(lit(v,init),R.unring(ending)),"one delete replay");return [v,init,corr];
 }
 function compress(w,a){
   let n=a.length,p=0,M0=M(n),P=2*n,bonds=[],dist=(a,b)=>Math.min(mod(b-a,P),mod(a-b,P));for(let c of w){if(c==="S")bonds.push(Math.floor(mod(p,P)/2));else p+=M0.delta(p,c);}
   let last=[0],cost=[0],parents=[];
   for(let j of bonds){let next=[2*j,2*j+1],best=next.map(b=>{let v=last.map((x,i)=>cost[i]+dist(x,b));return [Math.min(...v),v.indexOf(Math.min(...v))]});parents.push(best.map(v=>v[1]));cost=best.map(v=>v[0]);last=next;}
   let stop=mod(p,P),v=last.map((x,i)=>cost[i]+dist(x,stop)),idx=v.indexOf(Math.min(...v)),route=[];
   for(let i=bonds.length-1;i>=0;i--){route.unshift(2*bonds[i]+idx);idx=parents[i][idx];}
   let q=0,s="",go=t=>{while(q!==t){let d=mod(t-q,P)<=mod(q-t,P)?1:-1;s+=M0.move(q,d);q=mod(q+d,P);}};for(let t of route){go(t);s+="S";}go(stop);assert(s.length===Math.min(...v)+bonds.length,"DP price");assert(eq(lit(w,a),lit(s,a)),"compressed replay");return s;
 }
 let ex=M(8), enc=a=>a.reduce((k,z)=>8*k+z,0),q=[Array.from({length:8},(_,i)=>i)],ds=new Map([[enc(q[0]),0]]),lo=new Map([[enc(q[0]),0]]),hi=new Map([[enc(q[0]),0]]);
for(let i=0;i<q.length;i++){let x=enc(q[i]),d=ds.get(x);for(let g of ["I","K","S"]){let z=ex.app(q[i],g),key=enc(z);if(!ds.has(key)){ds.set(key,d+1);q.push(z);}if(ds.get(key)===d+1){let l=lo.get(x)+Number(g==="S"),h=hi.get(x)+Number(g==="S");lo.set(key,Math.min(l,lo.get(key)??Infinity));hi.set(key,Math.max(h,hi.get(key)??-Infinity));}}}
assert(ds.size===40320,"size-8 coverage");let maxGap=0,exactSum=0,dpExact=0,below=0, projS=0,minS=0,maxS=0,over=0,above=0,atLeastMotion=0;
let caps=[4,6,8,10,12,14,16,20,24],tests={};for(let k of caps)tests[k]={sum:0,wins:0,exact:0,swapDelta:0,headDelta:0,steps:0,strictN:0,strictWins:0,strictSaves:0,strictGap:0};
let words=new Map([[enc(q[0]),""]]);for(let a of q){let key=enc(a);for(let g of ["I","K","S"]){let z=enc(ex.app(a,g));if(ds.get(z)===ds.get(key)+1&&!words.has(z))words.set(z,words.get(key)+g);}}
let memo=new Map();function optimalWindow(w){if(!memo.has(w))memo.set(w,words.get(enc(lit(w,q[0]))));return memo.get(w);}
function refine(w,cap){let changes=0;while(true){let best=null;for(let i=0;i<w.length;i++)for(let j=i+2;j<=Math.min(w.length,i+cap);j++){let z=optimalWindow(w.slice(i,j)),save=j-i-z.length;if(save>0&&(!best||save>best.save))best={i,j,z,save};}if(!best)return [w,changes];w=w.slice(0,best.i)+best.z+w.slice(best.j);changes++;}}
const countS=w=>[...w].filter(c=>c==="S").length;

let seed=702,rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>8),result={};
 for(let end of [22,15,8]){let stats={raw:0,adjacent:0,dp:0,wins:0,n:100};for(let c=0;c<100;c++){
   let x=word,a=initial;while(a.length>end){[x,a]=del(x,a,a[rng()%a.length]);}
   let st=[];for(let b of x){if(st.at(-1)===b)st.pop();else st.push(b);}let y=compress(st.join(""),a);
   if(end===8){let last=lit(x,a),reduced=a.map(v=>last.indexOf(v)),key=enc(reduced),e=ds.get(key),z=[...y].filter(c=>c==="S").length;for(let cap of caps){let [r,steps]=refine(y,cap),out=tests[cap];assert(eq(lit(r,a),last),"replacement replay");assert(r.length>=e,"global lower");out.sum+=r.length;out.wins+=Number(r.length<y.length);out.exact+=Number(r.length===e);out.swapDelta+=z-countS(r);out.headDelta+=y.length-r.length-(z-countS(r));out.steps+=steps;if(y.length>cap){out.strictN++;out.strictWins+=Number(r.length<y.length);out.strictSaves+=y.length-r.length;out.strictGap+=y.length-e;}}projS+=z;minS+=lo.get(key);maxS+=hi.get(key);over+=Math.max(0,z-hi.get(key));above+=Number(z>hi.get(key));atLeastMotion+=Math.max(0,y.length-z-(e-lo.get(key)));assert(e<=y.length,"exact bound");exactSum+=e;maxGap=Math.max(maxGap,y.length-e);dpExact+=Number(y.length===e);below+=Number(e<=407*(8/30)**2);}
   stats.raw+=x.length;stats.adjacent+=st.length;stats.dp+=y.length;stats.wins+=Number(y.length<st.length);
 }result[end]=stats;}return {...result,exactSum,maxGap,dpExact,below,projS,minS,maxS,over,above,atLeastMotion,states:ds.size,tests};
}
const result = pilot("KSKSIKSKSKIKSKSKIKSKSKIKSKSKIKSIKIKSKSKIKSKSKIKSKSKIKSIKIKSKSIKSIKSKIKIKIKSKSIKSKIKIKSKSIKSKIKIKSKSIKSKIKIKSIKSKSIKSKSIKIKSIKSIKIKSKSKIKIKSKSIKSKIKIKIKSKSKIKSKSKIKIKSIKSIKSKSIKSIKSIKISKIKSKSKIKSKSKIKSKSKIKISKIKSKSKIKSKSKIKSKSKIKISKISKSKISKISKSKISKISKIKISKISKIKSKSKISKIKISKISKIKISKISKIKISKISKISKISKSKISKISKIKISKSKIKSKSKIKSKSKIKSKSKISKIKSKSKIKISKSKIKSKSKISKIKSKSKIKSKSKIKSKSKIKISKIKIKISKSKISKSKISKIKISKSKIKSKS", [16,3,9,14,1,28,15,18,20,24,10,4,29,23,8,22,5,2,12,0,27,21,25,26,17,6,19,7,13,11]);

if (JSON.stringify(result) !== JSON.stringify({"8":{"raw":17655,"adjacent":3945,"dp":3263,"wins":89,"n":100},"15":{"raw":27444,"adjacent":12088,"dp":11378,"wins":91,"n":100},"22":{"raw":34761,"adjacent":23579,"dp":23051,"wins":94,"n":100},"exactSum":2047,"maxGap":33,"dpExact":4,"below":99,"projS":761,"minS":574,"maxS":582,"over":192,"above":62,"atLeastMotion":1029,"states":40320,"tests":{"4":{"sum":3263,"wins":0,"exact":4,"swapDelta":0,"headDelta":0,"steps":0,"strictN":100,"strictWins":0,"strictSaves":0,"strictGap":1216},"6":{"sum":3263,"wins":0,"exact":4,"swapDelta":0,"headDelta":0,"steps":0,"strictN":100,"strictWins":0,"strictSaves":0,"strictGap":1216},"8":{"sum":3235,"wins":13,"exact":5,"swapDelta":0,"headDelta":28,"steps":14,"strictN":100,"strictWins":13,"strictSaves":28,"strictGap":1216},"10":{"sum":3215,"wins":18,"exact":5,"swapDelta":0,"headDelta":48,"steps":23,"strictN":100,"strictWins":18,"strictSaves":48,"strictGap":1216},"12":{"sum":3050,"wins":41,"exact":14,"swapDelta":25,"headDelta":188,"steps":71,"strictN":99,"strictWins":41,"strictSaves":213,"strictGap":1216},"14":{"sum":2979,"wins":56,"exact":15,"swapDelta":24,"headDelta":260,"steps":95,"strictN":97,"strictWins":56,"strictSaves":284,"strictGap":1216},"16":{"sum":2940,"wins":61,"exact":17,"swapDelta":29,"headDelta":294,"steps":108,"strictN":96,"strictWins":60,"strictSaves":320,"strictGap":1213},"20":{"sum":2488,"wins":84,"exact":46,"swapDelta":100,"headDelta":675,"steps":213,"strictN":94,"strictWins":82,"strictSaves":771,"strictGap":1212},"24":{"sum":2116,"wins":94,"exact":88,"swapDelta":167,"headDelta":980,"steps":248,"strictN":87,"strictWins":85,"strictSaves":1100,"strictGap":1169}}})) throw Error('Unexpected counts');
console.log(result);
