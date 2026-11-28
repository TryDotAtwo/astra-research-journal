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
def scores(p):
 n=len(p)
 gap,d=work(lift(p))
 W=sum(map(abs,d['d'])); C=W//2+sum(d['v'])
 return (25*(W+2*C-d['G']),25*(C+3*W//2)+d['B25'])
import sys
for n in (list(map(int,sys.argv[1:])) or [4,5,6,7]):
 count=0; worst=None
 # Normalize the first target to 0; other shifts and target reflection are all included.
 for tail in permutations(range(1,n)):
  p=(0,)+tail
  phases=[scores(tuple((s*x+t)%n for x in p)) for s in (1,-1) for t in range(n)]
  U=min(x[0] for x in phases);L=min(x[1] for x in phases)
  count+=int(U>L)
  k=(U-L,p,U,L)
  if worst is None or k>worst:worst=k
 print(n,count,worst,flush=True)

# At n=8, cover every tied balanced width-one lift of the witness as well.
from itertools import combinations
p=(0,7,6,5,1,2,3,4)
n=len(p); all_u=[]; all_l=[]
for sign in (1,-1):
 for shift in range(n):
  q=[(sign*x+shift)%n for x in p]
  residues=[(v-i)%n for i,v in enumerate(q)]
  vals=[]
  for subset in combinations(range(n),sum(residues)//n):
   d=[x-n*(i in subset) for i,x in enumerate(residues)]
   if max(d)-min(d)>n: continue
   _,data=work(d)
   W=sum(map(abs,d)); C=W//2+sum(data['v'])
   vals.append((25*(W+2*C-data['G']),25*(C+3*W//2)+data['B25']))
  all_u.extend(x[0] for x in vals); all_l.extend(x[1] for x in vals)
  print(sign,shift,len(vals),min(x[0] for x in vals),min(x[1] for x in vals))
assert (len(all_u),min(all_u),min(all_l))==(38,500,472)
