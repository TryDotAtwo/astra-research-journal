"""Exact swap completion when the layer walk must be a shortest phase path."""
from collections import Counter
from itertools import groupby
from pathlib import Path
from random import Random
import csv, hashlib
from phase_interval_screen import get_a, lower_swap, passing_arc
from two_swap_macro import dist, bridge
from universal_windows import cycle_key,literal
from variable_swap_exact import analyze

def shortest(a,j):
    n=len(a);N=2*n;d=dist(0,j,n);out=[]
    for sign in (1,-1):
        if (sign*d)%N!=j:continue
        ps=[sign*k%N for k in range(d+1)]
        groups=[(b,next(it)) for b,it in groupby(ps,key=lambda f:f//2)]
        assert len(set(b for b,_ in groups))==len(groups)
        cur=list(range(n));chosen=[]
        for b,f in groups:
            v=b if sign==1 else (b+1)%n
            u=(b+1)%n if sign==1 else b
            if cur[v]==a[v]:continue
            if cur[u]!=a[v]:break
            cur[u],cur[v]=cur[v],cur[u];chosen.append(f)
        else:
            if cur==a:out.append(''.join(bridge(x,y,n)+'S' for x,y in zip((0,)+tuple(chosen),chosen))+bridge(chosen[-1] if chosen else 0,j,n))
    return min(out,key=len,default=None)

def controls():
    count=0
    for n in range(4,11):
        for j in range(2*n):
            N=2*n;d=dist(0,j,n);expected={}
            for sign in (1,-1):
                if sign*d%N!=j:continue
                G=[tuple(it) for _,it in groupby((sign*k%N for k in range(d+1)),key=lambda z:z//2)]
                for mask in range(1<<len(G)):
                    p=list(range(n))
                    for k,g in enumerate(G):
                        if mask>>k&1:
                            b=g[0]//2;b2=(b+1)%n;p[b],p[b2]=p[b2],p[b]
                    key=tuple(p);expected[key]=min(expected.get(key,10**9),d+mask.bit_count())
            for p,ell in expected.items():
                w=shortest(list(p),j)
                assert w is not None and len(w)==ell
                _,jj=analyze(w,n);assert jj==j and get_a(cycle_key(w,n),j)==list(p)
                count+=1
            R=Random(n*713+j)
            for _ in range(100):
                p=list(range(n));R.shuffle(p)
                actual=shortest(p,j)
                expect=expected.get(tuple(p))
                assert (len(actual) if actual is not None else None)==expect
                count+=1
    return count

def run():
    q=Path('official-2481137/submission.csv')
    assert hashlib.sha256(q.read_bytes()).hexdigest()=='319478849a9cb013492756d9f3e8bf7288ac152a6733ce83789274206611bed8'
    R=Random(2349); C=Counter();wins=[]
    for row in csv.DictReader(q.open()):
        i=int(row['id'])
        if not 2233<=i<=2264:continue
        w=row['solution'].replace('.','');n=len(row['permutation'].split(','))
        for W in (64,128,256):
            for at in R.sample(range(len(w)-W+1),2):
                old=w[at:at+W];_,j=analyze(old,n);a=get_a(cycle_key(old,n),j)
                C[(W,'tested')]+=1
                s=lower_swap(a); d=dist(0,j,n)
                if passing_arc(a,j,W-1,s) is None:
                    C[(W,'interval_reject')]+=1;continue
                forced=W-1-s<d+2
                C[(W,'forced_shortest')]+=forced
                alt=shortest(a,j)
                if alt is None or len(alt)>=W:
                    if forced:C[(W,'all_reject')]+=1
                    continue
                assert literal(old,n)==literal(alt,n)
                p=tuple(map(int,row['permutation'].split(',')))
                full=w[:at]+alt+w[at+W:]
                assert tuple(p[x] for x in literal(full,n))==tuple(range(n))
                C[(W,'strict_witness')]+=1; wins.append((i,at,W,alt))
    print('RESULT controls',controls(),dict(sorted(C.items())), 'wins',wins,flush=True)
if __name__=='__main__':run()
