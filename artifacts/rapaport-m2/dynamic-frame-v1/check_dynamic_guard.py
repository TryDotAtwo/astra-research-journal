from dynamic_guard import Guard,static,ring,profile,parity,signs
from time import perf_counter
from random import Random

def step(p,g):
    n=len(p)
    if g=='X':p[0],p[1]=p[1],p[0];return p
    return [p[((g=='E')-i)%n] for i in range(n)]
def literal(p):
    n=len(p);sg=signs(n);par=parity(p)
    out=[]
    for s in (1,-1):
        for k in range(n):
            j=ring(s,k,n); S=sum(min((x-s*v-k)%n,(s*v+k-x)%n) for v,x in enumerate(p))
            b=(S+1)//2
            out.append(min(j,2*n-j)+b+((b^par^sg[j])&1))
    return min(out)

rng=Random(191122); c=0
for n in (4,5,6,7,8,9,16,31,32,57,60,101):
    for sh in (False,True):
        start=list(range(n))
        if sh:rng.shuffle(start)
        P=start[:];D=Guard(P); moves=[rng.choice('EOX') for _ in range(240)]
        for index,g in enumerate(moves+moves[::-1]):
            P=step(P,g);D.move(g)
            s,k=D.c
            assert all(P[i]==D.a[(s*i+k)%n] for i in range(n))
            assert D.value()==static(P),(n,sh,index)
            if index%16==0:assert D.value()==literal(P),(n,sh,index)
            c+=1
        assert P==start and D.value()==literal(start)
print(c,'complete dynamic/static comparisons PASS; stratified literal and undo checks PASS',flush=True)
for n in (32,128,512,2048,8192):
    P=list(range(n));rng.shuffle(P); moves=[rng.choice('EOX') for _ in range(500)]
    D=Guard(P);t=perf_counter();a=[]
    for g in moves:D.move(g);a.append(D.value())
    fast=perf_counter()-t
    t=perf_counter();b=[]
    for g in moves:P=step(P,g);b.append(static(P))
    simple=perf_counter()-t
    assert a==b
    print(n,'dynamic seconds',round(fast,4),'static seconds',round(simple,4),'ratio',round(simple/fast,2),flush=True)
