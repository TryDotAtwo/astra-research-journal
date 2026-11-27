"""Exact fixed-frame local search with unrestricted swap count over selected bonds."""
from heapq import heappop,heappush
from two_swap_macro import shift,dist,bridge
from universal_windows import literal

def analyze(w,n):
    q=0;b=[]
    for g in w:
        if g=='S':b.append(q//2)
        else:q=shift(q,g,n)
    return b,q

def optimize(w,n,B):
    b,target_phase=analyze(w,n);assert set(b)<=set(B)
    vertices=sorted({v for g in B for v in (g,(g+1)%n)});v={x:i for i,x in enumerate(vertices)}
    pairs={g:(v[g],v[(g+1)%n]) for g in B}
    def sw(p,g):
        a,b=pairs[g];z=list(p);z[a],z[b]=z[b],z[a];return tuple(z)
    root=tuple(range(len(vertices)));target=root
    for g in b:target=sw(target,g)
    phases=[q for g in B for q in (2*g,2*g+1)]
    src=root,0;D={src:0};P={};heap=[(0,src)]
    best=len(w);goal=None;nodes=0
    while heap:
        cost,u=heappop(heap)
        if cost!=D[u]:continue
        if cost>=best:break
        p,q=u;nodes+=1
        if p==target and cost+dist(q,target_phase,n)<best:
            best=cost+dist(q,target_phase,n);goal=u
        for q2 in phases:
            c=cost+dist(q,q2,n)+1
            if c>=best:continue
            v2=(sw(p,q2//2),q2)
            if c>=D.get(v2,best):continue
            D[v2]=c;P[v2]=u;heappush(heap,(c,v2))
    if goal is None:return w,nodes
    u=goal;out=[bridge(u[1],target_phase,n)]
    while u!=src:
        p=P[u];out.append(bridge(p[1],u[1],n)+'S');u=p
    ans=''.join(out[::-1])
    assert len(ans)==best
    return ans,nodes

if __name__=='__main__':
    from random import Random
    from pathlib import Path
    from time import perf_counter
    import csv,hashlib
    rng=Random(2337)
    for n in (5,8,14,100):
        for _ in range(40):
            w='S'.join(''.join(rng.choices('IK',k=rng.randrange(0,6))) for _ in range(6));b,_=analyze(w,n)
            x,_=optimize(w,n,sorted(set(b)))
            assert len(x)<=len(w) and literal(w,n)==literal(x,n)
    p=Path('official-2481137/submission.csv')
    assert hashlib.sha256(p.read_bytes()).hexdigest()=='319478849a9cb013492756d9f3e8bf7288ac152a6733ce83789274206611bed8'
    start=perf_counter();C=[0]*7;results=[]
    for row in csv.DictReader(p.open()):
        i=int(row['id'])
        if not 2201<=i<=2232:continue
        w=row['solution'].replace('.','');r=tuple(map(int,row['permutation'].split(',')));n=len(r)
        s=[-1]+[j for j,g in enumerate(w) if g=='S']+[len(w)];C[0]+=1
        cand=[]
        for j in range(1,len(s)-8):
            l,h=s[j-1]+1,s[j+8];old=w[l:h];b,_=analyze(old,n);Q=set(b)
            if len(Q)<=4 and len(old)>=20:cand.append((l,h,Q))
        C[1]+=len(cand)
        for l,h,Q in rng.sample(cand,min(len(cand),4)):
            C[2]+=1;best=w[l:h]
            near=sorted({(q+d)%n for q in Q for d in (-1,1)}-Q)
            B=sorted(Q|{rng.choice(near)}) if near else sorted(Q)
            x,nodes=optimize(best,n,B)
            C[3]+=nodes;assert literal(x,n)==literal(best,n)
            if len(x)<len(best):
                u=w[:l]+x+w[h:]
                assert tuple(r[j] for j in literal(u,n))==tuple(range(n))
                C[4]+=1;C[5]+=len(best)-len(x);C[6]+=x.count('S')!=best.count('S')
                results.append((i,l,h,len(best)-len(x),x))
    print('RESULT rows qualified sampled popped hits gross_gain changed_S',C,'seconds',round(perf_counter()-start,3),flush=True)
    Path('official-2481137/variable-swap-winners.txt').write_text(repr(results)+'\n')
