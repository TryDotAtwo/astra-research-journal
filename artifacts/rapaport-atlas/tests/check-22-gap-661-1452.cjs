
const A=require("node:assert/strict");
const newWords=["11111","0030","030","01030","01121","0121","00220","0220"];
const patterns=newWords.map(s=>Array.from(s,c=>+c+37));
const ext=patterns.map(s=>s.map(()=>0)), max=patterns.map(s=>s.slice(1).map(()=>0));
const n=61,L=new Int8Array(n), B=new Uint8Array(n*n), ports=new Int16Array(28);
for(let i=0;i<n;i++)L[i]=i;L[0]=1;L[1]=0;B[1]=1;ports[0]=1;
const lb=Array.from({length:23},(_,k)=>Math.max(0,Math.ceil((3*k-2)/2),({17:28,18:29,19:31,20:33,21:35})[k]??0));
let seen=0,z37=0,z38=0;
function extend(h,i,j){
 ext[j][i]++;
 if(i+1===patterns[j].length)return;
 let total=0;for(let k=1;k<=i+1;k++)total+=Math.abs(ports[k]-ports[k-1]);max[j][i]=Math.max(max[j][i],total);
 const span=Math.abs(ports[i+1]-ports[i])+patterns[j][i+1]-patterns[j][i];if(span<1)return;
 for(let s=-1;s<=1;s+=2){
  const q=h+s*span, d=q>>1;if(d===(h>>1))continue;
  const u=(d+n)%n,v=(u+1)%n,a=L[u],c=L[v],key=n*Math.min(a,c)+Math.max(a,c);
  if(B[key])continue;
  B[key]=1;L[u]=c;L[v]=a;ports[23+i]=q;
  extend(q,i+1,j);
  L[u]=a;L[v]=c;B[key]=0;
 }
}
function visit(h,k,left){
 seen++;
 if(!k){
  if(left===0){z38++;extend(h,0,0)}
  if(left===1){z37++;for(let j=1;j<patterns.length;j++)extend(h,0,j)}
  return;
 }
 for(let g=1;g<=left-lb[k-1];g++)for(let s=-1;s<=1;s+=2){
  const q=h+s*g, d=q>>1;if(d===(h>>1))continue;
  const u=(d+n)%n,v=(u+1)%n,a=L[u],c=L[v],key=n*Math.min(a,c)+Math.max(a,c);
  if(B[key])continue;
  B[key]=1;L[u]=c;L[v]=a;ports[23-k]=q;
  visit(q,k-1,left-g);
  L[u]=a;L[v]=c;B[key]=0;
 }
}
visit(1,22,38);
A.equal(seen,942702246);A.equal(z37,1394688);A.equal(z38,57323520);
A.deepEqual(ext,[[57323520,7364608,1241088,294912,0],[1394688,65536,65536,0],[1394688,1507328,0],[1394688,278528,32768,16384,0],[1394688,278528,81920,16384,0],[1394688,278528,81920,0],[1394688,65536,16384,16384,0],[1394688,817152,802816,0]]);
A.deepEqual(max,[[3,4,6,6],[2,3,4],[2,4],[2,3,4,6],[2,3,4,6],[2,3,4],[2,3,4,6],[2,3,5]]);
console.log({seen,z37,z38,ext,max});

const forbidden=["000","001","100","0101","1010","0020","0200","0110","020","0111","1110","0021","1200","0210","0120","0102","2010","0211","1120","01120","02110","11111","0030","0300","030","01030","03010","01121","12110","0121","1210","00220","02200","0220"];
const h=new Map([["",0],["0",-12],["00",-24],["1",-5],["10",-18],["01",-13],["010",-25],["101",-19],["002",-14],["02",-8],["020",0],["011",-20],["11",-6],["111",-7],["12",0],["120",-12],["021",-9],["012",-9],["2",0],["20",-12],["201",-13],["112",0],["0112",-10],["0211",0],["1111",-8],["003",-3],["03",0],["030",0],["0103",-4],["0301",-1],["121",-1],["1211",-2],["0022",-4],["022",0],["0220",0]]);
const states=new Set(['']);for(const s of forbidden)for(let i=1;i<s.length;i++)states.add(s.slice(0,i));
A.equal(states.size,35);A.equal(h.size,states.size);A.ok([...states].every(s=>h.has(s)));
A.equal(h.get(''),0);A.equal(Math.min(...h.values()),-25);
let edges=0;
for(const s of states)for(let x=0;x<=4;x++){let t=s+x;if(forbidden.some(f=>t.endsWith(f)))continue;while(!states.has(t))t=t.slice(1);A.ok(11*x-12>=h.get(t)-h.get(s));edges++}
A.equal(edges,139);console.log({states:states.size,edges,minimumPotential:-25});
