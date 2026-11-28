from itertools import permutations
from fractions import Fraction
import json

# One deterministic width-one balanced lift per permutation, native coordinate frame.
def lift(p):
 n=len(p);d=[(v-i)%n for i,v in enumerate(p)]
 for i in sorted(range(n), key=lambda i:(d[i],i), reverse=True)[:sum(d)//n]:d[i]-=n
 assert sum(d)==0 and max(d)-min(d)<=n and max(map(abs,d))<n
 return d
def work(d):
 n=len(d); y=lambda i:i+d[i%n]
 inc=[0]*n;out=[0]*n;edges=[]
 for i in range(n):
  for j in range(i-2*n,i):
   if y(j)>y(i):inc[i]+=1;out[j%n]+=1;edges.append((j%n,i))
 assert all(d[i]==out[i]-inc[i] for i in range(n))
 v=[min(a,b) for a,b in zip(inc,out)]
 loads=[sum(j+d[j%n]>t for j in range(t-n+1,t+1)) for t in range(n)]
 neg=[sum(j+d[j%n]<=t for j in range(t+1,t+n)) for t in range(n)]
 assert loads==neg
 r=min(loads);G=0
 for ds,vs in ((d,v),([-d[-j%n] for j in range(n)],[v[-j%n] for j in range(n)])):
  for i,u in enumerate(ds):
   if u<=0:continue
   D=min(sum(j+ds[j%n]>t for j in range(i+1,t+1)) for t in range(i+u,i+n))
   assert D>=r-vs[i];G+=min(r//2,vs[i],D)
 w=[v[i]-abs(d[i]) for i in range(n)]
 B=max(25*sum(x for i,x in enumerate(w) if a>>i&1)+22*sum(bool(a>>i&1 and a>>j&1) for i,j in edges) for a in range(1<<n))
 return 25*(sum(v)-G)-B, dict(d=d,r=r,v=v,G=G,B25=B)
for n in (4,5,6,7):
 total=pos=0;best=None
 for p in permutations(range(n)):
  gap,x=work(lift(p));total+=1;pos+=(gap>0)
  if best is None or gap>best[0]:best=gap,p,x
 print(json.dumps(dict(n=n,total=total,positive_discrepancy=pos,max_gap25=best[0],permutation=best[1],details=best[2])),flush=True)
