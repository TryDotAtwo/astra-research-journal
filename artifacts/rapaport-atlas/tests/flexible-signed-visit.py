#!/usr/bin/env python3
"""Exact signed movement visiting at least one height per set, no event order."""
import heapq
import random

def relaxed(weights, start, end, winding, exposures):
    n = len(weights)
    d = (end-start) % n
    w = [weights[(start+i)%n] for i in range(n)]
    f = [winding+int(i<d) for i in range(n)]
    limit = [n]*(n+1)
    for s in [*exposures, {end}]:
        if not s:
            raise ValueError("empty exposure set")
        if start not in s:
            a = [(v-start)%n for v in s]
            limit[min(a)] = min(limit[min(a)], max(a))
    for i in range(n-1,-1,-1):
        limit[i] = min(limit[i],limit[i+1])
    p = [0]
    for x in w:
        p.append(p[-1]+x)
    edge, gap = n, 0
    for a in range(n-1,-1,-1):
        if f[a]:
            edge = a
        b = min(edge,limit[a+1])
        gap = max(gap,p[b]-p[a])
    return sum(v*(abs(g) if g else 2) for v,g in zip(w,f))-2*gap

def reference(w,s,t,k,sets):
    n=len(w)
    y=s+(t-s)%n+k*n
    cover=[sum(1<<j for j,a in enumerate(sets) if v in a) for v in range(n)]
    start=(s,cover[s])
    q=[(0,*start)]
    dist={start:0}
    while q:
        g,x,m=heapq.heappop(q)
        if g!=dist[x,m]:
            continue
        if x==y and m==(1<<len(sets))-1:
            return g
        for z in (x-1,x+1):
            if min(s,y)-2*n<=z<=max(s,y)+2*n:
                state=(z,m|cover[z%n])
                cost=g+w[min(x,z)%n]
                if cost<dist.get(state,float('inf')):
                    dist[state]=cost
                    heapq.heappush(q,(cost,*state))

if __name__=='__main__':
    rng=random.Random(3819)
    checked=0
    assert relaxed([1]*6,0,0,0,[{0,3}])==0
    for n in range(3,10):
        for _ in range(220):
            w=[rng.randrange(10) for _ in range(n)]
            s,t=rng.randrange(n),rng.randrange(n)
            k=rng.randrange(-2,3)
            sets=[set(rng.sample(range(n),rng.randrange(1,n+1)))
                  for _ in range(rng.randrange(6))]
            a,b=relaxed(w,s,t,k,sets),reference(w,s,t,k,sets)
            assert a==b,(w,s,t,k,sets,a,b)
            checked+=1
    print(f'{checked}/{checked} flexible-exposure controls matched')
