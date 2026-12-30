import itertools,collections,math
from functools import lru_cache
from verify import partitions,hook_dimension

@lru_cache(None)
def char(lam, alpha):
    if sum(lam)!=sum(alpha):raise ValueError()
    if not alpha:return int(not lam)
    k=alpha[0];out=0
    for mu in partitions(sum(lam)-k):
        if len(mu)>len(lam) or any(b>lam[i] for i,b in enumerate(mu)):continue
        cells={(i,j) for i,b in enumerate(lam) for j in range(mu[i] if i<len(mu) else 0,b)}
        if len(cells)!=k:continue
        q=[next(iter(cells))];visited=set(q)
        for i,j in q:
            for t in [(i+1,j),(i-1,j),(i,j+1),(i,j-1)]:
                if t in cells and t not in visited:q.append(t);visited.add(t)
        if len(visited)!=k:continue
        if any({(i,j),(i+1,j),(i,j+1),(i+1,j+1)}<=cells for i,j in cells):continue
        ht=len({i for i,j in cells})-1
        out+=(-1)**ht*char(mu,alpha[1:])
    return out

@lru_cache(None)
def a(mu,eps):
    m=sum(mu)
    if eps==1 and m%2:return 0
    total=0
    for j in range(m):
        g=math.gcd(j,m)
        rot=(m//g,)*g
        refl= (2,)*((m-1)//2)+(1,) if m%2 else (2,)*(m//2) if j%2 else (2,)*((m-2)//2)+(1,1)
        total+=(-eps)**j*(char(mu,rot)+char(mu,refl))
    assert total%(2*m)==0 and total>=0
    return total//(2*m)

def M(n,eps):
    out=collections.Counter()
    for lam in partitions(n):
        f=hook_dimension(lam)
        for i,w in enumerate(lam):
            if i+1==len(lam) or lam[i+1]<w:
                mu=tuple(x-(i==j) for j,x in enumerate(lam));mu=tuple(x for x in mu if x)
                d=a(mu,eps)
                if d:out[w-1-i]+=f*d
    return out

for n in range(4,17):
    m=n-1;cm,cp=M(n,-1),M(n,1)
    assert sum(cm.values())==math.factorial(n)//(2*m)
    if n%2:assert (max(cp),cp[max(cp)])==(m-1,m)
    else:assert not cp
    if m%4==1:pred=(-m,1)
    elif m%4==2:pred=(-(m-1),m)
    elif m%4==3:pred=(-(m-2),math.comb(m,2)*((m-1)//2))
    else:pred=(-(m-2), ((m+1)*(m-2)//2)*(m//4)+math.comb(m,2)*(m//4-1))
    assert (min(cm),cm[min(cm)])==pred,(n,cm,pred)
    print(n,'first +',None if not cp else (max(cp),cp[max(cp)]),'first -',pred,flush=True)
