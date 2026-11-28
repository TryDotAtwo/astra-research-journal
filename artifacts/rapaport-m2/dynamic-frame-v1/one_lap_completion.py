"""Exactly price the first complete monotone phase lap, without a winding guess."""
from itertools import groupby,product
from collections import Counter
from random import Random
from phase_interval_screen import *
from tight_interval_completion import completion
from two_swap_macro import bridge
from universal_windows import literal

def solve(a,sgn,m):
    n=len(a);N=2*n;assert sgn in (-1,1) and m in (N-1,N)
    phases=[sgn*k%N for k in range(m+1)]
    B=[(b,next(g)[0]) for b,g in groupby(enumerate(phases),key=lambda q:q[1]//2)]
    assert B[0][0]==0
    end=B[-1][0]==0
    interior=B[1:-1] if end else B[1:]
    assert len({b for b,_ in interior})==len(interior) and all(b!=0 for b,_ in interior)
    # Left multiplication by seam swap exchanges labels; right, positions.
    best=None
    for u,v in product(range(2),range(1+end)):
        p=list(a)
        if u:p=[1-x if x<2 else x for x in p]
        if v:p[0],p[1]=p[1],p[0]
        q=[(p[(i+1)%n]-1)%n for i in range(n)]
        x=completion(q,[b-1 for b,_ in interior])
        if x is None:continue
        swaps={interior[k][1] for k in x}
        if u:swaps.add(B[0][1])
        if v:swaps.add(B[-1][1])
        candidates=''.join(('S' if i in swaps else '')+(bridge(f,phases[i+1],n) if i<m else '') for i,f in enumerate(phases))
        if best is None or len(candidates)<len(best):best=candidates
    return best

def control():
    C=0
    R=Random(257)
    for n in range(4,10):
        for sgn in (-1,1):
            for m in (2*n-1,2*n):
                p0=tuple(range(n)); F={p0:0}
                for k in range(m+1):
                    b=(sgn*k%(2*n))//2;c=(b+1)%n
                    for p,v in list(F.items()):
                        q=list(p);q[b],q[c]=q[c],q[b];q=tuple(q)
                        F[q]=min(F.get(q,1<<20),v+1)
                for p in list(F)+[tuple(R.sample(range(n),n)) for _ in range(100)]:
                    w=solve(p,sgn,m);want=F.get(p)
                    assert (len(w)-m if w is not None else None)==want
                    if w is not None:
                        _,j=analyze(w,n);assert j==sgn*m%(2*n) and get_a(cycle_key(w,n),j)==list(p),(n,sgn,m,p,w,j,get_a(cycle_key(w,n),j))
                    C+=1
    return C

def run():
    source=Path('official-2481103/release-2481103.csv')
    assert hashlib.sha256(source.read_bytes()).hexdigest()=='2ab39ba5b51d330a72ae7748d6700defb19c321f1b1532033d52df8f42cb40bb'
    selected={1412,1464,1511,1535,1570,1616,1737,1808,1828,1841}
    C=Counter();wins=[]
    for row in csv.DictReader(source.open()):
        i=int(row['id'])
        if i not in selected:continue
        p=tuple(map(int,row['permutation'].split(',')));n=len(p);N=2*n; w=row['solution'].replace('.','')
        for W in (2*n+16,2*n+32,2*n+64):
            for at in range(len(w)-W+1):
                src=w[at:at+W];_,j=analyze(src,n);C['windows']+=1
                if j not in (0,1,N-1):continue
                C['frame_eligible']+=1
                a=get_a(cycle_key(src,n),j);s=lower_swap(a)
                for sg,m in product((-1,1),(N-1,N)):
                    if sg*m%N!=j:continue
                    if m+s>=W:
                        C['strict_budget_reject']+=1;continue
                    C['exact_itineraries']+=1
                    alt=solve(a,sg,m)
                    if alt is None:continue
                    C['exact_support']+=1
                    if len(alt)>=W:continue
                    assert literal(src,n)==literal(alt,n)
                    full=w[:at]+alt+w[at+W:]
                    assert tuple(p[k] for k in literal(full,n))==tuple(range(n))
                    wins.append((i,at,W,alt))
    print('RESULT',control(),dict(C),'wins',len(wins),flush=True)
if __name__=='__main__':run()
