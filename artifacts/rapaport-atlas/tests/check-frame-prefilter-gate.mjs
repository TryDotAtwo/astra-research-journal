// One n=30 public witness, row 1109. The 32-bit mask is size-specific.
// This compares exact residual-screen decisions, not feasibility, wall time or score.
function experiment(w) {
const n=30,P=2*n,id=Array.from({length:n},(_,i)=>i);
const g={S:[1,0,...id.slice(2)]};for(let c of ['I','K']){let a=g[c]=id.slice();for(let i=c==='I'?0:1;i+1<n;i+=2)[a[i],a[i+1]]=[a[i+1],a[i]];}
const apply=(v,k)=>g[k].map(i=>v[i]);const action=w=>[...w].reduce(apply,id);
const F=[id];for(let q=1;q<P;q++)F.push(apply(F[q-1],q%2?'I':'K'));
const phase=new Map(F.map((x,i)=>[x.join(),i]));
const inv=p=>{const z=[];p.forEach((v,i)=>z[v]=i);return z;};const Finv=F.map(inv);
function T(p,qi){let mask=0,c=0;for(let i=0;i<n;i++)if(!(mask&(1<<i))){c++;for(let j=i;!(mask&(1<<j));j=Finv[qi][p[j]])mask|=1<<j;}return n-c;}
const D=F.map(p=>F.map((_,q)=>T(p,q))), H=Array.from({length:P},(_,q)=>Math.min(q,P-q)), M=D.map((f,old)=>Math.max(...f.map((t,q)=>q!==old?t+H[q]:0))), out={};let records=[];
for(let k of [12,24,48,72,96,144]){let stats=out[k]={windows:0,tried:0,skipped:0,survived:0,gateActive:0};for(let i=0;i+k<=w.length;i++){const x=w.slice(i,i+k),mv=x.replaceAll('S',''),s=k-mv.length, p=action(x),old=phase.get(action(mv).join());if(old===undefined)throw Error('phase');records.push([k,s,p,old]);stats.windows++;stats.gateActive+=Number(M[old]>s+k-1);}}
function run(use,count){let checksum=0;for(let [k,s,p,old] of records)for(let q=0;q<P;q++){if(q===old)continue;let h=Math.min(q,P-q),prune=M[old]>s+k-1 && D[old][q]>s+k-1-h;
if(count){out[k].tried++;out[k].skipped+=Number(prune);}if(use&&prune)continue;
const keep=T(p,q)+h<k;if(count&&keep){out[k].survived++;if(prune)throw Error('false rejection');}if(keep) checksum+=q+1;}return checksum;}
const base=run(false,true),filtered=run(true,false);if(base!==filtered)throw Error('mismatch');
return {out,base};
}
const result = experiment("KSKSIKSKSKIKSKSKIKSKSKIKSKSKIKSIKIKSKSKIKSKSKIKSKSKIKSIKIKSKSIKSIKSKIKIKIKSKSIKSKIKIKSKSIKSKIKIKSKSIKSKIKIKSIKSKSIKSKSIKIKSIKSIKIKSKSKIKIKSKSIKSKIKIKIKSKSKIKSKSKIKIKSIKSIKSKSIKSIKSIKISKIKSKSKIKSKSKIKSKSKIKISKIKSKSKIKSKSKIKSKSKIKISKISKSKISKISKSKISKISKIKISKISKIKSKSKISKIKISKISKIKISKISKIKISKISKISKISKSKISKISKIKISKSKIKSKSKIKSKSKIKSKSKISKIKSKSKIKISKSKIKSKSKISKIKSKSKIKSKSKIKSKSKIKISKIKIKISKSKISKSKISKIKISKSKIKSKS");
if (JSON.stringify(result) !== JSON.stringify({"out":{"12":{"windows":396,"tried":23364,"skipped":23035,"survived":0,"gateActive":396},"24":{"windows":384,"tried":22656,"skipped":15041,"survived":2375,"gateActive":384},"48":{"windows":360,"tried":21240,"skipped":0,"survived":16283,"gateActive":0},"72":{"windows":336,"tried":19824,"skipped":0,"survived":19824,"gateActive":0},"96":{"windows":312,"tried":18408,"skipped":0,"survived":18408,"gateActive":0},"144":{"windows":264,"tried":15576,"skipped":0,"survived":15576,"gateActive":0}},"base":2203362})) throw Error("Unexpected counts");
console.log(result);
