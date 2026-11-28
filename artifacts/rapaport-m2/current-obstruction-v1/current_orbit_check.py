from itertools import combinations,permutations
from fractions import Fraction as Q

def check(n):
    e=tuple(range(n));E=tuple((1-i)%n for i in e);O=tuple(-i%n for i in e);X=(1,0)+e[2:]
    def tr(p,g):return tuple(p[i] for i in g)
    states=list(permutations(e))
    a=(0,2,1)+e[3:];b=tr(a,E);c=tr(b,X);d=tr(c,E)
    edge={}
    for p,q in zip((a,b,c,d),(b,c,d,a)):
        edge[p,q]=Q(1,4);edge[q,p]=-Q(1,4)
    delta=lambda p,g:edge.get((p,tr(p,g)),Q(0))
    assert all(delta(p,E)+delta(p,O)+delta(p,X)==0 for p in states)
    left=set(states);orbits=0
    while left:
        u=next(iter(left));o={u};q=[u]
        for p in q:
            for g in (E,O):
                z=tr(p,g)
                if z not in o:o.add(z);q.append(z)
        assert sum(delta(p,X) for p in o)==0
        left-=o;orbits+=1
    eps=[]
    for i,j in combinations(e,2):
        T=[p for p in states if {p[0],p[1]}&{i,j}]
        assert Q(len(T),len(states))==Q(4*n-6,n*(n-1))
        eps.append(sum(abs(delta(p,X)) for p in T)/len(T) if T else Q(0))
    mean=sum(abs(delta(p,X)) for p in states)/len(states)
    assert sum(eps)/len(eps)==mean
    return n,len(states),orbits,len(eps),mean,min(eps),max(eps)
for n in (4,5,6):print(check(n))
