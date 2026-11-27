"""Named-label Rapaport M2 frame-parity guard. Coordinates are in C-cycle order."""
from math import inf

def profile(p,s):
    n=len(p);m=n//2;dd=[0]*(n+1);cur=0
    def add(k,l,a):
        k%=n; end=k+l;dd[k]+=a
        if end<=n:dd[end]-=a
        else:dd[n]-=a;dd[0]+=a;dd[end-n]-=a
    for v,x in enumerate(p):
        d=(x-s*v)%n;cur+=min(d,n-d)
        add(d,m,1);add(d+m+n%2,m,-1)
    ret=[];inc=0
    for k in range(n):
        ret.append(cur);inc+=dd[k];cur+=inc
    return ret

def parity(p):
    seen=[False]*len(p); cycles=0
    for i in range(len(p)):
        if not seen[i]:
            cycles+=1
            while not seen[i]:seen[i]=True;i=p[i]
    return (len(p)-cycles)&1

def ring(s,k,n):
    return (2*(-k%n) if s==1 else 2*((k-1)%n)+1)

def signs(n):
    out=[0]*(2*n);layer=((n//2)&1,((n-1)//2)&1)
    for j in range(1,2*n):out[j]=out[j-1]^layer[(j-1)&1]
    return out

def static(p):
    n=len(p);par=parity(p);sg=signs(n);ans=inf
    for s in (1,-1):
        for k,S in enumerate(profile(p,s)):
            z=ring(s,k,n);e=par^sg[z]
            ans=min(ans,2*min(z,2*n-z)+S+(2*e-S)%4)
    return ans//2

class Tree:
    def __init__(self,leaves):
        self.n=len(leaves);self.a=[None]*(4*self.n)
        self.lzS=[0]*(4*self.n);self.lzD=[0]*(4*self.n)
        def build(i,l,r):
            if r-l==1:
                S,d,sg=leaves[l];v=[inf]*8;v[4*sg+S%4]=2*d+S;self.a[i]=v;return
            m=(l+r)//2;build(i*2,l,m);build(i*2+1,m,r);self.pull(i)
        build(1,0,self.n)
    def pull(self,i):
        self.a[i]=list(map(min,self.a[i*2],self.a[i*2+1]))
    def step(self,i,dS,dD):
        delta=dS+2*dD
        if dS%4:
            old=self.a[i];m=dS%4
            self.a[i]=[old[(j&4)+((j-m)&3)]+delta for j in range(8)]
        else:self.a[i]=[x+delta for x in self.a[i]]
        self.lzS[i]+=dS;self.lzD[i]+=dD
    def interval(self,k,L,dS=0,dD=0):
        if not L:return
        k%=self.n
        def add(i,l,r,a,b):
            if a<=l and r<=b:self.step(i,dS,dD);return
            if self.lzS[i] or self.lzD[i]:
                self.step(i*2,self.lzS[i],self.lzD[i]);self.step(i*2+1,self.lzS[i],self.lzD[i])
                self.lzS[i]=self.lzD[i]=0
            m=(l+r)//2
            if a<m:add(i*2,l,m,a,b)
            if b>m:add(i*2+1,m,r,a,b)
            self.pull(i)
        add(1,0,self.n,k,min(self.n,k+L))
        if k+L>self.n:add(1,0,self.n,0,k+L-self.n)

class Guard:
    def __init__(self,p):
        self.n=n=len(p);self.a=list(p);self.par=parity(p);self.c=(1,0)
        sg=signs(n);self.ts={}
        for s in (1,-1):
            P=profile(p,s);leaves=[]
            for k,S in enumerate(P):
                j=ring(s,k,n);leaves.append((S,min(j,2*n-j),sg[j]))
            self.ts[s]=Tree(leaves)
    def value(self):
        return min(v+(2*(self.par^(j>>2))-(j&3))%4
                   for t in self.ts.values() for j,v in enumerate(t.a[1]))//2
    def move(self,g):
        n=self.n;s,k=self.c
        if g in ('E','O'):
            old=ring(s,-s*k,n)
            news,newk=-s,(k+s*(g=='E'))%n
            new=ring(news,-news*newk,n)
            start=old+1 if (new-old)%(2*n)==1 else old-n
            assert (new-old)%(2*n) in (1,2*n-1)
            for t,tree in self.ts.items():
                b=int(t==-1); j=start+((b-start)&1); length=(start+n-1-j)//2+1
                z=(j-b)//2
                k0=-z-length+1 if t==1 else z+1
                tree.interval(0,n,dD=1);tree.interval(k0,length,dD=-2)
            self.c=news,newk
        else:
            assert g=='X'
            i=k if s==1 else (k-1)%n;l=(i+1)%n;x,y=self.a[i],self.a[l];m=n//2
            def term(tree,a,sign):
                tree.interval(a-m+1,m,dS=sign)
                tree.interval(a-(n-1),m,dS=-sign)
            term(self.ts[1],y-i-1,1);term(self.ts[1],x-i-1,-1)
            term(self.ts[-1],x+i,1);term(self.ts[-1],y+i,-1)
            self.a[i],self.a[l]=y,x;self.par^=1
