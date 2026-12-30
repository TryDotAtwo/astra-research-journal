#!/usr/bin/env python3
"""Literal reconstruction control for separator-event spatial DP."""
from itertools import product
from heapq import heappop,heappush
from check_ranked_trace import Native,compose,INF
from check_component_cut import path_range,concatenate,brute_cut
from check_separator_events import Separator
from check_nonzero_replay import verify_word

def recover_extrema(A,anchors,dirs):
    phases=A.endpoints(anchors);k=len(A.blocks)
    var={}
    for j,(s,e) in enumerate(phases):
        a,b=A.at[s],A.at[e]
        if min(a,b)>0:var[j,0]=len(var)
        if max(a,b)<k-1:var[j,1]=len(var)
    full=(1<<len(var))-1;D={0:0};back=[]
    events=tuple(e for e,*_ in anchors)+(-1,)
    for node,block in enumerate(A.blocks):
        N={};P={}
        for past,v in D.items():
            rem=full^past;here=rem
            while True:
                cross=0;phasevis=[];legal=True
                for j,(s,e) in enumerate(phases):
                    def st(d):
                        if (j,d) not in var:return None
                        bit=1<<var[j,d]
                        return -1 if past&bit else 0 if here&bit else 1
                    desc=A.descriptor2(s,e,dirs[j],node,st(0),st(1))
                    if desc is None:legal=False;break
                    visits,x=desc;phasevis.append(visits);cross+=x
                if legal:
                    vv=v
                    if A.mask[node]:vv+=A.local_separator_opt(node,tuple(phasevis),events)
                    if node+1<k:vv+=cross*(A.pos[A.blocks[node+1][0]]-A.pos[block[-1]])
                    nxt=past|here
                    if vv<N.get(nxt,INF):N[nxt]=vv;P[nxt]=(past,here)
                if here==0:break
                here=(here-1)&rem
        D=N;back.append(P)
    if full not in D:return INF,None
    ext={};mask=full
    for node in range(k-1,-1,-1):
        past,here=back[node][mask]
        for t,j in var.items():
            if here>>j&1:ext[t]=node
        mask=past
    assert mask==0
    seqs=[]
    for j,(s,e) in enumerate(phases):
        a,b=A.at[s],A.at[e]
        l,r=ext.get((j,0),0),ext.get((j,1),k-1)
        seq=concatenate([path_range(a,l),path_range(l,r),path_range(r,b)]) if dirs[j]==1 else concatenate([path_range(a,r),path_range(r,l),path_range(l,b)])
        seqs.append((s,e,seq))
    v=D[full]+sum(1 for e,*_ in anchors if e<0)
    return v,tuple(seqs)

def recover_local(A,k,visits_by_phase,events):
    S=A.local_spaces[k];block=set(A.blocks[k])
    caps,reqs=A.constraints(k,events)
    cur={S.zero:(0,())}
    for j,visits in enumerate(visits_by_phase):
        U=caps[j]
        def close(f,c):
            i=S.label(f);cc,_=S.closure(f,c)
            cc=S.delta(c,i,min(U[i],cc[i])-c[i])
            return cc,"S"*(cc[i]-c[i])
        if visits:
            D={};P={};heap=[]
            for c,(v,history) in cur.items():
                f=visits[0][0];cc,w=close(f,c);key=(0,f,cc)
                if v<D.get(key,INF):
                    D[key]=v;P[key]=(None,c,0,w);heappush(heap,(v,*key))
            term={}
            while heap:
                v,vi,f,c=heappop(heap);z=(vi,f,c)
                if D[z]!=v:continue
                cand=[]
                if f==visits[vi][1]:
                    if vi==len(visits)-1:
                        if c not in term or v<term[c][0]:term[c]=(v,z)
                    else:
                        g=visits[vi+1][0];cc,w=close(g,c)
                        cand.append((v,vi+1,g,cc,w))
                for d in (-1,1):
                    g=(f+d)%(2*A.n)
                    if g in block:
                        cc,w=close(g,c)
                        cand.append((v+1,vi,g,cc,Native.move(f,d)+w))
                for vv,ii,g,cc,w in cand:
                    zz=(ii,g,cc)
                    if vv<D.get(zz,INF):
                        D[zz]=vv;P[zz]=(z,None,ii,w);heappush(heap,(vv,*zz))
            nxt={}
            for c,(v,key) in term.items():
                if not all(c[i]==q for i,q in reqs[j]):continue
                parts=[[] for _ in visits]
                base=None
                while key is not None:
                    prev,base_candidate,vi,w=P[key];parts[vi].append(w)
                    if prev is None:base=base_candidate
                    key=prev
                assert base in cur
                words=tuple("".join(reversed(x)) for x in parts)
                nxt[c]=(v,cur[base][1]+(words,))
            cur=nxt
        else:
            cur={c:(v,H+((),)) for c,(v,H) in cur.items() if all(c[i]==q for i,q in reqs[j])}
        assert cur
    v,words=cur[S.m]
    assert v==A.local_separator_opt(k,visits_by_phase,events)
    return words

def reconstruct(A,anchors,seqs):
    eventseq=tuple(e for e,*_ in anchors)+(-1,)
    phases=[];all_visits={k:[[] for _ in seqs] for k in A.local_traces}
    for j,(s,e,seq) in enumerate(seqs):
        V=[]
        for z,k in enumerate(seq):
            block=A.blocks[k]
            a=s if z==0 else block[0] if seq[z-1]<k else block[-1]
            b=e if z==len(seq)-1 else block[-1] if k<seq[z+1] else block[0]
            V.append((k,a,b))
            if A.mask[k]:all_visits[k][j].append((a,b))
        phases.append(V)
    recovered={k:recover_local(A,k,tuple(tuple(v) for v in visits),eventseq) for k,visits in all_visits.items()}
    f=A.start;out=[]
    for j,V in enumerate(phases):
        queues={k:iter(W[j]) for k,W in recovered.items()}
        for k,a,b in V:
            if f!=a:
                d=1 if A.pos[f]<A.pos[a] else -1
                while f!=a:out.append(Native.move(f,d));f=(f+d)%(2*A.n)
            if A.mask[k]:
                w=next(queues[k]);out.append(w)
                for g in w:
                    if g!="S":
                        d=1 if g==Native.move(f,1) else -1
                        f=(f+d)%(2*A.n)
                assert f==b
            else:assert f==b
        assert all(next(q,None) is None for q in queues.values())
        if j<len(anchors):
            e,a,b=anchors[j];assert f==a
            if e>=0:
                assert f//2==A.original[e] and a==b
                out.append("S")
            else:
                d=1 if b==(a+1)%(2*A.n) else -1
                assert (a+d)%(2*A.n)==b
                out.append(Native.move(f,d));f=b
    assert f==A.end
    return "".join(out)

def main():
    fixtures=[
      (5,(0,1,2,3,4),0,0,0,{0,2},1),
      (6,(0,1,2,3,4,5,2),1,8,0,{0,3},0),
      (5,(1,2,1,3,4,0),3,9,0,{0,2},1),
      (6,(0,1,2,3,4,5),0,7,4,{2},2),
    ]
    for n,tr,s,e,seam,B,t in fixtures:
        A=Separator(n,tr,s,e,seam,B)
        optimum=brute_cut(n,tr,s,e,seam,t)[t]
        found=None
        for anchors in A.anchors(t):
            options=[]
            for a,b in A.endpoints(anchors):
                aa,bb=A.at[a],A.at[b]
                options.append((1,) if aa<bb else(-1,) if aa>bb else(1,-1))
            for dirs in product(*options):
                v,_=A.solve_anchor_dp(anchors,dirs)
                if v==optimum:
                    vv,seqs=recover_extrema(A,anchors,dirs)
                    assert vv==v
                    found=(anchors,seqs);break
            if found:break
        assert found
        w=reconstruct(A,*found)
        # verify_word expects A.trace to be the complete trace.
        good=A.trace;A.trace=A.original
        verify_word(A,w,optimum,t)
        A.trace=good
        print(f"n={n},B={sorted(B)},t={t},movement={optimum},native={w}")
    print("ALL SEPARATOR NATIVE REPLAYS PASSED")
if __name__=="__main__":main()

