from collections import deque
from random import Random
from two_swap_macro import shift,bridge
from variable_swap_exact import optimize
from universal_windows import literal

def oracle(w,n,B):
    def layer(p, old, new):
        # Use a single direct phase edge, confirmed by literal generator replay outside this search.
        return p,new%(2*n)
    def reduce_word_to_factor():
        p=list(range(n));phase=0
        for g in w:
            if g=='S':
                i=phase//2;j=(i+1)%n;p[i],p[j]=p[j],p[i]
            else:phase=shift(phase,g,n)
        return tuple(p),phase
    goal=reduce_word_to_factor()
    root=(tuple(range(n)),0);D={root:0};q=deque([root])
    while q:
        p,f=q.popleft()
        if (p,f)==goal:return D[p,f]
        nxt=[layer(p,f,f+1),layer(p,f,f-1)]
        if f//2 in B:
            i=f//2;j=(i+1)%n;a=list(p);a[i],a[j]=a[j],a[i]
            nxt.append((tuple(a),f))
        for node in nxt:
            if node not in D:D[node]=D[p,f]+1;q.append(node)
    raise ValueError('original allowed route missing')

rng=Random(898)
verified=0;strict=0
for n in range(5,10):
    for j in range(24):
        B=sorted(rng.sample(range(n),rng.randrange(1,4)))
        q=0;W=[]
        for _ in range(8):
            i=rng.choice(B)*2+rng.randrange(2)
            W+= [bridge(q,i,n),'S'];q=i
        W.append(bridge(q,rng.randrange(2*n),n))
        w=''.join(W);s,_=optimize(w,n,B)
        assert len(s)==oracle(w,n,B) and literal(s,n)==literal(w,n)
        strict+=len(s)<len(w);verified+=1
print('unit-edge BFS controls',verified,'with strict improvements',strict)
