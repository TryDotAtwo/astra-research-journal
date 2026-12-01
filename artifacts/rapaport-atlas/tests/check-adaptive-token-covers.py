from itertools import combinations
from collections import deque
from heapq import heappush,heappop
import json
n=8
goal=tuple(range(n))
def match(start):
    q=list(goal)
    for i in range(start,n-1,2):q[i],q[i+1]=q[i+1],q[i]
    return tuple(q)
G=(match(0),match(1),(1,0,*range(2,n)))
def step(p,g): return tuple(g[i] for i in p)
def build(target):
    d={target:0}; q=[(0,target)]
    while q:
        cost,p=heappop(q)
        if cost!=d[p]:continue
        for j,g in enumerate(G):
            child=step(p,g);c=cost+(2 if j!=2 else 2*sum(x<2 for x in p))
            if c<d.get(child,1000):d[child]=c;heappush(q,(c,child))
    assert len(d)==1680
    return d
groups={g:build(g) for g in combinations(goal,4)}
partitions=[(g,tuple(x for x in goal if x not in g)) for g in groups if g[0]==0]
base=[((0,1,2,3),(4,5,6,7)),((0,2,4,6),(1,3,5,7))]
d={goal:0};q=deque([goal])
while q:
    p=q.popleft()
    for g in G:
        child=step(p,g)
        if child not in d:d[child]=d[p]+1;q.append(child)
from random import Random
rng=Random(317105)
pair=list(combinations(range(4),2)); covers=set()
while len(covers)<64:
    edges=pair+rng.choices(pair,k=2)
    if sorted(sum(i in e for e in edges) for i in range(4))!=[4]*4:continue
    rng.shuffle(edges)
    cover=tuple(sorted(tuple(x for x,e in enumerate(edges) if i in e) for i in range(4)))
    covers.add(cover)
out=dict(states=len(d),partitions=len(partitions),covers=len(covers),gain=0,max_gain=0,base_eq=0,best_eq=0,half_gain=0,half_max=0,half_eq=0,first=None)
for p,exact in d.items():
    a={g:ds[tuple(p[i] for i in g)] for g,ds in groups.items()}
    old=(max(a[x]+a[y] for x,y in base)+3)//4
    new=(max(a[x]+a[y] for x,y in partitions)+3)//4
    top=max(sum(a[g] for g in h) for h in covers)
    half=max(new,(top+7)//8)
    assert old<=new<=half<=exact,(p,old,new,half,exact)
    out['gain']+=new>old;out['max_gain']=max(out['max_gain'],new-old)
    out['base_eq']+=old==exact;out['best_eq']+=new==exact
    out['half_gain']+=half>new;out['half_max']=max(out['half_max'],half-new)
    out['half_eq']+=half==exact
    if half>new and out['first'] is None:
        out['first']=[p,new,half,exact,min(h for h in covers if sum(a[g] for g in h)==top)]
print(json.dumps(out))
