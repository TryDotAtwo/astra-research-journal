#!/usr/bin/env python3
"""Small exact controls for analytic fixed-trace seam bounds."""
from heapq import heappush,heappop
from check_ranked_trace import Native
from itertools import cycle

def density_condition(n,trace,e):
    """All prefixes/suffixes satisfy sum visited widths <= gap steps + seam cost."""
    active=set(trace)
    assert e%2==0 and e//2 not in active
    order=[(e+1+i)%(2*n) for i in range(2*n)]
    for walk in (order,order[::-1]):
        width=gap=0
        i=0
        while i<len(walk):
            if walk[i]//2 not in active:
                if i:gap+=1
                i+=1
                continue
            j=i+1
            while j<len(walk) and walk[j]//2 in active:j+=1
            # Entering active interval pays one gap edge; internal width counts
            # as soon as its entrance is reached.
            assert i>0
            gap+=1
            width+=j-i-1
            if width>gap+1:return False
            i=j
        assert width<=gap+1
    return True

def lex_optimum(n,trace,start,end,e):
    """Independent literal occurrence-mask Dijkstra on tuple (movement,crossings)."""
    m=len(trace)
    pre=[sum(1<<j for j,y in enumerate(trace[:i]) if (x-y)%n in (0,1,n-1))
         for i,x in enumerate(trace)]
    D={(start,0):(0,0)}
    q=[(0,0,start,0)]
    while q:
        v,t,f,mask=heappop(q)
        if D[f,mask]!=(v,t):continue
        if f==end and mask==(1<<m)-1:return v,t
        cand=[]
        for d in (-1,1):
            ff=(f+d)%(2*n)
            tt=t+int({f,ff}=={e,(e+1)%(2*n)})
            cand.append((v+1,tt,ff,mask))
        cand.extend((v,t,f,mask|1<<i) for i,x in enumerate(trace)
                    if x==f//2 and not(mask>>i&1) and mask&pre[i]==pre[i])
        for vv,tt,ff,mm in cand:
            z=(ff,mm)
            if (vv,tt)<D.get(z,(float("inf"),float("inf"))):
                D[z]=(vv,tt);heappush(q,(vv,tt,*z))
    raise AssertionError("no feasible full trace")

def test_density():
    fixtures=[
        (6,(0,2,4,0,2,4)),
        (8,(0,1,0,1,4,5,4,5)),
        (10,(0,1,2,1,0,2)),
        (7,(6,0,6,0,3,3)),
        (5,(2,2,2)),
        (6,()),
    ]
    tested=0;max_t=0
    for n,tr in fixtures:
        Native(n)
        seams=[2*i for i in range(n) if i not in tr and density_condition(n,tr,2*i)]
        print(f"n={n} trace={tr}: qualifying idle seams {seams}")
        for e in seams:
            for s,u in [(0,0),(0,n+1),(e,(e+1)%(2*n)),(n-1,1)]:
                v,t=lex_optimum(n,tr,s,u,e)
                assert t<=2 and t<=len(tr)+1,(n,tr,s,u,e,v,t)
                tested+=1;max_t=max(max_t,t)
    print(f"PASS {tested} support-criterion controls; max optimal crossing count {max_t}")

def replay_obstruction(L,h,q):
    assert q%2==0 and L>=3 and h>=1
    n=2*(L+h)
    A=tuple(range(L));B=tuple(range(L+h,2*L+h))
    tr=A*q+B*q
    N=Native(n)
    word=[]
    for _ in range(q):
        for f in range(2*n):
            if f%2==0 and f//2 in A+B:word.append("S")
            word.append(Native.move(f,1))
    got,end=N.extract("".join(word))
    assert end==0
    for i in range(n):
        pair={i,(i+1)%n}
        assert tuple(x for x in tr if x in pair)==tuple(x for x in got if x in pair)
    assert len(word)-len(tr)==2*n*q
    num=2*q*(L-2*h-4);den=4*L-6
    t=max(0,-(-num//den))
    print(f"n={n},L={L},h={h},q={q}, verified feasible M={2*n*q}, analytic t lower={t} at every idle seam")
    return t

if __name__=="__main__":
    test_density()
    assert replay_obstruction(7,1,2)==1
    assert replay_obstruction(14,1,4)==2
    assert replay_obstruction(26,1,8)==4
    assert replay_obstruction(40,10,16)>0
    print("ALL ANALYTIC-SEAM CONTROLS PASSED")

