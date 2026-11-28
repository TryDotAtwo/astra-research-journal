"""Bounded-rate dense net quotient current for even Rapaport M2 size."""
from itertools import permutations
from collections import defaultdict,Counter

def fixture(n):
    assert n>=6 and n%2==0
    W=list(permutations(range(n))); unseen=set(W)
    E=tuple((1-i)%n for i in range(n));O=tuple((-i)%n for i in range(n));X=(1,0)+tuple(range(2,n))
    act=lambda p,g:tuple(p[i] for i in g)
    where={}; orbits=[]
    for start in W:
        if start not in unseen:continue
        p=start;ph=[]
        for j in range(2*n):
            ph.append(p);unseen.remove(p);where[p]=(len(orbits),j)
            p=act(p,E if j%2==0 else O)
        assert p==start
        orbits.append(ph)
    # Each quotient half-edge is one consecutive E pair of phases.
    across={}; paired={}
    for u,L in enumerate(orbits):
        dest=set()
        for i in range(n):
            v,j=where[act(L[2*i],X)];v2,j2=where[act(L[2*i+1],X)]
            assert v==v2!=u and j//2==j2//2
            across[u,i]=(v,j//2);paired[u,i]=(u,i^1);dest.add(v)
        assert len(dest)==n
    sign={}; cycles=Counter()
    for h in across:
        if h in sign:continue
        x=h;length=0
        while x not in sign:
            y=across[x]
            assert across[y]==x and y not in sign
            sign[x],sign[y]=1,-1; x=paired[y];length+=1
        assert x==h;cycles[length]+=1
    assert all(sign[h]==-sign[across[h]]==-sign[paired[h]] for h in sign)
    current={}; size=Counter()
    for u,L in enumerate(orbits):
        b=[sign[u,i//2] for i in range(2*n)]; assert sum(b)==0
        a=0; A=[]
        for z in b:a-=z;A.append(a)
        assert A[-1]==0 and max(abs(a) for a in A)<=2
        for i,p in enumerate(L):current[p]=(A[i],b[i])
    for p,(a,b) in current.items():
        u,i=where[p]; L=orbits[u];prev=L[(i-1)%(2*n)]; q=act(p,X)
        a_prev=current[prev][0]
        assert a-a_prev+b==0 and current[q][1]==-b
        assert current[act(p,E)][1]==b
        # Uniform baseline rates 1/4 = 4/16. Currents are measured in 1/8:
        # perturb each orientation by half its signed current = integer/16.
        rates=[4+a,4-a_prev,4+b,4]
        assert min(rates)>=2 and sum(rates)==16
        size['checked_states']+=1
        size['tag_pair_checks']+=n*(n-1)//2
    # Trace physical directed copies; the two assigned lanes across a block
    # share its middle edge in the same direction and never cancel.
    left={p for p,(_,b) in current.items() if b==1}; physical=Counter()
    layer_traffic=Counter()
    while left:
        p=start=min(left); steps=0
        while p in left:
            left.remove(p)
            q=act(p,X);u,j=where[q];L=orbits[u];t=j^2
            s=1 if t>j else -1
            assert current[L[t]][1]==1
            for k in (j,j+s):
                layer_traffic[L[k],L[k+s]]+=1
            p=L[t]; steps+=1
        assert p==start
        physical[3*steps]+=1
    for u,L in enumerate(orbits):
        for j,p in enumerate(L):
            q=L[(j+1)%(2*n)];a=current[p][0]
            forwards=layer_traffic[p,q];backwards=layer_traffic[q,p]
            assert forwards-backwards==a and min(forwards,backwards)==0
    return len(orbits),dict(size),sum(cycles.values()),min(cycles),max(cycles),dict(physical)
if __name__=='__main__':
    for n in (6,8):print('RESULT',n,fixture(n),flush=True)

def canon(p):
    n=len(p);k=p.index(0);s=1 if p[(k+1)%n]<p[(k-1)%n] else -1
    return tuple(p[(k+s*j)%n] for j in range(n)),k,s

def step(h):
    p,i=h;n=len(p);q=list(p);u=(i+1)%n;q[i],q[u]=q[u],q[i]
    q,k,s=canon(q)
    j=((i-k) if s==1 else (k-i-1))%n
    return q,j

def sample():
    from random import Random
    R=Random(733)
    for n in (6,8,10,12,16,24,32,64):
        C=Counter()
        for _ in range(200):
            x=(canon(R.sample(range(n),n))[0],R.randrange(n));y=x
            for j in range(1,1001):
                p,k=step(y); assert step((p,k))==y
                y=(p,k^1)
                if x==y:C[j]+=1;break
            else:C['above_1000']+=1
        print('SAMPLE_PERIODS',n,dict(C),flush=True)
if __name__=='__main__':sample()
