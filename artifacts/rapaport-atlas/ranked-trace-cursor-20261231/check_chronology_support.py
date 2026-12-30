#!/usr/bin/env python3
"""Chronology-aware bad support oracle, exact rational checks."""
from fractions import Fraction as F
from collections import defaultdict
from check_analytic_seam_bounds import density_condition,lex_optimum
from check_fractional_support import verify_fractional

def pair_transitions(trace,u,v):
    """Compatible interval endpoints: choose ordered points of two-label path."""
    a=b=0;path=[(0,0)]
    for x in trace:
        if x==u:a+=1;path.append((a,b))
        elif x==v:b+=1;path.append((a,b))
    out=defaultdict(list)
    for lo,(a,b) in enumerate(path):
        for aa,bb in path[lo:]:
            out[(a,aa)].append((b,bb))
    return out

def weight_prefix(n,trace,w):
    P=[[F(0)] for _ in range(n)]
    E=[[] for _ in range(n)]
    for j,(i,x) in enumerate(zip(trace,w)):
        P[i].append(P[i][-1]+x)
        E[i].append(j)
    return P,E

def scan_graph(n,trace,seam,reverse):
    """Each path is a compatible pair of ideals, direction-specific bad flag."""
    order=[(seam+j)%n for j in range(1,n)]
    if reverse:order.reverse()
    source=(0,0,0,1)  # layer, lower, upper, deficit (0 means failed)
    sink=("bad_terminal",)
    states={source,sink};cur={source};edges=[]
    prev_label=seam
    for layer,i in enumerate(order,1):
        trans=pair_transitions(trace,prev_label,i)
        nxt=set()
        for u in cur:
            _,a,b,d=u
            for aa,bb in trans[(a,b)]:
                if d==0:dd=0
                elif aa==bb:dd=d+1
                elif a==b:dd=d
                else:dd=d-1
                v=(layer,aa,bb,dd)
                edges.append((u,v,(i,aa,bb)))
                nxt.add(v);states.add(v)
        cur=nxt;prev_label=i
    close=pair_transitions(trace,prev_label,seam)
    for u in cur:
        _,a,b,d=u
        if d==0 and (0,0) in close[(a,b)]:
            edges.append((u,sink,None))
    return source,sink,states,edges

def solve_graph(n,trace,w,seam,reverse):
    P,E=weight_prefix(n,trace,w)
    source,sink,states,edges=scan_graph(n,trace,seam,reverse)
    D={source:F(0)};pred={}
    for u,v,interval in edges:
        if u not in D:continue
        if interval is None:cost=F(0)
        else:
            i,a,b=interval
            cost=P[i][b]-P[i][a]
        value=D[u]+cost
        if v not in D or value<D[v]:
            D[v]=value;pred[v]=(u,interval)
    # Exact LP distance potential construction; sink=1 iff feasible.
    z={u:min(F(1),D.get(u,F(1))) for u in states}
    assert z[source]==0
    for u,v,interval in edges:
        if interval is None:cost=F(0)
        else:
            i,a,b=interval;cost=P[i][b]-P[i][a]
        assert z[v]-z[u]<=cost
    ans=D.get(sink)
    witness=None
    if ans is not None:
        witness=[]
        u=sink
        while u!=source:
            u,interval=pred[u]
            if interval is not None:
                i,a,b=interval;witness.extend(E[i][a:b])
        witness=tuple(sorted(witness))
    return ans,witness,(z[sink],len(states),len(edges))

def min_bad_block(n,trace,w,seam):
    A=solve_graph(n,trace,w,seam,False)
    B=solve_graph(n,trace,w,seam,True)
    cand=[x for x in (A,B) if x[0] is not None]
    if not cand:return None,None,(A[2],B[2])
    x=min(cand,key=lambda v:v[0])
    return x[0],x[1],(A[2],B[2])

def brute_blocks(n,trace,w,seam):
    """Independent occurrence-mask ideal pairs; tiny controls only."""
    m=len(trace)
    pre=[sum(1<<j for j,y in enumerate(trace[:i]) if (x-y)%n in (0,1,n-1))
         for i,x in enumerate(trace)]
    ideals=[mask for mask in range(1<<m) if all(not (mask>>i&1) or mask&p==p for i,p in enumerate(pre))]
    best=None
    for I in ideals:
        for J in ideals:
            if I&J!=I:continue
            mask=J^I
            take=[i for i in range(m) if mask>>i&1]
            if not density_condition(n,{trace[i] for i in take},2*seam):
                cost=sum((w[i] for i in take),F(0))
                if best is None or cost<best:best=cost
    return best

def valid_block(n,trace,events):
    """Existence of containing ideals for explicit witness, via predecessor closure."""
    T=set(events)
    dep=lambda x,y:(x-y)%n in (0,1,n-1)
    J=set(T)
    stack=list(T)
    while stack:
        i=stack.pop()
        for j in range(i):
            if dep(trace[i],trace[j]) and j not in J:J.add(j);stack.append(j)
    # J is the predecessor closure; removing T must remain an ideal.
    I=J-T
    return all(not dep(trace[i],trace[j]) or j in I for i in I for j in range(i))

def test_oracle():
    traces=[
        (5,(0,1,0,2,1,2)),
        (6,(1,2,3,1,2,3)),
        (7,(6,0,6,0,3,3)),
        (8,(1,3,4,1,5,3,4)),
        (6,(0,2,4,0,2,4)),
        (5,()),
    ]
    checked=0
    for n,tr in traces:
        w=tuple(F((j*2+1)%5,3) for j in range(len(tr)))
        for seam in set(range(n))-set(tr):
            got,S,graphs=min_bad_block(n,tr,w,seam)
            ref=brute_blocks(n,tr,w,seam)
            assert got==ref,(n,tr,seam,got,ref)
            if S is not None:
                assert valid_block(n,tr,S)
                assert not density_condition(n,{tr[i] for i in S},2*seam)
                assert sum((w[i] for i in S),F(0))==got
            checked+=1
    print(f"PASS {checked} chronology-aware bad-block shortest path controls vs independent ideal-pair oracle")

def strict_gap():
    n=8;seam=0
    tr=tuple(range(1,8))+tuple(range(7,0,-1))
    assert all((x-y)%n in (0,1,n-1) for x,y in zip(tr,tr[1:]))
    marks={1,5,8,12}
    w=tuple(F(int(j in marks)) for j in range(len(tr)))
    obj=sum(w,F(0))
    val,witness,graphs=min_bad_block(n,tr,w,seam)
    assert val==1 and obj==4 and all(g[0]==1 for g in graphs)
    assert val==brute_blocks(n,tr,w,seam)
    # Independent exact lower certificate: four disjoint bad blocks.
    D=[(0,1),(5,6),(7,8),(12,13)]
    used=set()
    for a,b in D:
        E=set(range(a,b+1));assert not(E&used);used|=E
        assert valid_block(n,tr,E)
        assert not density_condition(n,{tr[i] for i in E},2*seam)
    assert len(D)==obj
    # Label-only optimum is exactly 5 by the scaled rational dual/primal.
    counts=(0,2,2,2,2,2,2,2)
    lam=(F(0),F(1,2),F(1,2),F(0),F(1,2),F(0),F(1,2),F(1,2))
    dual=[((1,2),F(1)),((2,3,4),F(1)),((1,3,4,5),F(1)),((6,7),F(2))]
    label,_,_=verify_fractional(n,counts,seam,lam,dual)
    assert label==5
    cap=2*int(obj)+2
    assert cap==10<2*int(label)+2==12
    print("Exact chronology gap:",dict(event_obj=str(obj),label_obj=str(label),cap=cap,graphs=graphs))
    for s,e in [(0,0),(0,9),(1,8),(12,3)]:
        v,t=lex_optimum(n,tr,s,e,2*seam)
        assert t<=cap
    print("PASS four exact movement-optimal crossing controls for chronology certificate")

if __name__=="__main__":
    test_oracle()
    strict_gap()
    print("ALL CHRONOLOGY SUPPORT CONTROLS PASSED")

