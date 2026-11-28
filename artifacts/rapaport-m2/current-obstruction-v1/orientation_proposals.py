"""Full-state controls for a monotone batch orientation proposal, n=6 and n=8."""
from itertools import permutations
import numpy as np
from scipy.sparse import csr_matrix, eye
from adaptive_quotient_pairing import make_mate, step
from physical_tagged_first_passage import fixture
from tagged_resolvent_gain import solve, cg, bicgstab

def split(n, mode, Pdst, N):
    states=list(permutations(range(n))); sid={p:i for i,p in enumerate(states)}
    canon=[p for p in states if p[0]==0 and p[1]<p[-1]]
    mate={p:make_mate(p,mode) for p in canon}
    signs={}
    count=0
    for p in canon:
        for i in range(n):
            h=(p,i); x=h
            if x in signs: continue
            while x not in signs:
                q,k=y=step(x)
                assert y not in signs
                signs[x]=(count,1); signs[y]=(count,-1)
                x=q,mate[q][k]
            assert x==h
            count+=1
    E=tuple((1-i)%n for i in range(n));O=tuple((-i)%n for i in range(n))
    si=[]; ei=[]; ci=[]; wi=[]
    def add(i,e,c,w):
        if w:si.append(i);ei.append(e);ci.append(c);wi.append(w)
    for c in canon:
        p=c;a={}
        for j in range(2*n):
            i=sid[p]
            for x,z in a.items():add(i,1,x,-z)
            x,z=signs[c,j//2]
            a[x]=a.get(x,0)-z
            for y,v in a.items():add(i,0,y,v)
            add(i,2,x,z)
            g=O if j%2 else E
            q=tuple(p[k] for k in g)
            assert sid[q]==Pdst[0,i]
            p=q
        assert p==c and all(v==0 for v in a.values())
    return count,tuple(np.array(q) for q in (si,ei,ci,wi))

def run(n,mode):
    dst,num,d=fixture(n,mode,1,return_kernel=True);N=len(d)
    nc,(si,ei,ci,wi)=split(n,mode,dst,N)
    def mat(t):
        return csr_matrix((t.ravel()/32,(np.tile(np.arange(N),4),dst.ravel())),shape=(N,N))
    f=d.astype(float);f-=f.mean()
    S=mat(np.full((4,N),8))
    A=(1+1/n**2)*eye(N,format='csr')-S
    phi=solve(A,f,cg); base=f@phi
    U=csr_matrix((wi*phi[dst[ei,si]]/32,(si,ci)),shape=(N,nc))
    def validate(s):
        r=np.full((4,N),8);np.add.at(r,(ei,si),wi*s[ci])
        if (s==1).all():assert np.array_equal(r,num)
        col=np.zeros(N,dtype=int);np.add.at(col,dst.ravel(),r.ravel())
        assert (col==32).all() and (r.sum(axis=0)==32).all() and r.min()>=4
        P=mat(r);K=P-S
        assert np.max(np.abs(U@s-K@phi))<1e-10
        G=solve(A-K,f,bicgstab)
        return (f@(phi-G))/base
    for seed in (None, 25, 26):
        s=np.ones(nc,dtype=int) if seed is None else np.random.default_rng(seed).choice([-1,1],nc)
        before=validate(s)
        B=[]
        for _ in range(9):
            u=U@s; psi=solve(A,u,cg);B.append((u@psi)/base)
            dots=U.T@psi; p=np.where(abs(dots)>1e-12,np.sign(dots),s).astype(int)
            if (p==s).all() or len(B)==9:break
            s=p
        assert all(x<=y+1.e-10 for x,y in zip(B,B[1:]))
        after=validate(s)
        print(n,mode,nc,seed,len(B),round(B[0],8),round(B[-1],8),round(before,8),round(after,8),flush=True)
if __name__=='__main__':
    for n in (6,8):
        for mode in ('adjacent','crossing','adaptive'):
            run(n,mode)
