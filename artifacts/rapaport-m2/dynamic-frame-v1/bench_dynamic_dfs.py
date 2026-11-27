from dynamic_guard import Guard,static
from random import Random
from time import perf_counter
def step(p,g):
 n=len(p)
 if g=='X':return [p[1],p[0]]+p[2:]
 return [p[((g=='E')-i)%n] for i in range(n)]
def query(start,dyn,cap=800,B=10):
 count=0;guard=Guard(start) if dyn else None
 def dfs(p,r,last):
  nonlocal count
  if count>=cap:return None
  count+=1
  value=guard.value() if dyn else static(p)
  if value>r:return False
  if value==0:return True
  if not r:return False
  for g in 'EOX':
   if g==last:continue
   if dyn:guard.move(g)
   ans=dfs(None if dyn else step(p,g),r-1,g)
   if dyn:guard.move(g)
   if ans is not False:return ans
  return False
 ans=dfs(None if dyn else start,B,'');return ans,count
rng=Random(723194)
for n in (16,64,128,512):
 starts=[]
 for _ in range(30):
  p=list(range(n));last=''
  for i in range(10):
   g=rng.choice([a for a in 'EOX' if a!=last]);p=step(p,g);last=g
  starts.append(p)
 t=perf_counter();a=[query(p,True) for p in starts];d=perf_counter()-t
 t=perf_counter();b=[query(p,False) for p in starts];s=perf_counter()-t
 assert a==b
 print(n,len(a),sum(c for _,c in a),sum(x is True for x,_ in a),sum(x is None for x,_ in a),'dynamic',round(d,4),'static',round(s,4),'ratio',round(s/d,2),flush=True)
