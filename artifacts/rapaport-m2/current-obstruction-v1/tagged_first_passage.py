"""Exact first-passage counts on all oriented quotient incidences."""
from itertools import permutations
from bisect import bisect_right
from collections import defaultdict, Counter
from adaptive_quotient_pairing import make_mate,step
def run(n,mode):
    states={p for p in permutations(range(n)) if p[0]==0 and p[1]<p[-1]}
    mate={p:make_mate(p,mode) for p in states}
    todo={(p,i) for p in states for i in range(n)}
    gap=(n+3)//4;hist=Counter()
    while todo:
        start=min(todo);p,i=start;ds=[]
        while (p,i) in todo:
            todo.remove((p,i));d=(p.index(1)-p.index(2))%n
            ds.append(min(d,n-d));p,i=step((p,i));i=mate[p][i]
        assert (p,i)==start
        m=len(ds); occ=defaultdict(list)
        for j,d in enumerate(ds+ds):occ[d].append(j)
        for j,d in enumerate(ds):
            t=min((v[bisect_right(v,j)]-j for e,v in occ.items() if abs(e-d)>=gap),default=-1)
            hist[t]+=1
    return sum(hist.values()),hist[-1],{b:sum(v for k,v in hist.items() if 0<k<=b) for b in (16,64,256,1024)}
if __name__=='__main__':
    for n in (6,8):
        for mode in ('adjacent','adaptive'):
            print(n,mode,run(n,mode),flush=True)
