#!/usr/bin/env python3
"""Exact fixed-trace Rapaport M2 cursor checker. Standard library only."""
from collections import deque
from itertools import product
from heapq import heappop, heappush
from bisect import bisect_right
import argparse

INF = float("inf")

def compose(p, q):
    return tuple(p[x] for x in q)

def inverse(p):
    out = [0] * len(p)
    for i, x in enumerate(p):
        out[x] = i
    return tuple(out)

class Native:
    def __init__(self, n):
        assert n >= 3
        self.n = n
        self.identity = tuple(range(n))
        I, K, S = [list(self.identity) for _ in range(3)]
        for i in range(0, n-1, 2):
            I[i], I[i+1] = I[i+1], I[i]
        for i in range(1, n-1, 2):
            K[i], K[i+1] = K[i+1], K[i]
        S[0], S[1] = S[1], S[0]
        self.gen = dict(I=tuple(I), K=tuple(K), S=tuple(S))
        r = compose(I, K)
        ring, x = [], 0
        for _ in range(n):
            ring.append(x)
            x = r[x]
        assert x == 0 and len(set(ring)) == n
        self.ring = tuple(ring)
        self.phi = inverse(ring)
        self.frame = [self.identity]
        for f in range(2*n):
            self.frame.append(compose(self.frame[-1], self.gen[self.move(f, 1)]))
        assert self.frame.pop() == self.identity
        assert len(set(self.frame)) == 2*n
        # Independent symbolic-coordinate and literal-conjugation checks.
        for j in range(n):
            assert self.phi[I[ring[j]]] == (1-j) % n
            assert self.phi[K[ring[j]]] == (-j) % n
        for f in range(2*n):
            for d in (-1, 1):
                assert compose(self.frame[f], self.gen[self.move(f, d)]) == self.frame[(f+d) % (2*n)]
            assert self.exposure(self.frame[f]) == f // 2

    @staticmethod
    def move(f, d):
        assert d in (-1, 1)
        return "I" if (f + (d == -1)) % 2 == 0 else "K"

    def exposure(self, h):
        t = compose(compose(h, self.gen["S"]), inverse(h))
        a, b = [self.phi[j] for j in range(self.n) if t[j] != j]
        assert (a+1) % self.n == b or (b+1) % self.n == a
        return a if (a+1) % self.n == b else b

    def replay(self, word):
        p = self.identity
        for g in word:
            p = compose(p, self.gen[g])
        return p

    def extract(self, word):
        h, trace = self.identity, []
        for g in word:
            if g == "S":
                trace.append(self.exposure(h))
            else:
                h = compose(h, self.gen[g])
        return tuple(trace), self.frame.index(h)

    def make_control(self):
        """Literal route covering repeated swaps, both wrap exposures, and end-frame."""
        visits = [0, 8, 4, 2*self.n-2, 2, 2*self.n-1, 6]
        final = self.n+1
        f, out = 0, []
        for j, dest in enumerate(visits + [final]):
            while f != dest:
                out.append(self.move(f, 1))
                f = (f+1) % (2*self.n)
            if j < len(visits):
                out.append("S")
        return "".join(out)

class TraceSpace:
    def __init__(self, n, physical):
        assert n >= 3 and all(0 <= i < n for i in physical)
        self.n = n
        self.physical = tuple(physical)
        m_phys = [0] * n
        for i in physical: m_phys[i] += 1
        self.cut = min(range(n), key=lambda i:m_phys[i])
        self.trace = tuple((i-self.cut) % n for i in physical)
        self.m = tuple(m_phys[(i+self.cut)%n] for i in range(n))
        self.zero = (0,) * n
        self.total = len(physical)
        # Every event updates exactly the two touching pair projections.
        proj = [[(0, 0)] for _ in range(n)]
        th = [[] for _ in range(n)]
        c = [0]*n
        for i in self.trace:
            prev, nxt = (i-1)%n, (i+1)%n
            th[i].append((c[prev], c[nxt]))
            c[i] += 1
            proj[i].append((c[i],c[nxt]))
            proj[prev].append((c[prev],c[i]))
        self.th = th
        self.L, self.U, self.Ucol = [], [], []
        for i, path in enumerate(proj):
            L = [None]*(self.m[i]+1)
            U = [None]*(self.m[i]+1)
            Ucol = [None]*(self.m[(i+1)%n]+1)
            for a,b in path:
                if L[a] is None:
                    L[a] = b
                U[a] = b
                Ucol[b] = a
            assert all(x is not None for x in L+U+Ucol)
            assert sum(u-l+1 for l,u in zip(L,U)) == len(path)
            self.L.append(L)
            self.U.append(U)
            self.Ucol.append(Ucol)
        self.Q = []
        self.offset = [0]
        for a in range(self.m[0]+1):
            Q = [None]*n
            vals = [int(self.pair(n-1,x,a)) for x in range(self.m[-1]+1)]
            Q[n-1] = self.prefix(vals)
            for i in range(n-2,-1,-1):
                vals = [Q[i+1][u+1]-Q[i+1][l] for l,u in zip(self.L[i],self.U[i])]
                Q[i] = self.prefix(vals)
            self.offset.append(self.offset[-1]+Q[0][a+1]-Q[0][a])
            self.Q.append(Q)
        self.J = self.offset[-1]

    @staticmethod
    def prefix(vals):
        p = [0]
        for v in vals:
            p.append(p[-1]+v)
        return p

    def pair(self, i, a, b):
        return 0 <= a <= self.m[i] and self.L[i][a] <= b <= self.U[i][a]

    def valid(self,c):
        return len(c)==self.n and all(self.pair(i,c[i],c[(i+1)%self.n]) for i in range(self.n))

    def label(self,f):
        return (f//2-self.cut)%self.n

    def rank(self,c):
        assert self.valid(c)
        a = c[0]
        return self.offset[a] + sum(self.term(c,a,i) for i in range(1,self.n))

    def term(self,c,a,i):
        return self.Q[a][i][c[i]]-self.Q[a][i][self.L[i-1][c[i-1]]]

    def unrank(self,r):
        assert 0 <= r < self.J
        a = bisect_right(self.offset,r)-1
        r -= self.offset[a]
        c = [a]
        for i in range(1,self.n):
            L,U = self.L[i-1][c[-1]],self.U[i-1][c[-1]]
            base = self.Q[a][i][L]
            # least y with Q[y+1]-base > r; skips zero-volume blocks
            y = bisect_right(self.Q[a][i],base+r,L,U+2)-1
            assert L <= y <= U
            r -= self.Q[a][i][y]-base
            c.append(y)
        assert r==0
        return tuple(c)

    def can_up(self,c,i):
        k = c[i]
        if k==self.m[i]:
            return False
        l,r = self.th[i][k]
        return c[(i-1)%self.n]>=l and c[(i+1)%self.n]>=r

    def can_down(self,c,i):
        k = c[i]-1
        return k>=0 and self.pair((i-1)%self.n,c[(i-1)%self.n],k) and self.pair(i,k,c[(i+1)%self.n])

    @staticmethod
    def delta(c,i,k):
        return c[:i]+(c[i]+k,)+c[i+1:]

    def rank_delta(self,c,i,k,old_rank):
        """Two local terms if i != cut, assuming legal increment/decrement."""
        d = self.delta(c,i,k)
        assert self.valid(d)
        if i==0:
            return self.rank(d)
        affected = range(i,min(i+2,self.n))
        return old_rank + sum(self.term(d,c[0],j)-self.term(c,c[0],j) for j in affected)

    def verify_rank(self):
        for r in range(self.J):
            c = self.unrank(r)
            assert self.rank(c)==r
            for i in range(self.n):
                for k,ok in [(1,self.can_up(c,i)),(-1,self.can_down(c,i))]:
                    if ok:
                        d = self.delta(c,i,k)
                        assert self.rank_delta(c,i,k,r)==self.rank(d)
                        assert (self.rank(d)>r)==(k==1)
                f=2*((i+self.cut)%self.n)
                fast,k=self.closure(f,c)
                slow=c
                while self.can_up(slow,i):
                    slow=self.delta(slow,i,1)
                assert fast==slow
                assert self.rank_delta(c,i,k,r)==self.rank(fast)

    def closure(self,f,c):
        i=self.label(f)
        # Maximal legal value; both projections have interval fibres.
        hi=min(self.U[(i-1)%self.n][c[(i-1)%self.n]],self.Ucol[i][c[(i+1)%self.n]])
        k=hi-c[i]
        assert k>=0
        return self.delta(c,i,k),k

    def greedy_search(self,start):
        # Movement cost only. All trace events have fixed unit cost.
        c,k=self.closure(start,self.zero)
        root=(start,c)
        D={root:0}
        parent={root:(None,"S"*k)}
        q=deque([root])
        while q:
            f,c=q.popleft()
            for d in (-1,1):
                g=(f+d)%(2*self.n)
                cc,k=self.closure(g,c)
                key=(g,cc)
                if key not in D:
                    D[key]=D[f,c]+1
                    parent[key]=((f,c),Native.move(f,d)+"S"*k)
                    q.append(key)
        return D,parent

    def recover(self,parent,key):
        parts=[]
        while key is not None:
            key,w=parent[key]
            parts.append(w)
        return "".join(reversed(parts))

    def meet_zeta(self,forward,backward,reverse_space):
        """Dense min transform on ideals; no equality assumption."""
        assert self.cut==reverse_space.cut and self.m==reverse_space.m
        best=INF
        f_rows=[[] for _ in range(2*self.n)]
        b_rows=[[] for _ in range(2*self.n)]
        for (f,c),v in forward.items(): f_rows[f].append((c,v))
        for (f,d),v in backward.items(): b_rows[f].append((d,v))
        for f in range(2*self.n):
            if not f_rows[f] or not b_rows[f]: continue
            z=[INF]*self.J
            for d,v in b_rows[f]:
                x=tuple(m-i for m,i in zip(self.m,d))
                r=self.rank(x)
                z[r]=min(z[r],v)
            for r in range(self.J):
                c=self.unrank(r)
                for i in range(self.n):
                    if self.can_down(c,i):
                        rr=self.rank_delta(c,i,-1,r)
                        z[r]=min(z[r],z[rr])
            for c,v in f_rows[f]:
                best=min(best,v+z[self.rank(c)])
        return best

    def meet_sparse(self,forward,backward,reverse_space):
        """Sparse exact dominance transform flooded in source-cost order."""
        assert self.cut==reverse_space.cut and self.m==reverse_space.m
        best=INF
        for f in range(2*self.n):
            queries={c:v for (g,c),v in forward.items() if g==f}
            sources=sorted((v,tuple(m-i for m,i in zip(self.m,d)))
                           for (g,d),v in backward.items() if g==f)
            seen=set()
            for cost,x in sources:
                if not queries: break
                if x in seen: continue
                seen.add(x)
                stack=[x]
                while stack and queries:
                    c=stack.pop()
                    if c in queries:
                        best=min(best,cost+queries.pop(c))
                    for i in range(self.n):
                        if self.can_up(c,i):
                            d=self.delta(c,i,1)
                            if d not in seen:
                                seen.add(d)
                                stack.append(d)
        return best

def brute(n,trace,start):
    """Independent occurrence-bitset Dijkstra, tiny controls only."""
    m=len(trace)
    def dep(a,b):
        return (a-b)%n in (0,1,n-1)
    pre=[sum(1<<j for j,y in enumerate(trace[:k]) if dep(x,y)) for k,x in enumerate(trace)]
    J=sum(all(not (mask>>k&1) or mask&p==p for k,p in enumerate(pre)) for mask in range(1<<m))
    D={(start,0):0}
    q=[(0,start,0)]
    while q:
        v,f,mask=heappop(q)
        if D[f,mask]!=v: continue
        edges=[(v+1,(f+d)%(2*n),mask) for d in (-1,1)]
        edges.extend((v,f,mask|(1<<k)) for k,x in enumerate(trace)
                     if x==f//2 and not (mask>>k&1) and mask&pre[k]==pre[k])
        for vv,g,mm in edges:
            if vv<D.get((g,mm),INF):
                D[g,mm]=vv
                heappush(q,(vv,g,mm))
    return J,[D.get((f,(1<<m)-1),INF) for f in range(2*n)]

def check(n,trace,start,ends,rank=True):
    A=TraceSpace(n,trace)
    B=TraceSpace(n,trace[::-1])
    if rank: A.verify_rank()
    J,b=brute(n,trace,start)
    assert A.J==J==B.J
    D,P=A.greedy_search(start)
    for e in ends:
        R,_=B.greedy_search(e)
        assert D[e,A.m]==b[e]
        assert A.meet_zeta(D,R,B)==b[e]
        assert A.meet_sparse(D,R,B)==b[e]
    return A,D,P

def physical_control(n):
    N=Native(n)
    w=N.make_control()
    trace,e=N.extract(w)
    A,D,P=check(n,trace,0,[e])
    v=A.recover(P,(e,A.m))
    assert len(v)==len(trace)+D[e,A.m] and len(v)<=len(w)
    assert N.replay(w)==N.replay(v)
    tt,ee=N.extract(v)
    assert e==ee and len(tt)==len(trace)
    # A direct pair-projection comparison, independent of the rank transform.
    for i in range(n):
        assert tuple(x for x in trace if x in (i,(i+1)%n)) == tuple(x for x in tt if x in (i,(i+1)%n))
    print(f"n={n} ring={list(N.ring)} frames={2*n} trace={list(trace)} final_frame={e} J={A.J}")
    print(f"  input={w} ({len(w)} native letters)")
    print(f"  output={v} ({len(v)} native letters), reached={len(D)}, product={list(N.replay(v))}")

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--full",action="store_true",help="also replay all 781 length<=4 n=5 traces, every terminal frame")
    args=p.parse_args()
    for n in (8,9): physical_control(n)
    # Nonzero cut count and cyclic boundary case.
    check(5,(0,1,2,3,4,0,2),0,range(10))
    if args.full:
        Native(5)
        cases=joins=0
        for m in range(5):
            for tr in product(range(5),repeat=m):
                check(5,tr,0,range(10))
                cases+=1
                joins+=10
        print(f"All {cases} traces and {joins} terminal-frame cases passed.")
    print("ALL REPLAY CHECKS PASSED")

if __name__=="__main__":
    main()

