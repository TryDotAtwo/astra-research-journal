"""Exact rescheduling within a fixed adjacent-transposition commutation class."""
from collections import defaultdict
from random import Random
from two_swap_macro import shift,dist,bridge
from universal_windows import literal

def exact(w,n):
    cur=0;b=[]
    for g in w:
        if g=='S':b.append(cur//2)
        else:cur=shift(cur,g,n)
    r=len(b);end=(1<<r)-1
    pre=[sum(1<<i for i in range(j) if (b[i]-b[j])%n in (0,1,n-1)) for j in range(r)]
    D={0:{0:(0,())}};I={0:1}
    for k in range(r):
        E=defaultdict(dict);J=defaultdict(int)
        for mask,ch in D.items():
            for j in range(r):
                bit=1<<j
                if mask&bit or pre[j]&~mask:continue
                m=mask|bit;J[m]+=I[mask]
                for q in (2*b[j],2*b[j]+1):
                    cand=min((d+dist(p,q,n)+1,way+(q,)) for p,(d,way) in ch.items())
                    if q not in E[m] or cand<E[m][q]:E[m][q]=cand
        D,I=E,J
    cost,way=min((d+dist(p,cur,n),way) for p,(d,way) in D[end].items())
    result=''.join(bridge(p,q,n)+'S' for p,q in zip((0,)+way,way))
    result+=bridge(way[-1] if way else 0,cur,n)
    assert len(result)==cost<=len(w)
    return result,I[end]

if __name__=='__main__':
    import csv,hashlib
    from pathlib import Path
    from time import perf_counter
    rng=Random(2332)
    for n in (6,12,25,100):
        for _ in range(100):
            t=[''.join(rng.choices('IK',k=rng.randrange(1,20))) for _ in range(9)]
            w='S'.join(t);u,_=exact(w,n)
            assert literal(w,n)==literal(u,n)
    p=Path('official-2481137/submission.csv')
    assert hashlib.sha256(p.read_bytes()).hexdigest()=='319478849a9cb013492756d9f3e8bf7288ac152a6733ce83789274206611bed8'
    start=perf_counter();rows=windows=multiple=long=hits=gain=orders=0;best=[]
    for row in csv.DictReader(p.open()):
        i=int(row['id'])
        if not 2201<=i<=2264: continue
        w=row['solution'].replace('.','')
        s=[int(x) for x in row['permutation'].split(',')];n=len(s);rows+=1
        cuts=[-1]+[j for j,g in enumerate(w) if g=='S']+[len(w)]
        for j in rng.sample(range(1,len(cuts)-12),8):
            a,b=cuts[j-1]+1,cuts[j+12];v,k=exact(w[a:b],n)
            assert literal(w[a:b],n)==literal(v,n)
            windows+=1;multiple+=k>1;long+=b-a>22;orders+=k
            d=b-a-len(v)
            if d:
                hits+=1;gain+=d;u=w[:a]+v+w[b:]
                assert tuple(s[x] for x in literal(u,n))==tuple(range(n))
                best.append((i,a,b,d,v))
    print('RESULT rows',rows,'windows',windows,'multiorder',multiple,'over22',long,'orders',orders,'hits',hits,'gross_gain',gain,'seconds',round(perf_counter()-start,3),flush=True)
    Path('official-2481137/commutation-winners.txt').write_text(repr(best)+'\n')
