"""Deterministic bounded-discrepancy quotient circuit pilot; not a mixing test."""
from paired_quotient_flow import canon,step
from random import Random
from collections import Counter
from itertools import permutations
from hashlib import blake2b

PATTERNS=((1,0,3,2),(2,3,0,1),(3,2,1,0))
def make_mate(p,mode):
    n=len(p)
    mates=[]
    for q in range(0,n-3,4):
        if mode=='adjacent': k=0
        elif mode=='crossing': k=1
        else: k=blake2b(bytes(p)+q.to_bytes(2,'little'),digest_size=1).digest()[0]%3
        mates.extend(q+x for x in PATTERNS[k])
    if n%4: mates.extend((n-1,n-2))
    assert all(mates[mates[i]]==i and mates[i]!=i for i in range(n))
    return mates
def analyze(n,mode,full):
    R=Random(20261128)
    cache={}
    def F(h):
        p,i=step(h)
        assert step((p,i))==h
        if p not in cache: cache[p]=make_mate(p,mode)
        return p,cache[p][i]
    if full:
        todo={(p,k) for p in permutations(range(n)) if p[0]==0 and p[1]<p[-1] for k in range(n)}
        C=Counter()
        while todo:
            h=min(todo); x=h;j=0
            while x in todo:
                todo.remove(x);x=F(x);j+=1
            assert x==h
            C[j]+=1
        return {'oriented_circuit_counts':dict(sorted(C.items())), 'incidences':sum(k*v for k,v in C.items()),'max':max(C)}
    M=8192
    vals=[]
    for _ in range(64):
        h=canon(R.sample(range(n),n))[0],R.randrange(n);x=h
        for j in range(1,M+1):
            x=F(x)
            if x==h:break
        vals.append(j if x==h else None)
    return {'limit':M,'starts':len(vals),'censored':vals.count(None),'max_resolved':max((x for x in vals if x),default=None)}
if __name__=='__main__':
    for n in (6,8,12,16):
        for mode in ('adjacent','crossing','adaptive'):
            print(n, mode, analyze(n,mode,n<=8),flush=True)
