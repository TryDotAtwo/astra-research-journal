// Run with Node.js. Travel is on a lifted port line; swaps are on floor(h/2).
"use strict";
const assert = require("node:assert/strict");
let n, labels, used;
const ports=[1];
function step(h, q, visit) {
  const b = Math.floor(q / 2);
  if (b === Math.floor(h / 2)) return;
  const j = (b%n+n)%n, next=(j+1)%n;
  const a=labels[j], c=labels[next];
  const key=n*Math.min(a,c)+Math.max(a,c);
  if (used[key]) return;
  used[key]=1; labels[j]=c; labels[next]=a;
  ports.push(q); visit(q); ports.pop();
  labels[j]=a; labels[next]=c; used[key]=0;
}


function test(size,gaps,cap){
n=size; labels=Array.from({length:n},(_,i)=>i);
used=new Uint8Array(n*n);used[1]=1;labels[0]=1;labels[1]=0;
let visited=0, count=0, firstThree=0;
const patterns=['0021','0210','0120','0102','0211','01120'].map(s=>[...s].map(x=>37+Number(x)));
const ext=patterns.map(p=>Array(p.length).fill(0));
function extend(h,p,i){
 ext[p][i]++;
 if(p===3&&i===2)firstThree=Math.max(firstThree,Math.abs(ports[1]-ports[0])+Math.abs(ports[2]-ports[1])+Math.abs(ports[3]-ports[2]));
 if(i+1===patterns[p].length)return;
 const g=Math.abs(ports[i+1]-ports[i])+patterns[p][i+1]-patterns[p][i];
 if(g<1)return;
 for(const sign of [-1,1])step(h,h+sign*g,q=>extend(q,p,i+1));
}
function walk(h,k,budget){
 visited++;
 if(!k){count++;if(gaps===22&&cap===37)for(let p=0;p<patterns.length;p++)extend(h,p,0);return}
 const lower=Math.max(0,Math.ceil((3*(k-1)-2)/2),({17:28,18:29,19:31,20:33,21:35})[k-1]??0);
 for(let g=1;g<=budget-lower;g++)for(const sign of [-1,1])step(h,h+sign*g,q=>walk(q,k-1,budget-g));
}
walk(1,gaps,cap);return {size,gaps,cap,visited,count,ext,firstThree};
}

const target=[[1394688,65536,16384,0],[1394688,817152,286720,0],[1394688,278528,81920,0],[1394688,278528,32768,0],[1394688,817152,286720,0],[1394688,278528,81920,16384,0]];
for(const size of [61,15,16,17,18,19,20,21]) {
 const r=test(size,22,37);assert.deepEqual(r.ext,target);assert.equal(r.firstThree,4);
 console.log(JSON.stringify(r));
}
const forbidden=['000','001','100','0101','1010','0020','0200','0110','020','0111','1110'];
for(const s of ['0021','0210','0120','0102','0211','01120'])for(const t of [s,[...s].reverse().join('')])if(!forbidden.includes(t))forbidden.push(t);
const st=new Set(['']);for(const x of forbidden)for(let j=1;j<x.length;j++)st.add(x.slice(0,j));
const h=s=>['00','010'].includes(s)?-2:['0','10','20','101','120','201','01','002','011'].includes(s)?-1:0;
let count=0;
for(const s of st)for(let x=0;x<=3;x++){
 let y=s+x;if(forbidden.some(x=>y.endsWith(x)))continue;
 while(!st.has(y)) y=y.slice(1);
 assert.ok(x-1>=h(y)-h(s));count++;
}
assert.equal(st.size,24);assert.equal(count,74);console.log({states:st.size,count});
