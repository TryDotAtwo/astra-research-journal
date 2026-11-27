"""A route to p with frame h must pay d_D(h) + unrestricted swap rank of p h^-1."""
from pathlib import Path
from collections import Counter
from time import perf_counter
import csv,hashlib
from two_swap_macro import shift,dist
from variable_swap_exact import analyze
from universal_windows import cycle_key

def rank(p):
    seen=0;c=0
    for j in range(len(p)):
        if seen>>j&1:continue
        c+=1
        while not (seen>>j&1):
            seen|=1<<j;j=p[j]
    return len(p)-c

def profile(w,n):
    b,cur=analyze(w,n)
    a=list(range(n))
    for i in b:
        j=(i+1)%n;a[i],a[j]=a[j],a[i]
    supp=sum(a[i]!=i for i in range(n))
    # If another frame is used, support of its swap factor is >= n-2-supp.
    cheap=max(0,(n-2-supp+1)//2)
    if cheap>=len(w):return (True,True,cheap)
    def unpack(j):return (-1,(j//2+1)%n) if j&1 else (1,j//2)
    s,k=unpack(cur)
    p=[a[(s*i+k)%n] for i in range(n)]
    best=2*n
    for r in range(2*n):
        if r==cur:continue
        t,l=unpack(r)
        best=min(best,dist(0,r,n)+rank([p[t*(i-l)%n] for i in range(n)]))
    return False,best>=len(w),best

if __name__=='__main__':
    from random import Random
    g=Random(2342)
    for n in (5,8,16,100):
        for _ in range(36):
            w=''.join(g.choices('IKS',k=24));b,phase=analyze(w,n)
            A=list(range(n))
            for i in b:
                j=(i+1)%n;A[i],A[j]=A[j],A[i]
            assert 0<=rank(A)<=w.count('S')
            m=phase//2
            expected=tuple(A[(m+1-i)%n] if phase&1 else A[(m+i)%n] for i in range(n))
            assert expected==cycle_key(w,n)
    p=Path('official-2481137/submission.csv')
    assert hashlib.sha256(p.read_bytes()).hexdigest()=='319478849a9cb013492756d9f3e8bf7288ac152a6733ce83789274206611bed8'
    start=perf_counter();counts=Counter()
    for row in csv.DictReader(p.open()):
        i=int(row['id'])
        if not 2201<=i<=2232:continue
        n=len(row['permutation'].split(','));w=row['solution'].replace('.','')
        cuts=[-1]+[j for j,g in enumerate(w) if g=='S']+[len(w)];counts['rows']+=1
        for j in range(1,len(cuts)-8):
            old=w[cuts[j-1]+1:cuts[j+8]]
            b,_=analyze(old,n)
            if len(old)<20 or len(set(b))>4:continue
            cheap,closed,m=profile(old,n)
            counts['patterns']+=1;counts['cheap']+=cheap;counts['closed']+=closed
            counts['max_window']=max(counts['max_window'],len(old));counts['minimum_slack']=min(counts.get('minimum_slack',10**9),m-len(old))
    print(dict(counts),'seconds',round(perf_counter()-start,3))
