"""Finite circular-separation coverage on adaptive quotient circuits."""
from itertools import permutations
from collections import Counter
from adaptive_quotient_pairing import make_mate, step
def scan(n,mode):
    states={p for p in permutations(range(n)) if p[0]==0 and p[1]<p[-1]}
    mates={p:make_mate(p,mode) for p in states}
    todo={(p,i) for p in states for i in range(n)}
    summary=Counter()
    largest=[]
    m=0
    dwell=Counter()
    while todo:
        start=min(todo)
        p,i=start
        hist=Counter();count=0
        while (p,i) in todo:
            todo.remove((p,i));count+=1
            d=(p.index(1)-p.index(2))%n
            d=min(d,n-d);hist[d]+=1;dwell[d]+=1
            p,i=step((p,i))
            i=mates[p][i]
        assert (p,i)==start
        summary[len(hist)]+=count
        if count>m:m=count;largest=[]
        if count==m:largest.append(dict(sorted(hist.items())))
    assert set(dwell)==set(range(1,n//2+1))
    return m,len(largest),largest[0],dict(sorted(summary.items())),dict(sorted(dwell.items()))
for n in (6,8):
    for mode in ('adjacent','adaptive'):
        print(n,mode,scan(n,mode),flush=True)
