"""Exact merged cursor search on a proper phase/bond interval."""
from collections import deque,Counter
from itertools import product
from random import Random
from phase_interval_screen import *
from tight_interval_completion import completion
from two_swap_macro import bridge
from universal_windows import literal

def solve(target,L,start,finish,bond,M,cap=None):
    """Minimum cursor moves over walks visiting both endpoints. None is infeasible."""
    def bound(x,mask):
        if mask==3:return abs(x-finish)
        if mask==1:return 2*L-x-finish
        if mask==2:return x+finish
        return 2*L-abs(x-finish)
    def layer(x):return (1 if x==0 else 0)|(2 if x==L else 0)
    def add(x,p):
        i=bond[x]
        if p[i]>p[i+1]:return p
        return p[:i]+(p[i+1],p[i])+p[i+2:]
    def leq(g):
        return all(all(x<=y for x,y in zip(sorted(target[:k]),sorted(g[:k]))) for k in range(1,len(g)))
    x0=(start,layer(start),add(start,tuple(range(len(target)))))
    Q=deque([(x0,0)]);prev={x0:None}; stats=Counter({'states':1})
    while Q:
        state,d=Q.popleft(); x,mask,p=state
        if x==finish and mask==3 and leq(p):
            w=[x]
            while (state:=prev[state]) is not None:w.append(state[0])
            return tuple(w[::-1]),stats
        for y in (x-1,x+1):
            if not 0<=y<=L:continue
            m=mask|layer(y)
            if d+1+bound(y,m)>M:continue
            z=(y,m,add(y,p));stats['transitions']+=1
            if z in prev:stats['merged']+=1;continue
            if cap and stats['states']>=cap:return 'UNKNOWN',stats
            prev[z]=state;stats['states']+=1;Q.append((z,d+1))
    return None,stats

def controls():
    R=Random(6138); total=0
    for L in range(1,9):
        b=[i//2 for i in range(L+1)]; n=max(b)+2
        for _ in range(80):
            s=R.randrange(L+1);t=R.randrange(L+1);M=2*L-abs(s-t)+2*R.randrange(3)
            p0=tuple(range(n));Q=deque([(p0,s,(1 if s==0 else 0)|(2 if s==L else 0),0)])
            seen=set(Q);accepted={}
            while Q:
                p,x,m,move=Q.popleft()
                if x==t and m==3:accepted[p]=min(accepted.get(p,M+1),move)
                k=b[x]; swapped=p[:k]+(p[k+1],p[k])+p[k+2:];nxt=[(swapped,x,m,move)]
                if move<M:
                    nxt.extend((p,y,m|(1 if y==0 else 0)|(2 if y==L else 0),move+1) for y in (x-1,x+1) if 0<=y<=L)
                for z in nxt:
                    if z not in seen:seen.add(z);Q.append(z)
            keys=list(accepted)
            for _ in range(5):
                p=R.choice(keys) if keys and R.random()<.5 else tuple(R.sample(range(n),n))
                got,_=solve(p,L,s,t,b,M)
                assert (len(got)-1 if got is not None else None)==accepted.get(p)
                if got is not None:assert completion(p,[b[x] for x in got]) is not None
                total+=1
    return total

def run():
    path=Path('official-2481137/submission.csv')
    assert hashlib.sha256(path.read_bytes()).hexdigest()=='319478849a9cb013492756d9f3e8bf7288ac152a6733ce83789274206611bed8'
    R=Random(2349);stat=Counter();wins=[]
    for row in csv.DictReader(path.open()):
        i=int(row['id'])
        if not 2233<=i<=2264:continue
        w=row['solution'].replace('.','');n=len(row['permutation'].split(','));N=2*n
        for W in (64,128,256):
            for at in R.sample(range(len(w)-W+1),2):
                if W!=64:continue
                stat['windows']+=1
                old=w[at:at+W]; _,j=analyze(old,n); a=get_a(cycle_key(old,n),j);B=W-1
                sl=lower_swap(a);r=B-sl
                for left in range(min(N-1,r)+1):
                    t=(j+left)%N;d=abs(left-t);first=(-left)//2
                    for L in range(max(left,t),min(N-1,(r+d)//2)+1):
                        m=2*L-d; count=(L-left)//2-first+1
                        need=inversion_cost(a,first,count)
                        if need is None or need<0 or not 4<=B-m-need<8:continue
                        stat['intervals']+=1
                        target=tuple((a[(first+k)%n]-first)%n for k in range(count+1))
                        b=[(z-left)//2-first for z in range(L+1)]
                        got,receipt=solve(target,L,left,t,b,B-need,cap=30000)
                        stat.update(receipt)
                        if got=='UNKNOWN':stat['unknown']+=1;continue
                        if got is None:stat['rejects']+=1;continue
                        take=set(completion(target,[b[x] for x in got]))
                        phase=[(x-left)%N for x in got]
                        word=''.join(('S' if k in take else '')+(bridge(phase[k],phase[k+1],n) if k+1<len(phase) else '') for k in range(len(phase)))
                        assert len(word)==len(got)-1+need and len(word)<W and literal(word,n)==literal(old,n)
                        p=tuple(map(int,row['permutation'].split(','))); full=w[:at]+word+w[at+W:]
                        assert tuple(p[x] for x in literal(full,n))==tuple(range(n))
                        stat['hits']+=1;wins.append((i,at,W,word))
    print('RESULT CONTROL',controls(),dict(stat),'wins',len(wins))
    Path('official-2481137/cursor-demazure-wins.json').write_text(json.dumps(wins)+'\n')
if __name__=='__main__':run()
