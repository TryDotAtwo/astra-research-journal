#!/usr/bin/env python3
"""Reconstruct literal native words from the nonzero seam subset DP."""
from itertools import product
from heapq import heappop,heappush
from check_ranked_trace import Native,compose,INF
from check_component_cut import Cut,path_range,concatenate,brute_cut

def recover_mask_path(A,orient):
    t=len(orient); assert t>=1
    departure=[A.edge if d==0 else A.other for d in orient]
    arrival=[A.other if d==0 else A.edge for d in orient]
    phases=list(zip([A.start]+arrival,departure+[A.end]))
    idx={j:i for i,j in enumerate(j for j,(s,e) in enumerate(phases) if A.phase_type(s,e) is not None)}
    full=(1<<len(idx))-1
    D={0:0}
    back=[]
    for node,block in enumerate(A.blocks):
        DD={};B={}
        for past,v in D.items():
            rem=full^past;here=rem
            while True:
                visits=[];crosses=0;legal=True
                for j,(s,e) in enumerate(phases):
                    status=None
                    if j in idx:
                        bit=1<<idx[j]
                        status=-1 if past&bit else 0 if here&bit else 1
                    data=A.descriptor(s,e,node,status)
                    if data is None:legal=False;break
                    seq,u=data;visits.extend(seq);crosses+=u
                if legal:
                    vv=v
                    if A.mask[node]:vv+=A.local_opt(node,tuple(visits))
                    if node+1<len(A.blocks):
                        vv+=crosses*(A.pos[A.blocks[node+1][0]]-A.pos[block[-1]])
                    nxt=past|here
                    if vv<DD.get(nxt,INF):
                        DD[nxt]=vv;B[nxt]=(past,here)
                if here==0:break
                here=(here-1)&rem
        D=DD;back.append(B)
    if full not in D:return INF,None
    ext={}
    mask=full
    for node in range(len(A.blocks)-1,-1,-1):
        past,here=back[node][mask]
        for j,i in idx.items():
            if here>>i&1:ext[j]=node
        mask=past
    assert mask==0 and set(ext)==set(idx)
    seqs=[]
    for j,(s,e) in enumerate(phases):
        a,b=A.at[s],A.at[e];spec=A.phase_type(s,e)
        if spec is None:l,r=0,len(A.blocks)-1
        else:
            side,lo,hi=spec;x=ext[j];assert lo<=x<=hi
            l,r=(0,x) if side=="R" else (x,len(A.blocks)-1)
        seq=concatenate([path_range(a,l),path_range(l,r),path_range(r,b)]) if a<=b else concatenate([path_range(a,r),path_range(r,l),path_range(l,b)])
        seqs.append((s,e,seq))
    return t+D[full],(seqs,tuple(orient))

def local_words(A,k,visits):
    """Independent local Dijkstra with exact per-visit word reconstruction."""
    S=A.local_spaces[k];block=set(A.blocks[k])
    f=visits[0][0];c,count=S.closure(f,S.zero)
    start=(0,f,c)
    D={start:0};P={start:(None,0,"S"*count)};q=[(0,*start)]
    goal=None
    while q:
        v,j,f,c=heappop(q)
        if D[j,f,c]!=v:continue
        if f==visits[j][1] and j==len(visits)-1 and c==S.m:
            goal=(j,f,c);break
        cand=[]
        for d in (-1,1):
            g=(f+d)%(2*A.n)
            if g in block:
                cc,count=S.closure(g,c)
                cand.append((v+1,j,g,cc,Native.move(f,d)+"S"*count))
        if f==visits[j][1] and j+1<len(visits):
            g=visits[j+1][0];cc,count=S.closure(g,c)
            cand.append((v,j+1,g,cc,"S"*count))
        for vv,jj,g,cc,w in cand:
            z=(jj,g,cc)
            if vv<D.get(z,INF):
                D[z]=vv;P[z]=((j,f,c),jj,w);heappush(q,(vv,*z))
    assert goal is not None
    assert A.local_opt(k,tuple(visits))==D[goal]
    out=[[] for _ in visits]
    key=goal
    while key is not None:
        key,j,w=P[key];out[j].append(w)
    return ["".join(reversed(x)) for x in out]

def reconstruct(A,skeleton):
    seqs,orient=skeleton
    all_visits={k:[] for k in A.local_traces}
    visits_by_phase=[]
    for s,e,seq in seqs:
        V=[]
        for j,k in enumerate(seq):
            block=A.blocks[k]
            entry=s if j==0 else block[0] if seq[j-1]<k else block[-1]
            exit=e if j==len(seq)-1 else block[-1] if k<seq[j+1] else block[0]
            V.append((k,entry,exit))
            if A.mask[k]:all_visits[k].append((entry,exit))
        visits_by_phase.append(V)
    queue={k:iter(local_words(A,k,visits)) for k,visits in all_visits.items()}
    f=A.start;out=[]
    for j,visits in enumerate(visits_by_phase):
        for k,entry,exit in visits:
            if f!=entry:
                d=1 if A.pos[f]<A.pos[entry] else -1
                while f!=entry:
                    out.append(Native.move(f,d))
                    f=(f+d)%(2*A.n)
            if A.mask[k]:
                w=next(queue[k]);out.append(w)
                # Update frame literally using the I/K adjacency rule.
                for g in w:
                    if g!="S":
                        d=1 if g==Native.move(f,1) else -1
                        f=(f+d)%(2*A.n)
                assert f==exit
            else:assert f==exit
        if j<len(orient):
            depart=A.edge if orient[j]==0 else A.other
            arrive=A.other if orient[j]==0 else A.edge
            assert f==depart
            d=1 if orient[j]==0 else -1
            assert (f+d)%(2*A.n)==arrive
            out.append(Native.move(f,d));f=arrive
    assert f==A.end
    assert all(next(q,None) is None for q in queue.values())
    return "".join(out)

def verify_word(A,w,expected_movement,t):
    N=Native(A.n)
    H=N.frame[A.start];h=H;trace=[];crossings=0
    for g in w:
        if g=="S":trace.append(N.exposure(h))
        else:
            prev=N.frame.index(h)
            h=compose(h,N.gen[g])
            f=N.frame.index(h)
            crossings+=int({prev,f}=={A.edge,A.other})
    assert h==N.frame[A.end] and crossings==t
    assert len(trace)==len(A.trace) and len(w)-len(trace)==expected_movement
    for i in range(A.n):
        pair={i,(i+1)%A.n}
        assert tuple(x for x in trace if x in pair)==tuple(x for x in A.trace if x in pair)
    T=N.identity
    for i in A.trace:
        s=list(N.identity)
        a,b=N.ring[i],N.ring[(i+1)%A.n]
        s[a],s[b]=s[b],s[a]
        T=compose(T,s)
    assert compose(H,N.replay(w))==compose(T,N.frame[A.end])

def main():
    fixtures=[
        (6,(0,1,0,1,3,4,3,4),0,0,4,1),
        (6,(0,1,0,1,3,4,3,4),1,8,10,2),
        (6,(0,1,3,4,0,1,3,4),4,11,4,2),
        (5,(4,0,4,0,2,2),3,9,6,3),
        (7,(0,2,4,2),2,11,12,4),
    ]
    for n,tr,s,e,cut,t in fixtures:
        A=Cut(n,tr,s,e,cut)
        best,skeleton=min((recover_mask_path(A,o) for o in product((0,1),repeat=t)),key=lambda x:x[0])
        expect,_=A.solve_crossing_dp(t)
        assert best==expect==brute_cut(n,tr,s,e,cut,t)[t] and skeleton is not None
        w=reconstruct(A,skeleton)
        verify_word(A,w,best,t)
        print(f"n={n} t={t} movement={best} swaps={len(tr)} word={w}")
    print("ALL NONZERO SEAM NATIVE REPLAYS PASSED")

if __name__=="__main__":main()

