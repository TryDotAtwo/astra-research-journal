"""Compare exact original distances to an E/O-free movement lower bound and the frame-parity bound."""
from collections import Counter, deque
from dynamic_guard import static, profile
from time import perf_counter
import json

def census(n):
    r=tuple(range(n)); q=deque([r]); d={r:0}
    E=tuple((1-i)%n for i in r); O=tuple(-i%n for i in r)
    while q:
        p=q.popleft()
        for y in (tuple(p[i] for i in E),tuple(p[i] for i in O),(p[1],p[0])+p[2:]):
            if y not in d: d[y]=d[p]+1; q.append(y)
    from math import factorial
    assert len(d)==factorial(n), (n,len(d))
    hist=Counter()
    for p,dist in d.items():
        free=(min(min(profile(p,s)) for s in (1,-1))+1)//2
        bound=static(p)
        assert 0<=free<=bound<=dist,(n,p,free,bound,dist)
        hist[dist,free,bound]+=1
    return dict(n=n,states=len(d),diameter=max(d.values()),
        strict=sum(c for (d,f,b),c in hist.items() if b>f),
        tight_free=sum(c for (d,f,b),c in hist.items() if f==d),
        tight_frame=sum(c for (d,f,b),c in hist.items() if b==d),
        max_gain=max(b-f for d,f,b in hist),
        depth_budgets_excluded_free=sum(c*f for (d,f,b),c in hist.items()),
        depth_budgets_excluded_frame=sum(c*b for (d,f,b),c in hist.items()))
if __name__=='__main__':
    for n in range(4,9):
        start=perf_counter()
        row=census(n); row['seconds']=round(perf_counter()-start,3)
        print(json.dumps(row),flush=True)
