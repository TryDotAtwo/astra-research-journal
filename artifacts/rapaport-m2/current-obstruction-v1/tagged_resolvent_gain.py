"""Full-state tagged resolvent comparison; finite controls, not a mixing estimate."""
import numpy as np
from scipy.sparse import csr_matrix,eye
from scipy.sparse.linalg import cg,bicgstab
from physical_tagged_first_passage import fixture
def solve(M,b,method):
    x,status=method(M,b,rtol=1e-11,maxiter=3000)
    assert status==0 and np.linalg.norm(M@x-b)<=2e-10*np.linalg.norm(b)
    return x
def run(n):
    for key,r in [('adjacent',1),('adaptive',1),('adaptive',-1)]:
        dst,num,d=fixture(n,key,r,return_kernel=True)
        N=len(d);f=d.astype(float);f-=f.mean()
        P=csr_matrix((num.ravel()/32,(np.tile(np.arange(N),4),dst.ravel())),shape=(N,N))
        S=(P+P.T)*.5; K=(P-P.T)*.5
        I=eye(N,format='csr')
        for c in (1,4):
            A=(1+c/n**2)*I-S
            phi=solve(A,f,cg)
            G=solve(A-K,f,bicgstab)
            k=K@phi;upper=k@solve(A,k,cg)
            baseline=f@phi;gain=f@(phi-G)
            assert -1e-8<=gain<=upper+1e-8
            print(n,key,r,c,'gain',round(gain/baseline,9),'cap',round(upper/baseline,9),flush=True)
if __name__=='__main__':
    for n in (6,8):run(n)
