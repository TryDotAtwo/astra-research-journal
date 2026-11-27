from collections import deque
from random import Random
from math import factorial
from dynamic_guard import static

def moves(n):
    r=tuple(range(n))
    return [tuple((1-i)%n for i in r),tuple(-i%n for i in r),(1,0)+r[2:]]

def apply(p,g): return tuple(p[i] for i in g)
def exact(n):
    r=tuple(range(n)); gs=moves(n); d={r:(0,-1)}; q=deque([r])
    while q:
        p=q.popleft()
        for i,g in enumerate(gs):
            v=apply(p,g)
            if v not in d: d[v]=(d[p][0]+1,i);q.append(v)
    assert len(d)==factorial(n)
    return r,gs,d

def run(n,seed,ns=120,L=48,w=10):
    r,g,d=exact(n); rng=Random(seed); count=hit=ties=saved=0
    for _ in range(ns):
        z=[]
        for i in range(L):z.append(rng.choice([j for j in range(3) if not z or j!=z[-1]]))
        for lo in range(L-w+1):
            count+=1; v=r
            for x in z[lo:lo+w]:v=apply(v,g[x])
            h=static(v)
            assert h<=d[v][0]<=w
            if h==w:ties+=1
            if d[v][0]==w:continue
            hit+=1; saved+=w-d[v][0]; end=v; repl=[]
            while v!=r:
                x=d[v][1]; repl.append(x);v=apply(v,g[x])
            repl.reverse()
            a=b=r
            for p in z: a=apply(a,g[p])
            for p in z[:lo]+repl+z[lo+w:]:b=apply(b,g[p])
            assert a==b and len(repl)==d[end][0]
    return n,count,hit,ties,saved
for n in range(5,9):print(run(n,19265+n))
