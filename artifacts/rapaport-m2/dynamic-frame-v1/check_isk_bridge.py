"""Relabel a literal I/K/S path to the E/O/X cycle-coordinate action."""
from random import Random
def maps(n):
    i=list(range(n));k=list(range(n));s=list(range(n))
    for j in range(0,n-1,2):i[j],i[j+1]=i[j+1],i[j]
    for j in range(1,n-1,2):k[j],k[j+1]=k[j+1],k[j]
    s[0],s[1]=s[1],s[0]
    r=[0]
    for j in range(n-1):r.append(i[k[r[-1]]])
    assert len(set(r))==n and i[k[r[-1]]]==0
    return r,dict(I=i,K=k,S=s)
r5,_=maps(5)
assert r5==[0,1,3,4,2] and [r5.index(i) for i in r5]==list(range(5))
assert r5!=list(range(5))
rng=Random(1443); switches=0
for n in range(2,258):
    r,original=maps(n)
    e=[(1-j)%n for j in range(n)];o=[-j%n for j in range(n)]
    x=[1,0]+list(range(2,n))
    for g,m in zip('IKS',(e,o,x)):
        assert all(original[g][r[j]]==r[m[j]] for j in range(n))
        switches+=n
    w=list(range(n));rng.shuffle(w)
    inv={v:j for j,v in enumerate(r)}
    normal=lambda p: [inv[p[t]] for t in r]
    a=w[:]; b=normal(a)
    for g in rng.choices('IKS',k=96):
        a=[a[original[g][j]] for j in range(n)]
        b=[b[j] for j in dict(I=e,K=o,S=x)[g]]
        assert normal(a)==b
print('n=2..257; edge coordinates',switches,'word prefixes',256*96)
