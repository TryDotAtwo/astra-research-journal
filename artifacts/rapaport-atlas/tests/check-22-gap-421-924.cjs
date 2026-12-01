
const A=require("node:assert/strict");
const newWords=["01031","0311","01130"];
const patterns=newWords.map(s=>Array.from(s,c=>+c+37));
const ext=patterns.map(s=>s.map(()=>0)), max=patterns.map(s=>s.slice(1).map(()=>0));
const n=61,L=new Int8Array(n), B=new Uint8Array(n*n), ports=new Int16Array(40);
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
  if(left===0){z37++;for(let j=0;j<patterns.length;j++)extend(h,0,j)}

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



visit(1,22,37);
A.equal(seen,84413220);A.equal(z37,1394688);
A.deepEqual(ext,[[1394688,278528,32768,16384,0],[1394688,1507328,8192,0],[1394688,278528,81920,49152,0]]);
A.deepEqual(max,[[2,3,4,6],[2,4,5],[2,3,4,6]]);
console.log({seen,z37,ext,max});
const forbidden=["000","001","100","0101","1010","0020","0200","0110","020","0111","1110","0021","1200","0210","0120","0102","2010","0211","1120","01120","02110","11111","0030","0300","030","01030","03010","01121","12110","0121","1210","00220","02200","0220","00221","0221","011220","12200","1220","022110","01031","0311","01130","13010","1130","03110"];
const h=new Map([["",0],["0",-8],["00",-16],["1",-3],["10",-12],["01",-9],["010",-17],["101",-13],["002",-10],["02",-6],["020",0],["011",-14],["11",-4],["111",-5],["12",-1],["120",-9],["021",-7],["012",-7],["2",0],["20",-8],["201",-10],["112",0],["0112",-8],["0211",0],["1111",-6],["003",-3],["03",0],["030",0],["0103",-4],["0301",-1],["121",-2],["1211",-3],["0022",-4],["022",0],["0220",0],["01122",-2],["122",-1],["1220",0],["0221",0],["02211",-1],["031",-4],["0113",-1],["13",0],["130",-8],["1301",-9],["113",0],["0311",0]]);
const S=new Set(['']);for(const s of forbidden)for(let j=1;j<s.length;j++)S.add(s.slice(0,j));
A.equal(S.size,47);A.equal(S.size,h.size);A.ok([...S].every(k=>h.has(k)));A.equal(h.get(''),0);A.equal(Math.min(...h.values()),-17);let edges=0;
for(const s of S)for(let x=0;x<=4;x++){let t=s+x;if(forbidden.some(f=>t.endsWith(f)))continue;while(!S.has(t))t=t.slice(1);A.ok(7*x-8>=h.get(t)-h.get(s));edges++}
A.equal(edges,187);console.log({states:S.size,edges,minimumPotential:-17});