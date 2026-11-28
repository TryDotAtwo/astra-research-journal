"""Exact finite check of forward/backward martingale identity for a nonreversible I/K/S walk."""
from itertools import permutations
from fractions import Fraction as Q
from collections import Counter
from random import Random

def model(n):
    e=tuple(range(n)); E=tuple((1-i)%n for i in e);O=tuple(-i%n for i in e);X=(1,0)+e[2:]
    states=list(permutations(e))
    def tr(p,g):return tuple(p[i] for i in g)
    P={p:{p:Q(1,4),tr(p,E):Q(1,4),tr(p,O):Q(1,4),tr(p,X):Q(1,4)} for p in states}
    a=(0,2,1)+e[3:];b=tr(a,E);c=tr(b,X);d=tr(c,E)
    assert tr(d,X)==a and len({a,b,c,d})==4
    for p,q in zip((a,b,c,d),(b,c,d,a)):
        P[p][q]+=Q(1,8);P[q][p]-=Q(1,8)
    PT={p:{} for p in states}
    for p in states:
        assert sum(P[p].values())==1
        for q,v in P[p].items():PT[q][p]=v
    assert all(sum(x.values())==1 for x in PT.values())
    def f(p):
        a,b=p.index(0),p.index(1)
        return Q(min((a-b)%n,(b-a)%n),n)
    F={p:f(p) for p in states}
    U={p:sum(v*F[q] for q,v in P[p].items()) for p in F}
    V={p:sum(v*F[q] for q,v in PT[p].items()) for p in F}
    C=Counter()
    def walk(xs,weight,M,N,drift,depth):
        p=xs[-1];a=xs[0];df=F[p]-F[a]
        assert M-N==df+V[p]-V[a]-drift
        if depth==0:
            C['paths']+=1;C['prob']+=weight;C['M2']+=weight*M*M;C['N2']+=weight*N*N;return
        for q,v in P[p].items():
            if v:walk(xs+(q,),weight*v,M+F[q]-U[p],N+F[p]-V[q],drift+U[p]-V[p],depth-1)
    for p in states:walk((p,),Q(1,len(states)),Q(0),Q(0),Q(0),4)
    D=sum(F[p]*(F[p]-U[p]) for p in states)/len(states)
    assert C['prob']==1 and C['M2']<=8*D and C['N2']<=8*D
    touch={p for p in states if {p[0],p[1]} & {0,1}}
    drift2=sum((U[p]-V[p])**2 for p in states)/len(states)
    cap=sum((P[p][tr(p,X)]-P[tr(p,X)][p])**2 for p in touch)/len(states)/n**2
    assert all(U[p]-V[p]==(P[p][tr(p,X)]-P[tr(p,X)][p])*(F[tr(p,X)]-F[p]) for p in states)
    assert 0<drift2<=cap
    return n,C['paths'],D,drift2,cap
for n in (4,5,6):print(model(n))
