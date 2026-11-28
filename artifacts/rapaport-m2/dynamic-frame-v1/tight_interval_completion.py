"""Exact tight-interval completion for proper physical bond intervals."""
from itertools import groupby
from collections import Counter
from random import Random
import json
from phase_interval_screen import *
from two_swap_macro import bridge
from universal_windows import literal

def completion(target, seq):
    # Right action on one-line array. Demazure product of all scheduled comparators.
    n=len(target)
    d=list(range(n))
    for i in seq:
        if d[i]<d[i+1]:d[i],d[i+1]=d[i+1],d[i]
    if any(any(x>y for x,y in zip(sorted(target[:k]),sorted(d[:k]))) for k in range(1,n)):
        return None
    # Backward right descents recover a reduced comparator subsequence.
    v=list(target); take=[]
    for k in range(len(seq)-1,-1,-1):
        i=seq[k]
        if v[i]>v[i+1]:
            v[i],v[i+1]=v[i+1],v[i];take.append(k)
    assert v==list(range(n))
    return take[::-1]

def phase_walks(ell,s,t):
    def segment(a,b):return list(range(a,b+(1 if b>=a else -1),1 if b>=a else -1))
    if s<=t:yield segment(s,0)+segment(0,ell)[1:]+segment(ell,t)[1:]
    if s>=t:yield segment(s,ell)+segment(ell,0)[1:]+segment(0,t)[1:]

def verify():
    R=Random(349); tested=0
    for n in range(2,9):
        for _ in range(100):
            seq=R.choices(range(n-1),k=R.randrange(1,16))
            p0=tuple(range(n)); frontier={p0}
            for i in seq:
                frontier|={p[:i]+(p[i+1],p[i])+p[i+2:] for p in frontier}
            choices=list(frontier)
            for _ in range(20):
                t=list(R.choice(choices) if R.random()<.5 else R.sample(range(n),n))
                s=completion(t,seq)
                assert (s is not None)==(tuple(t) in frontier)
                if s is not None:
                    a=list(p0)
                    for j in s:
                        i=seq[j];a[i],a[i+1]=a[i+1],a[i]
                    assert a==t and len(s)==inversion(t)
                tested+=1
    return tested

def run():
    p=Path('official-2481137/submission.csv')
    assert hashlib.sha256(p.read_bytes()).hexdigest()=='319478849a9cb013492756d9f3e8bf7288ac152a6733ce83789274206611bed8'
    R=Random(2349); stats=Counter();wins=[]
    for row in csv.DictReader(p.open()):
        rowid=int(row['id'])
        if not 2233<=rowid<=2264:continue
        w=row['solution'].replace('.',''); n=len(row['permutation'].split(',')); N=2*n
        for W in (64,128,256):
            for at in R.sample(range(len(w)-W+1),2):
                old=w[at:at+W]; _,j=analyze(old,n);a=get_a(cycle_key(old,n),j); B=W-1
                floor=lower_swap(a); rem=B-floor; stats[W,'windows']+=1
                if rem>=N:stats[W,'full_phase_edge_possible']+=1
                for left in range(min(N-1,rem)+1):
                    t=(j+left)%N; d=abs(left-t); low=max(left,t); first=(-left)//2
                    for ell in range(low,min(N-1,(rem+d)//2)+1):
                        m=2*ell-d;nb=(ell-left)//2-first+1
                        need=inversion_cost(a,first,nb)
                        if need==-1:continue
                        q=max(floor,floor if need is None else need)
                        if not 0<=B-m-q<2:continue
                        stats[W,'all_tight']+=1
                        if need is None:stats[W,'full_bond_skip']+=1;continue
                        stats[W,'proper_tight']+=1; out=[]
                        tgt=[(a[(first+i)%n]-first)%n for i in range(nb+1)]
                        for walk in phase_walks(ell,left,t):
                            assert len(walk)==m+1
                            phases=[(x-left)%N for x in walk]
                            seq=[(((x-left)//2)-first) for x in walk]
                            assert min(seq)>=0 and max(seq)<nb
                            take=completion(tgt,seq)
                            stats[W,'itineraries']+=1
                            if take is None:continue
                            # Adjacent phase steps, preserving the exact itinerary. A
                            # shortest bridge between neighboring phases is unique.
                            take=set(take);word=''.join(('S' if k in take else '')+(bridge(phases[k],phases[k+1],n) if k+1<len(phases) else '') for k in range(len(phases)))
                            assert len(word)==m+need and len(word)<W
                            assert literal(old,n)==literal(word,n)
                            full=w[:at]+word+w[at+W:];p0=tuple(map(int,row['permutation'].split(',')))
                            assert tuple(p0[v] for v in literal(full,n))==tuple(range(n))
                            out.append(word)
                        if out:
                            stats[W,'winning_arcs']+=1;wins.append((rowid,at,W,min(out,key=len)))
                        else: stats[W,'tight_reject']+=1
    print('RESULT controls',verify(),dict(sorted(stats.items())),'wins',len(wins),flush=True)
    Path('official-2481137/tight-interval-wins.json').write_text(json.dumps(wins)+'\n')
if __name__=='__main__':run()
