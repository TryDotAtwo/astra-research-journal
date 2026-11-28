"""Full-state killed-chain DP for one tagged first-passage observable."""
import numpy as np
from itertools import permutations
from adaptive_quotient_pairing import make_mate,step
def fixture(n,mode,orientation,return_kernel=False):
    W=list(permutations(range(n))); sid={p:i for i,p in enumerate(W)}
    E=tuple((1-i)%n for i in range(n));O=tuple((-i)%n for i in range(n));X=(1,0)+tuple(range(2,n))
    act=lambda p,g:tuple(p[i] for i in g)
    canon=[p for p in W if p[0]==0 and p[1]<p[-1]]
    sign={};mate={p:make_mate(p,mode) for p in canon}
    for p in canon:
        for i in range(n):
            h=(p,i);x=h
            if x in sign:continue
            while x not in sign:
                y=step(x);q,k=y
                assert y not in sign and step(y)==x
                sign[x]=orientation;sign[y]=-orientation;x=q,mate[q][k]
            assert x==h
    N=len(W)
    dst=np.empty((4,N),dtype=np.int64)
    num=np.empty((4,N),dtype=np.int64)
    fill=np.zeros(N,dtype=bool)
    for c in canon:
        b=[sign[c,i//2] for i in range(2*n)];a=-np.cumsum(b)
        assert a[-1]==0 and abs(a).max()<=4
        p=c
        for j in range(2*n):
            i=sid[p];assert not fill[i];fill[i]=True
            g1,g2=(E,O) if j%2==0 else (O,E)
            dst[:,i]=sid[act(p,g1)],sid[act(p,g2)],sid[act(p,X)],i
            num[:,i]=8+a[j],8-a[j-1],8+b[j],8
            p=act(p,g1)
        assert p==c
    acc=np.zeros(N,dtype=np.int64);np.add.at(acc,dst.ravel(),num.ravel())
    assert fill.all() and num.min()>=4 and np.all(num.sum(axis=0)==32) and np.all(acc==32)
    d=np.array([min(z,n-z) for p in W for z in [(p.index(1)-p.index(2))%n]])
    if return_kernel:
        return dst,num,d
    NTS=(16,64,256)
    total={t:0. for t in NTS};gap=(n+3)//4
    for d0 in range(1,n//2+1):
        origin=d==d0;keep=(abs(d-d0)<gap)
        u=keep.astype(float)
        for t in range(1,NTS[-1]+1):
            u=keep*(num*u[dst]).sum(axis=0)/32
            if t in total:total[t]+=(origin.sum()-u[origin].sum())/N
    return {t:round(x,9) for t,x in total.items()}
if __name__=='__main__':
    for n in (6,8):
        for mode,s in [('adjacent',0),('adjacent',1),('adaptive',1),('adaptive',-1)]:
            print(n,mode,s,fixture(n,mode,s),flush=True)
