"""Constructive alternate-frame pilot: linear cut exchange traces plus exact phase DP."""
import csv,json,hashlib
from pathlib import Path
from time import perf_counter
from collections import Counter
from frame_change_screen import rank
from two_swap_macro import bridge,dist
from variable_swap_exact import analyze
from universal_windows import cycle_key,literal

def inversion(p):
    seen=0;k=0
    for a in p:
        k+=(seen>>(a+1)).bit_count()
        seen|=1<<a
    return k

def sort_trace(p,cut,rev=False):
    n=len(p);a=list(p);lo,hi=0,n-1
    trace=[]
    while lo<hi:
        last=None
        for j in (range(hi-1,lo-1,-1) if rev else range(lo,hi)):
            if a[j]>a[j+1]:
                a[j],a[j+1]=a[j+1],a[j];trace.append((cut+j)%n);last=j
        if last is None:break
        if rev:lo=last+1
        else:hi=last
        rev=not rev
    assert a==list(range(n))
    return trace[::-1]

def schedule(b,n,end,word=False):
    D=[(0,0,())]
    for j in b:
        N=[]
        for q in (2*j,2*j+1):
            cost,_,trace=min((v+dist(p,q,n)+1,p,t) for v,p,t in D)
            N.append((cost,q,trace+(q,) if word else ()))
        D=N
    best,finish,T=min((c+dist(q,end,n),q,t) for c,q,t in D)
    if not word:return best
    ans=''.join(bridge(a,z,n)+'S' for a,z in zip((0,)+T,T))+bridge(finish,end,n)
    assert len(ans)==best
    return ans

if __name__=='__main__':
    p=Path('official-2481137/submission.csv')
    assert hashlib.sha256(p.read_bytes()).hexdigest()=='319478849a9cb013492756d9f3e8bf7288ac152a6733ce83789274206611bed8'
    rows={int(r['id']):r for r in csv.DictReader(p.open())}
    chosen=json.loads(Path('official-2481137/large-frame-screen.json').read_text())
    C=Counter();t=perf_counter();best={};min_slack=10**9
    for i,at,W,expected,_ in chosen:
        row=rows[i];p=tuple(map(int,row['permutation'].split(',')));n=len(p)
        raw=row['solution'].replace('.','');w=raw[at:at+W]
        _,cur=analyze(w,n);T=cycle_key(w,n);passes=0;C['windows']+=1
        for j in range(2*n):
            if j==cur:continue
            s,k=(-1,(j//2+1)%n) if j&1 else (1,j//2)
            a=[T[s*(z-k)%n] for z in range(n)]
            r=rank(a);d=dist(0,j,n)
            v=max(r,(sum(min((z-x)%n,(x-z)%n) for z,x in enumerate(a))+1)//2)
            if d+v+(r-v)%2>=W:continue
            passes+=1;C['frames']+=1
            opt=[]
            for cut in range(n):
                q=[(a[(z+cut)%n]-cut)%n for z in range(n)]
                inv=inversion(q);C['cut_checks']+=1
                if inv+d<W:opt.append((inv,cut,q))
            if not opt:continue
            C['frames_constructed']+=1
            for inv,cut,q in opt: # for every strictly eligible cut, not only min-inversion cuts
                for reverse in (False,True):
                    trace=sort_trace(q,cut,reverse)
                    assert len(trace)==inv
                    cost=schedule(trace,n,j)
                    min_slack=min(min_slack,cost-W)
                    C['scheduled']+=1
                    if cost>=W:continue
                    u=schedule(trace,n,j,True)
                    assert literal(w,n)==literal(u,n)
                    full=raw[:at]+u+raw[at+W:]
                    assert tuple(p[a] for a in literal(full,n))==tuple(range(n))
                    C['hits']+=1
                    if i not in best or len(full)<len(best[i]):best[i]=full
        assert passes==expected
    print('RESULT',dict(C),'winning_rows',len(best),'best_schedule_slack',min_slack,'savings',sum(len(rows[i]['solution'].replace('.',''))-len(x) for i,x in best.items()),'seconds',round(perf_counter()-t,3))
    Path('official-2481137/alternate-frame-sweep-winners.json').write_text(json.dumps(best)+'\n')
