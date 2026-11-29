#!/usr/bin/env python3
"""Exact weighted travel through an ordered pair of flexible exposure sets."""
import heapq
import random

def ordered_pair(w,s,t,k,A,B):
    n=len(w)
    T=s+(t-s)%n+k*n
    # A monotone trip of 2(n-1) edges meets A then B regardless of residues.
    if abs(T-s)>=2*(n-1):
        q,r=divmod(abs(T-s),n)
        return q*sum(w)+sum(w[(min(s,T)+i)%n] for i in range(r))
    lo,hi=min(s,T)-n+1,max(s,T)+n-1
    F=[0]
    for x in range(lo,hi):
        F.append(F[-1]+w[x%n])
    cost=[float("inf")]*len(F)
    for indices,sign in [(range(len(F)),1),(range(len(F)-1,-1,-1),-1)]:
        best=float("inf")
        for i in indices:
            v=(lo+i)%n
            if v in A:
                best=min(best,abs(F[i]-F[s-lo])-sign*F[i])
            if v in B:
                cost[i]=min(cost[i],best+sign*F[i]+abs(F[T-lo]-F[i]))
    return min(cost)

def oracle(w,s,t,k,A,B):
    n=len(w)
    T=s+(t-s)%n+k*n
    def stage(x,m):
        if m==0 and x%n in A:m=1
        if m==1 and x%n in B:m=2
        return m
    start=(s,stage(s,0)); dist={start:0}; q=[(0,*start)]
    while q:
        z,x,m=heapq.heappop(q)
        if z!=dist[x,m]:continue
        if (x,m)==(T,2):return z
        for y in (x-1,x+1):
            if not min(s,T)-3*n <= y <= max(s,T)+3*n:continue
            v=(y,stage(y,m)); c=z+w[min(x,y)%n]
            if c<dist.get(v,float("inf")):
                dist[v]=c;heapq.heappush(q,(c,*v))

if __name__=="__main__":
    rng=random.Random(4919)
    assert ordered_pair([1]*6,0,3,0,{4},{1})==7
    assert ordered_pair([1,2,3],0,0,-10**9,{1},{2})==6*10**9
    ncase=0
    for n in range(3,11):
        for _ in range(200):
            w=[rng.randrange(6) for _ in range(n)]
            s,t=rng.randrange(n),rng.randrange(n)
            k=rng.randrange(-3,4)
            A=set(rng.sample(range(n),rng.randrange(1,n+1)))
            B=set(rng.sample(range(n),rng.randrange(1,n+1)))
            a,b=ordered_pair(w,s,t,k,A,B),oracle(w,s,t,k,A,B)
            assert a==b,(w,s,t,k,A,B,a,b)
            ncase+=1
    print(f"{ncase}/{ncase} ordered-pair controls matched")
