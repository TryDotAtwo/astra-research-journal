#!/usr/bin/env python3
"""Fractional support certificates; all validation uses exact rational arithmetic."""
from fractions import Fraction as F
from check_analytic_seam_bounds import density_condition,lex_optimum
from check_exceptional_support import choose_good

def min_bad_direction(n,active,w,order):
    """First failure of one directional prefix condition, shortest path DP."""
    D={(1,0):(F(0),())}
    best=(None,None)
    for i in order:
        N={}
        def update(key,cost,marks):
            if key not in N or cost<N[key][0]:N[key]=(cost,marks)
        for (d,prev),(cost,marks) in D.items():
            update((d+1,0),cost,marks)
            if i in active:
                dd=d-1 if prev else d
                vv=cost+w[i];mm=marks+(i,)
                if dd==0:
                    if best[0] is None or vv<best[0]:best=(vv,mm)
                else:
                    assert dd>0
                    update((dd,1),vv,mm)
        D=N
    return best

def min_bad(n,active,w,seam):
    assert seam not in active and len(w)==n and all(x>=0 for x in w)
    forward=[(seam+j)%n for j in range(1,n)]
    options=[min_bad_direction(n,active,w,forward),min_bad_direction(n,active,w,forward[::-1])]
    finite=[x for x in options if x[0] is not None]
    return min(finite,key=lambda x:x[0]) if finite else (None,None)

def brute(n,active,w,seam):
    a=tuple(sorted(active));best=None
    for mask in range(1<<len(a)):
        support=tuple(x for j,x in enumerate(a) if mask>>j&1)
        if not density_condition(n,support,2*seam):
            z=sum((w[i] for i in support),F(0))
            if best is None or z<best:best=z
    return best

def dag(n,active,order):
    """Only structurally reachable nonfailure states; edges labelled by take cost."""
    source=(0,1,0);sink=("failure",)
    states={source,sink};edges=[]
    cur={(1,0)}
    for q,i in enumerate(order):
        nxt=set()
        for d,prev in cur:
            u=(q,d,prev)
            v=(q+1,d+1,0)
            edges.append((u,v,None));nxt.add((d+1,0));states.add(v)
            if i in active:
                dd=d-1 if prev else d
                if dd==0:v=sink
                else:
                    v=(q+1,dd,1);nxt.add((dd,1));states.add(v)
                edges.append((u,v,i))
        cur=nxt
    return source,sink,states,edges

def verify_potential(n,active,w,order):
    source,sink,states,edges=dag(n,active,order)
    D={source:F(0)}
    # Edges occur in topological source-layer order.
    for u,v,label in edges:
        if u not in D:continue
        c=F(0) if label is None else w[label]
        z=D[u]+c
        if v not in D or z<D[v]:D[v]=z
    # This constructs a feasible dual-distance potential exactly when
    # all failure paths cost >=1 (or there are none).
    z={u:min(F(1),D.get(u,F(1))) for u in states}
    assert z[source]==0 and all(F(0)<=v<=F(1) for v in z.values())
    for u,v,label in edges:
        assert z[v]-z[u]<=(F(0) if label is None else w[label])
    return z[sink],len(states),len(edges)

def verify_fractional(n,counts,seam,w,dual):
    active={i for i,m in enumerate(counts) if m}
    score,support=min_bad(n,active,w,seam)
    assert score is None or score>=1
    if support is not None:
        assert not density_condition(n,support,2*seam)
        assert sum((w[i] for i in support),F(0))==score
    order=[(seam+j)%n for j in range(1,n)]
    graphs=[verify_potential(n,active,w,order),verify_potential(n,active,w,order[::-1])]
    assert all(x[0]==1 for x in graphs)
    # Exact feasible packing dual of bad supports.
    load=[F(0)]*n
    dual_score=F(0)
    for supp,v in dual:
        assert v>=0 and set(supp)<=active and not density_condition(n,supp,2*seam)
        dual_score+=v
        for i in supp:load[i]+=v
    assert all(x<=c for x,c in zip(load,counts))
    primal=sum((x*c for x,c in zip(w,counts)),F(0))
    assert dual_score==primal
    return primal,score,graphs

def test_shortest_bad():
    fixtures=[
        (5,{0,1,3},[F(1,2),F(2,3),F(0),F(3,5),F(0)]),
        (7,{1,2,3,5},[F(0),F(1,2),F(1,3),F(2,5),F(0),F(3,7),F(0)]),
        (8,set(range(1,8)),[F(0),F(1,2),F(1,2),F(0),F(1,2),F(0),F(1,2),F(1,2)]),
        (8,{0,1,4,5,6},[F(i%3,4) for i in range(8)]),
        (6,{0,2,4},[F(1) for _ in range(6)]),
        (6,set(),[F(0) for _ in range(6)]),
    ]
    k=0
    for n,active,w in fixtures:
        for seam in set(range(n))-active:
            ref=brute(n,active,w,seam)
            got,support=min_bad(n,active,w,seam)
            assert got==ref
            if got is not None:
                assert not density_condition(n,support,2*seam)
                assert sum((w[i] for i in support),F(0))==got
            k+=1
    print(f"PASS {k} exact weighted bad-support DAG tests vs direct subset+geometry oracle")

def strict_gap():
    n=8;seam=0
    counts=(0,1,1,1,1,1,1,1)
    w=tuple(map(F,[0]))+(F(1,2),F(1,2),F(0),F(1,2),F(0),F(1,2),F(1,2))
    dual=[((1,2),F(1,2)),((2,3,4),F(1,2)),((1,3,4,5),F(1,2)),((6,7),F(1))]
    val,minw,graphs=verify_fractional(n,counts,seam,w,dual)
    good,labels,D=choose_good(n,counts,seam)
    bad=sum(counts)-good
    assert val==F(5,2) and bad==3
    cap=min(sum(counts)+1,2*(val.numerator//val.denominator)+2)
    assert cap==6
    print("Exact strict gap:",dict(primal=str(val),minimum_bad_weight=str(minw),binary_exceptions=bad,cap=cap,graphs=graphs))
    for tr in [tuple(range(1,8)),(3,1,4,2,7,5,6)]:
        for s,e in [(0,0),(0,9),(1,8),(12,3)]:
            v,t=lex_optimum(n,tr,s,e,2*seam)
            assert t<=cap
    print("PASS 8 exact movement-optimal crossing controls for strict-gap certificate")

if __name__=="__main__":
    test_shortest_bad()
    strict_gap()
    print("ALL FRACTIONAL SUPPORT CONTROLS PASSED")

