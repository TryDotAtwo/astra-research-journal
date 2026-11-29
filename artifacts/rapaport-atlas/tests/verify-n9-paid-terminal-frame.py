from collections import deque
n=9
def gen(a,g):
 a=list(a)
 for i in ([0] if g=='S' else range(0 if g=='I' else 1,8,2)):a[i],a[i+1]=a[i+1],a[i]
 return tuple(a)
e=tuple(range(n)); start=(0,7,8,2,1,5,6,4,3)
F=[e]; L={e:0}
for f in F:
 for g in 'IK':
  x=gen(f,g)
  if x not in L:L[x]=len(F);F.append(x)
assert len(F)==18
nextframe=[[i,L[gen(f,'I')],L[gen(f,'K')]] for i,f in enumerate(F)]
def edge(z,j):return gen(z[0],'SIK'[j]),nextframe[z[1]][j]
def solve(end):
 a=(start,0);b=(e,L[end])
 ds=[{a:('',None)},{b:('',None)}];fs=[[a],[b]]; depth=[0,0];checked=[0,0]
 meet=None
 while fs[0] and fs[1]:
  x=int(len(fs[1])<len(fs[0]))
  nxt=[];depth[x]+=1
  for s in fs[x]:
   checked[x]+=1
   for j in range(3):
    y=edge(s,j)
    if y in ds[x]:continue
    ds[x][y]=('SIK'[j],s);nxt.append(y)
    if y in ds[1-x]: meet=y; break
   if meet:break
  if meet:break
  fs[x]=nxt
 assert meet
 def chain(x):
  s=meet;w=''
  while ds[x][s][1] is not None:
   g,s=ds[x][s];w+=g
  return w
 w=chain(0)[::-1]+chain(1)
 z=a
 for g in w:z=edge(z,'SIK'.index(g))
 assert z==b and len(w)==sum(depth)
 return dict(cost=len(w),word=w,depth=depth,seen=list(map(len,ds)),expanded=checked)
print('identity',solve(e))
print('witness-frame',solve((7,5,8,3,6,1,4,0,2)))
