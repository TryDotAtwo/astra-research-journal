#!/usr/bin/env python3
"""Exact controls for separator-event anchor decomposition, including active seams."""
from collections import defaultdict
from functools import lru_cache
from itertools import product,permutations,combinations
from heapq import heappop,heappush
from check_ranked_trace import Native,TraceSpace,INF
from check_component_cut import Cut,path_range,concatenate,brute_cut

class Separator(Cut):
    def __init__(self,n,trace,start,end,seam,B):
        self.n=n;self.original=tuple(trace);self.B=frozenset(B)
        self.trace=tuple(x for x in trace if x not in B)
        self.start,self.end=start,end
        assert seam%2==0 and seam//2 not in self.trace
        self.edge=seam;self.other=(seam+1)%(2*n)
        self.order=[(seam+1+i)%(2*n) for i in range(2*n)]
        self.pos={f:i for i,f in enumerate(self.order)}
        active=set(self.trace)
        marks={start,end,seam,self.other}|{f for i in B for f in (2*i,2*i+1)}
        self.blocks=[];self.mask=[];self.at={}
        i=0
        while i<2*n:
            f=self.order[i]
            if f//2 in active:
                j=i+1
                while j<2*n and self.order[j]//2 in active:j+=1
                self.blocks.append(tuple(self.order[i:j]));self.mask.append(True);i=j
            elif f in marks:self.blocks.append((f,));self.mask.append(False);i+=1
            else:i+=1
        for k,b in enumerate(self.blocks):
            for f in b:self.at[f]=k
        self.local_traces={};self.local_spaces={};self.labels={}
        for k,b in enumerate(self.blocks):
            if self.mask[k]:
                labels={f//2 for f in b}
                tr=tuple(x for x in self.trace if x in labels)
                self.labels[k]=labels
                self.local_traces[k]=tr
                self.local_spaces[k]=TraceSpace(n,tr)
        self.Bevents=tuple(i for i,x in enumerate(self.original) if x in B)

    def orders(self):
        for a in permutations(self.Bevents):
            pos={x:i for i,x in enumerate(a)}
            if all(pos[x]<pos[y] for x in self.Bevents for y in self.Bevents
                   if x<y and (self.original[x]-self.original[y])%self.n in (0,1,self.n-1)):
                yield a

    def anchors(self,t):
        """(event id or -1 for seam, before frame, after frame)."""
        m=len(self.Bevents);K=m+t
        for order in self.orders():
            for framebits in product((0,1),repeat=m):
                BA=[(e,2*self.original[e]+bit,2*self.original[e]+bit) for e,bit in zip(order,framebits)]
                for at in combinations(range(K),t):
                    seamset=set(at)
                    for dirs in product((0,1),repeat=t):
                        CA=[(-1,self.edge,self.other) if d==0 else (-1,self.other,self.edge) for d in dirs]
                        ib=iter(BA);ic=iter(CA)
                        yield tuple(next(ic) if j in seamset else next(ib) for j in range(K))

    def endpoints(self,anchors):
        return tuple(zip([self.start]+[x[2] for x in anchors],
                         [x[1] for x in anchors]+[self.end]))

    @lru_cache(None)
    def constraints(self,k,bevents_by_phase):
        A=self.local_spaces[k]
        caps=[];require=[]
        future=set(e for e in bevents_by_phase if e>=0)
        labels=self.labels[k]
        def threshold(e,i):return self.original[:e].count(i)
        for e in bevents_by_phase:
            U=list(A.m)
            for v in future:
                b=self.original[v]
                for i in {(b-1)%self.n,(b+1)%self.n}&labels:
                    j=(i-A.cut)%self.n
                    U[j]=min(U[j],threshold(v,i))
            req=[]
            if e>=0:
                b=self.original[e]
                for i in {(b-1)%self.n,(b+1)%self.n}&labels:
                    req.append(((i-A.cut)%self.n,threshold(e,i)))
                future.remove(e)
            caps.append(tuple(U));require.append(tuple(req))
        return tuple(caps),tuple(require)

    @lru_cache(None)
    def local_separator_opt(self,k,visits_by_phase,bevents_by_phase):
        A=self.local_spaces[k];block=set(self.blocks[k])
        caps,reqs=self.constraints(k,bevents_by_phase)
        cur={A.zero:0}
        for j,visits in enumerate(visits_by_phase):
            U=caps[j]
            def closure(f,c):
                i=A.label(f)
                assert c[i]<=U[i]
                cc,_=A.closure(f,c)
                return A.delta(c,i,min(cc[i],U[i])-c[i])
            if visits:
                D={};heap=[]
                for c,v in cur.items():
                    f=visits[0][0];cc=closure(f,c)
                    z=(0,f,cc)
                    if v<D.get(z,INF):D[z]=v;heappush(heap,(v,*z))
                term={}
                while heap:
                    v,vi,f,c=heappop(heap)
                    if D[vi,f,c]!=v:continue
                    cand=[]
                    if f==visits[vi][1]:
                        if vi==len(visits)-1:term[c]=min(term.get(c,INF),v)
                        else:
                            g=visits[vi+1][0];cc=closure(g,c)
                            cand.append((v,vi+1,g,cc))
                    for d in (-1,1):
                        g=(f+d)%(2*self.n)
                        if g in block:cand.append((v+1,vi,g,closure(g,c)))
                    for vv,ii,g,cc in cand:
                        z=(ii,g,cc)
                        if vv<D.get(z,INF):D[z]=vv;heappush(heap,(vv,*z))
                cur=term
            cur={c:v for c,v in cur.items() if all(c[i]==q for i,q in reqs[j])}
            if not cur:return INF
        return cur.get(A.m,INF)

    def evaluate_skeleton(self,anchors,choices):
        v=sum(1 for e,*_ in anchors if e<0)+sum(g for g,_ in choices)
        seq={k:[[] for _ in choices] for k in self.local_traces}
        for j,(_,visits) in enumerate(choices):
            for k,a,b in visits:seq[k][j].append((a,b))
        events=tuple(e for e,*_ in anchors)+(-1,)
        for k,x in seq.items():
            v+=self.local_separator_opt(k,tuple(tuple(z) for z in x),events)
            if v==INF:break
        return v

    def solve_explicit(self,t):
        best=INF;count=0
        for anchors in self.anchors(t):
            phases=self.endpoints(anchors)
            for choices in product(*(self.phases(s,e) for s,e in phases)):
                count+=1
                v=self.evaluate_skeleton(anchors,choices)
                best=min(best,v)
        return best,count

    @lru_cache(None)
    def descriptor2(self,s,e,dir,node,lstat,rstat):
        """Local phase descriptor from relative positions of BOTH extrema."""
        a,b=self.at[s],self.at[e];k=len(self.blocks)
        Lrange=range(0,min(a,b)+1);Rrange=range(max(a,b),k)
        def candidates(values,stat):
            if stat is None:
                assert len(values)==1
                return list(values)
            return [x for x in values if (x>node)-(x<node)==stat]
        ls=candidates(Lrange,lstat);rs=candidates(Rrange,rstat)
        if not ls or not rs:return None
        def calc(l,r):
            if dir==1:seq=concatenate([path_range(a,l),path_range(l,r),path_range(r,b)])
            else:seq=concatenate([path_range(a,r),path_range(r,l),path_range(l,b)])
            block=self.blocks[node];visits=[]
            for j,z in enumerate(seq):
                if z==node:
                    entry=s if j==0 else block[0] if seq[j-1]<z else block[-1]
                    exit=e if j==len(seq)-1 else block[-1] if z<seq[j+1] else block[0]
                    if self.mask[node]:visits.append((entry,exit))
                    else:assert entry==exit
            crosses=sum({x,y}=={node,node+1} for x,y in zip(seq,seq[1:]))
            return tuple(visits),crosses
        v=calc(ls[0],rs[0])
        assert all(calc(l,r)==v for l in ls for r in rs)
        return v

    def solve_anchor_dp(self,anchors,dirs):
        phases=self.endpoints(anchors);k=len(self.blocks)
        var={}
        for j,(s,e) in enumerate(phases):
            a,b=self.at[s],self.at[e]
            if min(a,b)>0:var[j,0]=len(var)
            if max(a,b)<k-1:var[j,1]=len(var)
        full=(1<<len(var))-1
        D={0:0};count=0
        events=tuple(e for e,*_ in anchors)+(-1,)
        for node,block in enumerate(self.blocks):
            N={}
            for past,v in D.items():
                rem=full^past;here=rem
                while True:
                    count+=1
                    cross=0;phasevis=[];legal=True
                    for j,(s,e) in enumerate(phases):
                        def status(which):
                            if (j,which) not in var:return None
                            bit=1<<var[j,which]
                            return -1 if past&bit else 0 if here&bit else 1
                        desc=self.descriptor2(s,e,dirs[j],node,status(0),status(1))
                        if desc is None:legal=False;break
                        visits,x=desc;phasevis.append(visits);cross+=x
                    if legal:
                        vv=v
                        if self.mask[node]:vv+=self.local_separator_opt(node,tuple(phasevis),events)
                        if node+1<k:vv+=cross*(self.pos[self.blocks[node+1][0]]-self.pos[block[-1]])
                        nxt=past|here
                        if vv<N.get(nxt,INF):N[nxt]=vv
                    if here==0:break
                    here=(here-1)&rem
            D=N
        return D.get(full,INF)+sum(1 for e,*_ in anchors if e<0),count

    def solve_dp(self,t):
        best=INF;count=0
        for anchors in self.anchors(t):
            phases=self.endpoints(anchors)
            options=[]
            for s,e in phases:
                a,b=self.at[s],self.at[e]
                options.append((1,) if a<b else (-1,) if a>b else (1,-1))
            for dirs in product(*options):
                v,n=self.solve_anchor_dp(anchors,dirs)
                best=min(best,v);count+=n
        return best,count

def main():
    fixtures=[
      (5,(0,1,2,3,4),0,0,0,{0,2},1),
      (6,(0,1,2,3,4,5,2),1,8,0,{0,3},1),
      (5,(1,2,1,3,4,0),3,9,0,{0,2},1),
      (6,(0,1,2,3,4,5),0,7,4,{2},2),
    ]
    cases=explicit=trans=0
    for n,tr,s,e,seam,B,T in fixtures:
        Native(n)
        A=Separator(n,tr,s,e,seam,B)
        oracle=brute_cut(n,tr,s,e,seam,T)
        vals=[]
        for t in range(T+1):
            x,nx=A.solve_explicit(t)
            y,ny=A.solve_dp(t)
            assert x==y==oracle[t],(n,tr,s,e,seam,B,t,x,y,oracle[t])
            vals.append(x);cases+=1;explicit+=nx;trans+=ny
        print(f"n={n}, B={sorted(B)}, active_seam={seam//2}, trace={tr}, exact movement={vals}")
    print(f"PASS {cases} separator-crossing controls; {explicit} explicit skeletons, {trans} DP transitions")
    print("ALL SEPARATOR EVENT CONTROLS PASSED")
if __name__=="__main__":main()

