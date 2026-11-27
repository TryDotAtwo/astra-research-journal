"""Compare fixed-width window selection on synthetic routes, and replay each packed result."""
from collections import deque
from random import Random
def study(n,N=120,L=48,w=10):
    e=tuple(range(n)); g=[tuple((1-i)%n for i in e),tuple(-i%n for i in e),(1,0)+e[2:]]
    def step(p,x):return tuple(p[i] for i in g[x])
    def apply(z):
        p=e
        for a in z:p=step(p,a)
        return p
    parent={e:(None,None)};q=deque([e])
    while q:
        p=q.popleft()
        for x in range(3):
            t=step(p,x)
            if t not in parent:parent[t]=(p,x);q.append(t)
    def reconstruct(p):
        r=[]
        while p!=e:p,x=parent[p];r.append(x)
        return r[::-1]
    rng=Random(2304+n); totals=[0,0,0];wins=[0,0]
    for _ in range(N):
        z=[]
        for i in range(L):z.append(rng.choice([j for j in range(3) if not z or j!=z[-1]]))
        cand={j:reconstruct(apply(z[j:j+w])) for j in range(L-w+1)}
        gains={j:w-len(v) for j,v in cand.items() if len(v)<w}
        def greedy(order):
            out=[]
            for j in order:
                if all(abs(j-t)>=w for t in out):out.append(j)
            return sorted(out)
        D=[(0,[])]*(L+w+1)
        for j in range(L-w,-1,-1):
            v=D[j+1]
            if j in gains and gains[j]+D[j+w][0]>v[0]:v=(gains[j]+D[j+w][0],[j]+D[j+w][1])
            D[j]=v
        selections=[greedy(sorted(gains)),greedy(sorted(gains,key=lambda x:(-gains[x],x))),D[0][1]]
        scores=[]
        for a in selections:
            left=0;out=[]
            for j in a:
                assert j>=left
                out+=z[left:j]+cand[j];left=j+w
            out+=z[left:]
            assert apply(out)==apply(z)
            scores.append(L-len(out))
        assert scores[2]==D[0][0]>=max(scores[:2])
        for i,s in enumerate(scores):totals[i]+=s
        for i in range(2):wins[i]+=scores[2]>scores[i]
    return n,totals,wins

if __name__=='__main__':
    for n in (6,7,8):print(study(n))
