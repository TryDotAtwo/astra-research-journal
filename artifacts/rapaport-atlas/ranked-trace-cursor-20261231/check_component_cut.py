#!/usr/bin/env python3
"""Control implementation of exact cut-crossing component decomposition.

This demonstration deliberately reuses the global-sized TraceSpace for each
component; the accompanying note gives the smaller linear-component rank
construction. No production-performance claims are made.
"""
from itertools import product
from functools import lru_cache
from heapq import heappop, heappush
from check_ranked_trace import Native, TraceSpace, INF

def path_range(a,b):
    step=1 if a<=b else -1
    return list(range(a,b+step,step))

def concatenate(parts):
    out=[]
    for p in parts:
        if out:
            assert out[-1]==p[0]
            out.extend(p[1:])
        else: out.extend(p)
    return tuple(out)

class Cut:
    def __init__(self,n,trace,start,end,edge):
        assert 0<=edge<2*n and edge%2==0 and edge//2 not in trace
        self.n=n
        self.trace=tuple(trace)
        self.start,self.end=start,end
        self.edge=edge
        self.other=(edge+1)%(2*n)
        self.order=[(edge+1+i)%(2*n) for i in range(2*n)]
        self.pos={f:i for i,f in enumerate(self.order)}
        active=set(trace)
        marks={start,end,edge,self.other}
        self.blocks=[]
        self.mask=[]
        self.at={}
        i=0
        while i<2*n:
            f=self.order[i]
            if f//2 in active:
                j=i+1
                while j<2*n and self.order[j]//2 in active: j+=1
                block=tuple(self.order[i:j])
                self.blocks.append(block)
                self.mask.append(True)
                i=j
            elif f in marks:
                self.blocks.append((f,))
                self.mask.append(False)
                i+=1
            else:
                i+=1
        for j,b in enumerate(self.blocks):
            for f in b:self.at[f]=j
        self.local_traces={}
        self.local_spaces={}
        for k,b in enumerate(self.blocks):
            if self.mask[k]:
                labels={f//2 for f in b}
                tr=tuple(x for x in trace if x in labels)
                self.local_traces[k]=tr
                self.local_spaces[k]=TraceSpace(n,tr)

    @lru_cache(None)
    def phases(self,s,t):
        """Enumerate normalized block itineraries and their visit interfaces."""
        a,b=self.at[s],self.at[t]
        options=[]
        for l in range(min(a,b)+1):
            for r in range(max(a,b),len(self.blocks)):
                dirs=[]
                if a<=b:
                    dirs.append(concatenate([path_range(a,l),path_range(l,r),path_range(r,b)]))
                if a>=b:
                    dirs.append(concatenate([path_range(a,r),path_range(r,l),path_range(l,b)]))
                for seq in set(dirs):
                    visits=[]
                    gap=0
                    for j,k in enumerate(seq):
                        frame_block=self.blocks[k]
                        entering=s if j==0 else frame_block[0] if seq[j-1]<k else frame_block[-1]
                        leaving=t if j==len(seq)-1 else frame_block[-1] if k<seq[j+1] else frame_block[0]
                        if self.mask[k]:visits.append((k,entering,leaving))
                        else:assert entering==leaving
                        if j:
                            z=seq[j-1]
                            u,v=sorted((k,z))
                            assert v==u+1
                            gap+=self.pos[self.blocks[v][0]]-self.pos[self.blocks[u][-1]]
                    options.append((gap,tuple(visits)))
        return tuple(set(options))

    @lru_cache(None)
    def local_opt(self,k,visits):
        A=self.local_spaces[k]
        if not visits: return INF
        block=set(self.blocks[k])
        f=visits[0][0]
        c,_=A.closure(f,A.zero)
        start=(0,f,c)
        D={start:0}
        heap=[(0,*start)]
        while heap:
            v,j,f,c=heappop(heap)
            if D[j,f,c]!=v:continue
            if f==visits[j][1] and j==len(visits)-1 and c==A.m:
                return v
            candidates=[]
            for d in (-1,1):
                g=(f+d)%(2*self.n)
                if g in block:
                    cc,_=A.closure(g,c)
                    candidates.append((v+1,j,g,cc))
            if f==visits[j][1] and j+1<len(visits):
                g=visits[j+1][0]
                cc,_=A.closure(g,c)
                candidates.append((v,j+1,g,cc))
            for vv,ii,g,cc in candidates:
                key=(ii,g,cc)
                if vv<D.get(key,INF):
                    D[key]=vv
                    heappush(heap,(vv,*key))
        return INF

    def solve_exact_crossings(self,t):
        best=INF
        num=0
        for orient in product((0,1),repeat=t):
            departure=[self.edge if d==0 else self.other for d in orient]
            arrival=[self.other if d==0 else self.edge for d in orient]
            starts=[self.start]+arrival
            ends=departure+[self.end]
            for choices in product(*(self.phases(a,b) for a,b in zip(starts,ends))):
                num+=1
                v=t+sum(x[0] for x in choices)
                if v>=best:continue
                visits={k:[] for k in self.local_traces}
                for _,seq in choices:
                    for k,x,y in seq:visits[k].append((x,y))
                for k,w in visits.items():
                    v+=self.local_opt(k,tuple(w))
                    if v>=best:break
                best=min(best,v)
        return best,num

    def phase_type(self,s,t):
        """A boundary phase has either no extremum variable or one threshold."""
        a,b=self.at[s],self.at[t]
        k=len(self.blocks)
        if {a,b}=={0,k-1}: return None
        assert a in (0,k-1) or b in (0,k-1)
        if a==0 or b==0: return ("R",max(a,b),k-1)
        return ("L",0,min(a,b))

    @lru_cache(None)
    def descriptor_for_extremum(self,s,t,node,x):
        """Local visits at node and crossings of the gap after node."""
        a,b=self.at[s],self.at[t]
        spec=self.phase_type(s,t)
        k=len(self.blocks)
        if spec is None:
            l,r=0,k-1
        else:
            side,lo,hi=spec
            assert lo<=x<=hi
            l,r=(0,x) if side=="R" else (x,k-1)
        if a<=b:
            seq=concatenate([path_range(a,l),path_range(l,r),path_range(r,b)])
        else:
            seq=concatenate([path_range(a,r),path_range(r,l),path_range(l,b)])
        # For same-boundary endpoints both orders reduce to this sequence.
        block=self.blocks[node]
        visits=[]
        for j,z in enumerate(seq):
            if z==node:
                entering=s if j==0 else block[0] if seq[j-1]<z else block[-1]
                leaving=t if j==len(seq)-1 else block[-1] if z<seq[j+1] else block[0]
                if self.mask[node]:visits.append((entering,leaving))
                else:assert entering==leaving
        crosses=sum({a,b}=={node,node+1} for a,b in zip(seq,seq[1:]))
        return tuple(visits),crosses

    @lru_cache(None)
    def descriptor(self,s,t,node,status):
        """status=-1,0,1 means free extremum before/at/after node."""
        spec=self.phase_type(s,t)
        if spec is None:
            assert status is None
            return self.descriptor_for_extremum(s,t,node,None)
        _,lo,hi=spec
        possible=range(lo,min(hi,node-1)+1) if status==-1 else [node] if status==0 and lo<=node<=hi else range(max(lo,node+1),hi+1) if status==1 else []
        if not possible:return None
        data=self.descriptor_for_extremum(s,t,node,possible[0])
        # Checker independently tests descriptor invariance across all legal
        # extrema with the stated relative position, not mere representative.
        assert all(self.descriptor_for_extremum(s,t,node,x)==data for x in possible)
        return data

    def solve_orientation_dp(self,orient):
        """Spatial subset DP: every variable phase turns at exactly one node."""
        t=len(orient)
        assert t>=1
        departure=[self.edge if d==0 else self.other for d in orient]
        arrival=[self.other if d==0 else self.edge for d in orient]
        phases=list(zip([self.start]+arrival,departure+[self.end]))
        idx={}
        for j,(s,e) in enumerate(phases):
            if self.phase_type(s,e) is not None:idx[j]=len(idx)
        all_mask=(1<<len(idx))-1
        D={0:0}
        transitions=0
        for node,block in enumerate(self.blocks):
            DD={}
            for past,v in D.items():
                rem=all_mask^past
                here=rem
                while True:
                    transitions+=1
                    visits=[]
                    crosses=0
                    legal=True
                    for j,(s,e) in enumerate(phases):
                        status=None
                        if j in idx:
                            bit=1<<idx[j]
                            status=-1 if past&bit else 0 if here&bit else 1
                        data=self.descriptor(s,e,node,status)
                        if data is None:
                            legal=False
                            break
                        seq,u=data
                        visits.extend(seq)
                        crosses+=u
                    if legal:
                        vv=v
                        if self.mask[node]:vv+=self.local_opt(node,tuple(visits))
                        if node+1<len(self.blocks):
                            vv+=crosses*(self.pos[self.blocks[node+1][0]]-self.pos[block[-1]])
                        if vv<DD.get(past|here,INF):DD[past|here]=vv
                    if here==0:break
                    here=(here-1)&rem
            D=DD
        return t+D.get(all_mask,INF),transitions

    def solve_crossing_dp(self,t):
        assert t>=1
        best=INF
        transitions=0
        for orient in product((0,1),repeat=t):
            val,num=self.solve_orientation_dp(orient)
            best=min(best,val)
            transitions+=num
        return best,transitions

def brute_cut(n,trace,start,end,edge,T):
    """Independent occurrence-subset shortest path with exact cut crossing count."""
    m=len(trace)
    pre=[sum(1<<j for j,y in enumerate(trace[:k]) if (x-y)%n in (0,1,n-1))
         for k,x in enumerate(trace)]
    D={(start,0,0):0}
    q=[(0,start,0,0)]
    other=(edge+1)%(2*n)
    while q:
        v,f,mask,t=heappop(q)
        if v!=D[f,mask,t]: continue
        cand=[]
        for d in (-1,1):
            g=(f+d)%(2*n)
            u=t+int({f,g}=={edge,other})
            if u<=T:cand.append((v+1,g,mask,u))
        cand.extend((v,f,mask|1<<k,t) for k,x in enumerate(trace)
                    if x==f//2 and not(mask>>k&1) and mask&pre[k]==pre[k])
        for vv,g,mm,tt in cand:
            key=(g,mm,tt)
            if vv<D.get(key,INF):
                D[key]=vv
                heappush(q,(vv,*key))
    return [D.get((end,(1<<m)-1,t),INF) for t in range(T+1)]

def test():
    cases=[
        (6,(0,1,0,1,3,4,3,4),0,0,4,2),
        (6,(0,1,0,1,3,4,3,4),1,8,10,2),
        (6,(0,1,3,4,0,1,3,4),4,11,4,2),
        (7,(0,1,0,1,3,4,3,4),12,12,10,2),
        (5,(4,0,4,0,2,2),3,9,6,2),
        (5,(0,),0,0,4,2),
        (5,(),4,7,8,2)
    ]
    total=dp_total=0
    for n,tr,s,e,cut,T in cases:
        A=Cut(n,tr,s,e,cut)
        expect=brute_cut(n,tr,s,e,cut,T)
        got=[]
        for t in range(T+1):
            val,num=A.solve_exact_crossings(t)
            got.append(val)
            total+=num
            if t:
                dval,dnum=A.solve_crossing_dp(t)
                assert dval==val,(n,tr,s,e,cut,t,val,dval)
                dp_total+=dnum
        assert expect==got,(n,tr,s,e,cut,expect,got)
        print(f"n={n}, trace={tr}, start={s}, end={e}, cut={cut}, costs={got}")
    print(f"PASS all {len(cases)} cases and {len(cases)*3} exact-crossing budgets; {total} skeletons examined, spatial DP {dp_total} transitions examined")

def obstruction():
    L=7
    n=2*(L+1)
    a=tuple(range(L))
    b=tuple(range(L+1,2*L+1))
    trace=a+a+b+b
    N=Native(n)
    # Two clockwise laps; event order A B A B preserves each component trace.
    word=[]
    for lap in range(2):
        for f in range(2*n):
            if f%2==0 and f//2 in a+b: word.append("S")
            word.append(N.move(f,1))
    w="".join(word)
    got,end=N.extract(w)
    assert end==0
    for i in range(n):
        dep=(i,(i+1)%n)
        assert tuple(x for x in trace if x in dep)==tuple(x for x in got if x in dep)
    assert len(w)-len(trace)==4*n
    cut_lower=8*(L-1)+4*(L-2)
    assert cut_lower>4*n
    print(f"n={n} two-component obstruction: actual legal movement={4*n}, every idle-cut route movement>={cut_lower}, swaps={len(trace)}")

if __name__=="__main__":
    test()
    obstruction()

