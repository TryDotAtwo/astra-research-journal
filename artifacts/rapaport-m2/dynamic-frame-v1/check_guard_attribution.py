from collections import Counter,deque
from dynamic_guard import profile,parity,signs,ring,static
from math import factorial
for n in range(4,9):
 r=tuple(range(n)); d={r:0};q=deque([r]);hist=Counter()
 while q:
  p=q.popleft()
  for v in (tuple(p[(1-i)%n] for i in r),tuple(p[-i%n] for i in r),(p[1],p[0])+p[2:]):
   if v not in d:d[v]=d[p]+1;q.append(v)
 assert len(d)==factorial(n)
 sig=signs(n)
 for p,dist in d.items():
  j=parity(p); R=[(S,ring(s,k,n)) for s in (1,-1) for k,S in enumerate(profile(p,s))]
  C=[((S+1)//2,min(i,2*n-i),j^sig[i]) for S,i in R]
  A=min(x for x,y,e in C); B=min(x+y for x,y,e in C); P=min(x+((e-x)%2) for x,y,e in C); F=min(x+y+((e-x)%2) for x,y,e in C)
  assert A<=min(B,P)<=max(B,P)<=F<=dist and F==static(p)
  for k,v in [('movement_gt_free',B>A),('parity_gt_free',P>A),('parity_after_movement',F>B),('movement_after_parity',F>P),('combination_gt_max',F>max(B,P))]:hist[k]+=v
 print(n,len(d),dict(hist))
