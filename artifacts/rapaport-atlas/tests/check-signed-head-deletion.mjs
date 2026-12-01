// Run with Node.js: node artifacts/rapaport-atlas/tests/check-signed-head-deletion.mjs
// Checks the projection in notes/2026-12-01/0632.md against the literal I/K/S matchings.
// This is a finite replay test, not a proof of asymptotic diameter.
function verify(){
 const mod=(a,b)=>(a%b+b)%b, assert=(p,m)=>{if(!p)throw Error(m)}, eq=(a,b)=>a.join()===b.join();
 let seed=638,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>8);
 function model(n){
   let id=Array.from({length:n},(_,i)=>i), swap=(a,i,j)=>{[a[i],a[j]]=[a[j],a[i]];};
   let gen=Object.fromEntries(["I","K"].map((k,s)=>{let a=id.slice();for(let i=s;i+1<n;i+=2)swap(a,i,i+1);return [k,a];}));
   gen.S=[1,0,...id.slice(2)];let f=[id],act=(a,g)=>gen[g].map(i=>a[i]);
   for(let h=0;h<2*n;h++)f.push(act(f[h],h%2?"K":"I"));
   assert(eq(f.at(-1),id),"frame period");let c=id.map(j=>f[2*j][0]),inv=id.slice();c.forEach((v,i)=>inv[v]=i);
   let read=(a,h)=>f[mod(h,2*n)].map(i=>a[inv[i]]),cycle=a=>c.map(i=>a[i]);
   let move=(h,s)=>(Boolean(mod(h,2))===(s===1))?"K":"I";
   return {id,act,read,cycle,move,swap};
 }
 let motions=0,exactEndpoints=0,seams=0;
 for(let N=4;N<=30;N++){
   let n=N-1,G=model(N),M=model(n);
   for(let trial=0;trial<20;trial++){
     let p=rand()%(2*N),j=rand()%N,big=G.id.slice(),star=j;
     function ph(h,x){let s=h-2*x+2,v=mod(s,2*N),q=(s-v)/(2*N);return 2*x-2+2*n*q+(v<2?0:v<4?1:v-2);}
     function project(){let U=Array(n);big.forEach((v,i)=>{if(v===star)return;let r=mod(i-j,N),q=(i-j-r)/N;U[mod(j+q*n+r-1,n)]=v;});return U;}
     let h=ph(p,j),small=project(),largeLiteral=G.read(big,p),smallLiteral=M.read(small,h);
     for(let z=0;z<350;z++){
       let step=rand()%3-1,old=h,reduced=null;
       if(step){largeLiteral=G.act(largeLiteral,G.move(p,step));p+=step;h=ph(p,j);assert(Math.abs(h-old)<=1,"projected head edge");if(h!==old)reduced=M.move(old,h-old);}
       else{
         largeLiteral=G.act(largeLiteral,"S");let b=Math.floor(p/2),i=mod(b,N),k=mod(b+1,N);
         if(big[i]===star||big[k]===star){j+=big[i]===star?1:-1;seams+=Number(i===N-1);h=ph(p,j);assert(Math.abs(h-old)===1,"deleted-token swap");reduced=M.move(old,h-old);}
         else{let a=mod(Math.floor(h/2),n);M.swap(small,a,(a+1)%n);reduced="S";}
         G.swap(big,i,k);
       }
       if(reduced)smallLiteral=M.act(smallLiteral,reduced);
       assert(eq(small,project()),"projected physical state");
       assert(eq(largeLiteral,G.read(big,p))&&eq(smallLiteral,M.read(small,h)),"literal generator replay");
       if(largeLiteral[0]!==star&&largeLiteral[1]!==star){
         assert(eq(G.cycle(largeLiteral).filter(x=>x!==star),M.cycle(smallLiteral)),"avoiding both endpoints preserves exact directed readout");exactEndpoints++;
       }
       motions++;
     }
   }
 }
 return {motions,exactEndpoints,seams};
}
const result = verify();
const expected = {"motions":189000,"exactEndpoints":158243,"seams":1291};
if (JSON.stringify(result) !== JSON.stringify(expected)) throw Error("Unexpected coverage");
console.log(result);
