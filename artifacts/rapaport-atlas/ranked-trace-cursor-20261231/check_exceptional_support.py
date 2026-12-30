#!/usr/bin/env python3
"""Exact minimum exceptional-event selection for a seam support certificate."""
from itertools import product
from check_analytic_seam_bounds import density_condition,lex_optimum

def choose_good(n,counts,seam):
    """Return (max retained event weight, retained physical bonds, target deficit)."""
    assert len(counts)==n and counts[seam]==0 and all(x>=0 for x in counts)
    order=[(seam+q)%n for q in range(1,n)]
    # This control implementation carries a witness bitset with each DP value.
    # Production cost can instead use rolling values and one backtracking run
    # at the chosen target D.
    best=(-1,0,None)
    for D in range(1,n+1):
        cur={(1,0):(0,0)}
        for i in order:
            nxt={}
            def upd(key,w,m):
                if w>nxt.get(key,(-1,0))[0]:nxt[key]=(w,m)
            for (d,prev),(w,m) in cur.items():
                # Removing/skipping this bond: no width, q advances by one.
                if d<D:upd((d+1,0),w,m)
                if counts[i]:
                    dd=d-1 if prev else d
                    if dd>=1:upd((dd,1),w+counts[i],m|(1<<i))
            cur=nxt
        for prev in (0,1):
            w,m=cur.get((D,prev),(-1,0))
            if w>best[0]:best=(w,m,D)
    w,m,D=best
    good=tuple(i for i in range(n) if m>>i&1)
    assert w==sum(counts[i] for i in good)
    assert density_condition(n,good,2*seam)
    return w,good,D

def brute_good(n,counts,seam):
    """Independent spatial interval/width condition, direct subset oracle."""
    active=[i for i in range(n) if counts[i]]
    w=-1;good=None
    for mask in range(1<<len(active)):
        keep=tuple(i for j,i in enumerate(active) if mask>>j&1)
        if density_condition(n,keep,2*seam):
            score=sum(counts[i] for i in keep)
            if score>w:w,good=score,keep
    assert w>=0
    return w,good

def test_selection():
    fixtures=[
        (1,2,0,4,3),
        (0,1,4,1,0,3),
        (0,5,1,5,0,2,0),
        (4,0,3,2,1,0,3,0),
        (0,1,2,3,4,5,6,7,8),
        (0,0,0,0,0,0),
        (7,0,0,3,0,0),
        (2,4,1,0,3,2,5,1,0),
    ]
    checked=0;split_examples=[]
    for counts in fixtures:
        n=len(counts)
        for seam in range(n):
            if counts[seam]:continue
            dp,good,D=choose_good(n,counts,seam)
            ref,_=brute_good(n,counts,seam)
            assert dp==ref,(counts,seam,dp,ref)
            checked+=1
            goodset=set(good)
            deleted=[i for i,x in enumerate(counts) if x and i not in goodset]
            internal=[i for i in deleted if {(i-1)%n,(i+1)%n}<=goodset]
            if internal:split_examples.append((counts,seam,good,internal,sum(counts)-dp))
    print(f"PASS {checked} weighted support selection controls vs direct subset oracle.")
    print("Examples where optimal deletion splits an active run:",split_examples[:3])

def test_caps():
    fixtures=[
        (6,(1,1,2,3,3,1,3)),
        (7,(6,0,6,0,3,3)),
        (7,(1,2,3,4,1,2,3,4)),
        (8,(1,1,1,2,3,3,3)),
        (8,(0,1,2,0,1,2,5,5)),
        (5,(0,1,0,2,1,2)),
        (6,(0,2,4,0,2,4)),
        (5,()),
    ]
    checked=improved=split=0
    for n,tr in fixtures:
        counts=[tr.count(i) for i in range(n)]
        for seam in range(n):
            if counts[seam]:continue
            w,good,D=choose_good(n,counts,seam)
            bad=len(tr)-w
            cap=min(len(tr)+1,2*bad+2)
            goodset=set(good)
            split+=any(counts[i] and i not in goodset and {(i-1)%n,(i+1)%n}<=goodset for i in range(n))
            improved+=cap<len(tr)+1
            for s,e in [(0,0),(1,n+1),(2*seam,(2*seam+1)%(2*n)),(n-1,1)]:
                v,t=lex_optimum(n,tr,s,e,2*seam)
                assert t<=cap,(n,tr,seam,s,e,bad,cap,v,t)
                checked+=1
    print(f"PASS {checked} exact lexicographic crossing-cap controls; {improved} seam instances improve m+1; {split} select an internal exceptional bond.")

if __name__=="__main__":
    test_selection()
    test_caps()
    print("ALL EXCEPTIONAL SUPPORT CONTROLS PASSED")

