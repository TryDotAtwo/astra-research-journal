import itertools, collections, fractions
import numpy as np
import sympy as sp

def permutation(n, pairs):
    p=list(range(n))
    for a,b in pairs:p[a],p[b]=p[b],p[a]
    return tuple(p)
def matrix(n):
    perms=list(itertools.permutations(range(n))); N=len(perms); ix={p:i for i,p in enumerate(perms)}
    trans=[permutation(n,pairs) for pairs in [[(0,1)],list(zip(range(0,n-1,2),range(1,n,2))),list(zip(range(1,n-1,2),range(2,n,2))),list(zip(range(2,n-1,2),range(3,n,2)))]]
    return perms,ix,[np.array([ix[tuple(p[s] for s in tr)] for p in perms]) for tr in trans]

def cycles_of(a,b):
    unseen=set(range(len(a))); out=[]
    while unseen:
        x=min(unseen); v=x; orbit=[]
        while True:
            orbit.extend([v,a[v]])
            v=b[a[v]]
            if v==x:break
        assert len(set(orbit))==len(orbit)
        unseen.difference_update(orbit);out.append(orbit)
    return out

def compress(n, per, ix, maps, epsilon):
    S,I,K,R=maps; N=len(per); m=n-1
    if epsilon==1 and m%2:return np.empty((0,0),dtype=np.int64)
    k=-epsilon; orbits=cycles_of(R,K); left=np.full(N,-1,dtype=np.int64); sign=np.zeros(N,dtype=np.int64)
    for i,o in enumerate(orbits):
        assert len(o)==2*m
        for j,v in enumerate(o):left[v]=i;sign[v]=k**(j//2)
    assert np.all(sign[R]==sign) and np.all(sign[K]==k*sign)
    raw=np.zeros((len(orbits),len(orbits)),dtype=np.int64)
    for v in range(N): raw[left[S[v]],left[v]]+=sign[S[v]]*sign[v]
    assert np.all(raw%2==0); J=raw//2
    # Independently calculate star-sum compression.
    raw2=np.zeros_like(J)
    for i in range(1,n):
        tr=permutation(n,[(0,i)])
        for v,p in enumerate(per):
            w=ix[tuple(p[s] for s in tr)]; raw2[left[w],left[v]]+=sign[w]*sign[v]
    assert np.all(raw2==2*m*J)
    assert np.all(J.T==J)
    return J

def roots_of_content_matrix(J,n):
    if len(J)==0:return collections.Counter()
    x=sp.Symbol('x'); p=sp.Poly.from_list(sp.Matrix(J.tolist()).charpoly(x).all_coeffs(),x)
    factors=p.factor_list()[1]; out=collections.Counter()
    for f,k in factors:
        assert f.degree()==1 and f.LC()==1
        c=-int(f.TC()); assert abs(c)<=n-1; out[c]=k
    assert sum(out.values())==len(J)
    return out

def inertia_shift(A,threshold):
    # Exact characteristic polynomial and Sturm count, retaining multiplicities.
    x=sp.Symbol('x'); M=sp.Matrix(A.tolist()); p=sp.Poly.from_list(M.charpoly(x).all_coeffs(),x)
    below=equal=above=0
    for f,k in p.sqf_list()[1]:
        at=int(f.eval(threshold)==0)
        if at: f=f.exquo(sp.Poly(x-threshold,x))
        b=f.count_roots(-sp.oo,threshold)
        a=f.count_roots(threshold,sp.oo)
        below+=k*b;equal+=k*at;above+=k*a
    assert below+equal+above==A.shape[0]
    return below,equal,above

if __name__=='__main__':
    for n in [4,5]:
        per,ix,maps=matrix(n); N=len(per);m=n-1;S,I,K,R=maps
        js={e:roots_of_content_matrix(compress(n,per,ix,maps,e),n) for e in [-1,1]}
        print('n',n,'content multiplicities',js,flush=True)
        crossings=sorted({fractions.Fraction(abs(c),m) for e,cs in js.items() for c in cs if c*e>0})
        edges=[fractions.Fraction(0)]+crossings+[fractions.Fraction(2)]
        ratios=sorted(set([fractions.Fraction(1)]+crossings+[(a+b)/2 for a,b in zip(edges,edges[1:])]))
        mats=[]
        for mp in [S,I,K]:
            p=np.zeros((N,N),dtype=np.int64);p[mp,range(N)]=1;mats.append(p)
        Sm,Im,Km=mats
        for a_over_b in ratios:
            a,b=a_over_b.numerator,a_over_b.denominator
            A=a*(Sm+Im)+b*Km
            actualp=inertia_shift(A,b);actualm=inertia_shift(A,-b)
            cp,cm=js[1],js[-1]
            plus=N//4-sum(k for c,k in cp.items() if c*b>=a*m)
            minus=N//4-sum(k for c,k in cm.items() if c*b<=-a*m)
            xp=sum(cp.values())+sum(k for c,k in cp.items() if c*b==a*m)
            xm=sum(cm.values())+sum(k for c,k in cm.items() if c*b==-a*m)
            assert (actualp[2],actualp[1],actualm[0],actualm[1])==(plus,xp,minus,xm),(n,a,b,actualp,actualm)
            print('ratio',str(a_over_b),'counts >,+,-,<',plus,xp,xm,minus,flush=True)

from functools import lru_cache
from math import factorial,gcd

def partitions(n,k=None):
    if n==0:yield ();return
    if k is None:k=n
    for a in range(min(k,n),1-1,-1):
        for rem in partitions(n-a,a):yield (a,)+rem

@lru_cache(None)
def character(lam,alpha):
    # Frobenius coefficient of Delta(x) p_alpha(x), exact integer arithmetic.
    l=len(lam);target=tuple(lam[i]+l-1-i for i in range(l)); out=0
    for sigma in itertools.permutations(range(l)):
        power=tuple(l-1-sigma[i] for i in range(l))
        rem=tuple(target[i]-power[i] for i in range(l))
        if min(rem)<0:continue
        neg=sum(sigma[i]>sigma[j] for i in range(l) for j in range(i+1,l))%2
        @lru_cache(None)
        def coeff(k,v):
            if k==len(alpha):return int(not any(v))
            s=0
            for i in range(l):
                if v[i]>=alpha[k]:
                    w=list(v);w[i]-=alpha[k];s+=coeff(k+1,tuple(w))
            return s
        out+=(-1 if neg else 1)*coeff(0,rem)
    return out

def hook_dimension(lam):
    hookprod=1
    for i,a in enumerate(lam):
        for j in range(a):
            hookprod*=a-j+sum(b>j for b in lam[i+1:])
    return factorial(sum(lam))//hookprod

def charmult(mu,eps):
    m=sum(mu)
    if eps==1 and m%2:return 0
    total=0
    for j in range(m):
        g=gcd(m,j);rot=(m//g,)*g
        if m%2: refl=(2,)*((m-1)//2)+(1,)
        elif j%2: refl=(2,)*(m//2)
        else: refl=(2,)*((m-2)//2)+(1,1)
        total+=(-eps)**j*(character(mu,rot)+character(mu,refl))
    assert total%(2*m)==0
    return total//(2*m)

def content_multiplicities_by_branching(n,eps):
    out=collections.Counter()
    for lam in partitions(n):
        f=hook_dimension(lam)
        assert f==character(lam,(1,)*n)
        for i,a in enumerate(lam):
            if i+1==len(lam) or lam[i+1]<a:
                mu=tuple(b-(j==i) for j,b in enumerate(lam));mu=tuple(b for b in mu if b)
                c=a-1-i
                cnt=charmult(mu,eps)
                assert cnt>=0
                if cnt:out[c]+=f*cnt
    return out

if __name__=='__main__':
    for n in [4,5,6]:
        per,ix,maps=matrix(n);N=len(per);S,I,K,R=maps
        for e in [-1,1]:
            direct=roots_of_content_matrix(compress(n,per,ix,maps,e),n)
            branched=content_multiplicities_by_branching(n,e)
            assert direct==branched,(n,e,direct,branched)
            print('branching exact n',n,'eps',e,branched,flush=True)
        if n==6:
            # Additional floating-point sanity check for the n=6 sign exception.
            A=np.zeros((N,N),dtype=np.int64)
            for mp in [S,I,K]:A[mp,range(N)]+=1
            vals=np.linalg.eigvalsh(A)
            gt=np.count_nonzero(vals>1+1e-8);lt=np.count_nonzero(vals<-1-1e-8);eqp=np.count_nonzero(abs(vals-1)<1e-8);eqm=np.count_nonzero(abs(vals+1)<1e-8)
            assert (gt,lt,eqp,eqm)==(180,179,0,73)
            print('n=6 numerical sanity ordinary >,<,+,-',gt,lt,eqp,eqm)
