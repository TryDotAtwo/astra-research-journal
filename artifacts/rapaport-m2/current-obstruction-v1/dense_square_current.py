"""Finite construction controls for the dense E/X square-current counterexample."""
from itertools import permutations, combinations
from fractions import Fraction as F

def check(n):
    identity=tuple(range(n))
    e=tuple((1-i)%n for i in identity)
    o=tuple((-i)%n for i in identity)
    x=(1,0)+identity[2:]
    tr=lambda p,g:tuple(p[i] for i in g)
    states=list(permutations(identity))
    nxt={}
    for p in states:
        if p in nxt: continue
        a=min(p,tr(p,e),tr(p,x),tr(tr(p,e),x))
        b,c,d=tr(a,e),tr(tr(a,e),x),tr(a,x)
        assert tr(c,e)==d and tr(d,x)==a and len({a,b,c,d})==4
        nxt.update(zip((a,b,c,d),(b,c,d,a)))
    assert len(set(nxt.values()))==len(states)
    P={p:{p:2,tr(p,e):2,tr(p,o):2,tr(p,x):2} for p in states}
    for p,q in nxt.items():
        P[p][q]+=1
        P[q][p]-=1
    assert all(len(P[p])==4 and min(P[p].values())>=1 and sum(P[p].values())==8 for p in states)
    assert all(sum(P[q].get(p,0) for q in P[p])==8 for p in states)
    assert all(abs(P[p][tr(p,x)]-P[tr(p,x)][p])==2 for p in states)
    max_d=F(0)
    for a,b in combinations(identity,2):
        def f(p):
            d=abs(p.index(a)-p.index(b));return F(min(d,n-d),n)
        vals={p:f(p) for p in states}
        D=sum(P[p][q]*(vals[p]-vals[q])**2 for p in states for q in P[p])/(16*len(states))
        assert D<=F(1,2*n**3)
        max_d=max(max_d,D)
    return n,len(states),len(states)//4,n*(n-1)//2,max_d

for n in range(4,8):
    print(*check(n))
