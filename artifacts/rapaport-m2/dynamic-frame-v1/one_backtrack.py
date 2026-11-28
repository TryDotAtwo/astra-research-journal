"""Enumerate all interval-covering cursor walks at shortest length or +2."""
from tight_interval_completion import *

def phase_walks(ell,s,t):
    def seg(a,b):return tuple(range(a,b+(1 if b>=a else -1),1 if b>=a else -1))
    opts=(seg(s,0)+seg(0,ell)[1:]+seg(ell,t)[1:],seg(s,ell)+seg(ell,0)[1:]+seg(0,t)[1:])
    m=2*ell-abs(s-t)
    out={w for w in opts if len(w)-1<=m+2}
    for w in opts:
        if len(w)-1!=m:continue
        for i,x in enumerate(w):
            for y in (x-1,x+1):
                if 0<=y<=ell:out.add(w[:i+1]+(y,x)+w[i+1:])
    return sorted(out,key=lambda w:(len(w),w))

def cursor_control():
    total=0
    for L in range(8):
        for s in range(L+1):
            for t in range(L+1):
                m=2*L-abs(s-t)
                expected=set()
                def brute(w):
                    steps=len(w)-1;p=w[-1]
                    if (steps==m or steps==m+2) and p==t and min(w)==0 and max(w)==L:expected.add(w)
                    if steps>=m+2 or abs(p-t)>m+2-steps:return
                    for q in (p-1,p+1):
                        if 0<=q<=L:brute(w+(q,))
                brute((s,))
                assert set(phase_walks(L,s,t))==expected,(L,s,t)
                total+=len(expected)
    return total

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
                        if not 2<=B-m-q<4:continue
                        stats[W,'all_tight']+=1
                        if need is None:stats[W,'full_bond_skip']+=1;continue
                        stats[W,'proper_tight']+=1; out=[]
                        tgt=[(a[(first+i)%n]-first)%n for i in range(nb+1)]
                        for walk in phase_walks(ell,left,t):
                            assert len(walk) in (m+1,m+3)
                            phases=[(x-left)%N for x in walk]
                            seq=[(((x-left)//2)-first) for x in walk]
                            assert min(seq)>=0 and max(seq)<nb
                            take=completion(tgt,seq)
                            stats[W,'itineraries']+=1
                            if take is None:continue
                            # Adjacent phase steps, preserving the exact itinerary. A
                            # shortest bridge between neighboring phases is unique.
                            take=set(take);word=''.join(('S' if k in take else '')+(bridge(phases[k],phases[k+1],n) if k+1<len(phases) else '') for k in range(len(phases)))
                            assert len(word)==len(walk)-1+need and len(word)<W
                            assert literal(old,n)==literal(word,n)
                            full=w[:at]+word+w[at+W:];p0=tuple(map(int,row['permutation'].split(',')))
                            assert tuple(p0[v] for v in literal(full,n))==tuple(range(n))
                            out.append(word)
                        if out:
                            stats[W,'winning_arcs']+=1;wins.append((rowid,at,W,min(out,key=len)))
                        else: stats[W,'tight_reject']+=1
    print('RESULT controls',verify(),dict(sorted(stats.items())),'wins',len(wins),flush=True)
    Path('official-2481137/one-backtrack-wins.json').write_text(json.dumps(wins)+'\n')

if __name__=='__main__':
    print('CURSOR CONTROLS',cursor_control(),flush=True)
    run()
