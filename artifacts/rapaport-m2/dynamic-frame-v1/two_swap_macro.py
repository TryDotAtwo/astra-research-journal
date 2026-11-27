"""Exact two-swap macro optimization with fixed local dihedral frame."""
from itertools import product
from pathlib import Path
import csv,hashlib
from universal_windows import literal

def shift(a,g,n): return (a+(1 if g==('I' if a%2==0 else 'K') else -1))%(2*n)
def dist(a,b,n):return min((a-b)%(2*n),(b-a)%(2*n))
def bridge(a,b,n):
    step=1 if (b-a)%(2*n)<=(a-b)%(2*n) else -1
    out=[]
    while a!=b:
        out.append('I' if ((a%2==0)==(step==1)) else 'K');a=(a+step)%(2*n)
    return ''.join(out)
def macro(w,n):
    z=0;swaps=[]
    for g in w:
        if g=='S':swaps.append(z//2)
        else:z=shift(z,g,n)
    a,b=swaps
    if a==b:return bridge(0,z,n)
    orders=[(a,b)]
    if (a-b)%n not in (1,n-1):orders.append((b,a))
    _,f,g=min((dist(0,f,n)+1+dist(f,g,n)+1+dist(g,z,n),f,g)
              for a,b in orders for f,g in product((2*a,2*a+1),(2*b,2*b+1)))
    return bridge(0,f,n)+'S'+bridge(f,g,n)+'S'+bridge(g,z,n)

if __name__=='__main__':
    from random import Random
    import sys
    rng=Random(2325)
    for n in (5,12,16,25,100):
        for _ in range(400):
            t=[''.join(rng.choices('IK',k=rng.randrange(0,32))) for _ in range(3)]
            w='S'.join(t);v=macro(w,n)
            assert len(v)<=len(w) and literal(w,n)==literal(v,n)
    if len(sys.argv)==1:
        print('PASS 2,000 synthetic literal replay controls')
        sys.exit(0)
    if len(sys.argv)!=4:
        raise SystemExit('usage: two_swap_macro.py [pinned-incumbent.csv first_id last_id]')
    p=Path(sys.argv[1])
    assert hashlib.sha256(p.read_bytes()).hexdigest()=='319478849a9cb013492756d9f3e8bf7288ac152a6733ce83789274206611bed8'
    total=checked=wider=rowswins=0;G=0;results=[]
    first,last=map(int,sys.argv[2:4])
    for row in csv.DictReader(p.open()):
        i=int(row['id']);w=row['solution'].replace('.','')
        if not first<=i<=last: continue
        s=[int(x) for x in row['permutation'].split(',')];n=len(s);total+=1
        idx=[-1]+[j for j,g in enumerate(w) if g=='S']+[len(w)]
        best=(0,0,0,'')
        for j in range(1,len(idx)-2):
            lo=idx[j-1]+1;hi=idx[j+2];old=w[lo:hi];v=macro(old,n)
            assert len(v)<=len(old)
            checked+=1;wider+=len(old)>22
            if len(old)>len(v):
                assert literal(old,n)==literal(v,n)
                key=(len(old)-len(v),lo,hi,v)
                if key>best:best=key
        d,lo,hi,v=best
        if d:
            u=w[:lo]+v+w[hi:]
            assert tuple(s[k] for k in literal(u,n))==tuple(range(n))
            G+=d;rowswins+=1;results.append((i,d,lo,hi,v))
    print('RESULT',total,checked,wider,rowswins,G,results,flush=True)
