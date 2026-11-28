"""Zero-sum displacement lower bound for cyclic adjacent swaps."""
from collections import Counter,deque
from random import Random
from phase_interval_screen import *

def winding(a):
    n=len(a)
    ds=sorted((v-i)%n for i,v in enumerate(a))
    total=sum(ds);q,mod=divmod(total,n)
    assert mod==0
    # L1 = 2 times the positive displacement, since the lifts sum to zero.
    return sum(ds[:n-q])

def rounded(a):
    j=rank(a);v=max(j,winding(a))
    return v+(j-v)%2

def controls():
    stat=Counter();tight=None
    for n in range(4,9):
        init=tuple(range(n)); todo=deque([init]);d={init:0}
        while todo:
            a=todo.popleft();exact=d[a];before=lower_swap(a);after=rounded(a)
            assert before<=after<=exact
            stat['states']+=1
            if after>before:
                stat['strict']+=1
                if tight is None:tight=(n,a,before,after,exact)
            for u in range(n):
                v=(u+1)%n;b=list(a);b[u],b[v]=b[v],b[u];b=tuple(b)
                if b not in d:d[b]=exact+1;todo.append(b)
    return dict(stat),tight

def run():
    source=Path('official-2481103/release-2481103.csv')
    assert hashlib.sha256(source.read_bytes()).hexdigest()=='2ab39ba5b51d330a72ae7748d6700defb19c321f1b1532033d52df8f42cb40bb'
    base=Path('official-2481137/submission.csv')
    assert hashlib.sha256(base.read_bytes()).hexdigest()=='319478849a9cb013492756d9f3e8bf7288ac152a6733ce83789274206611bed8'
    old={int(r['id']):r['solution'].replace('.','') for r in csv.DictReader(base.open())}
    R=Random(2349);C=Counter()
    for row in csv.DictReader(source.open()):
        i=int(row['id'])
        if not 2233<=i<=2264:continue
        w=row['solution'].replace('.','');n=len(row['permutation'].split(','))
        for W in (64,128,256):
            for at in R.sample(range(len(old[i])-W+1),2):
                raw=w[at:at+W];_,cur=analyze(raw,n);p=cycle_key(raw,n)
                C['windows']+=1
                for j in range(2*n):
                    a=get_a(p,j);b=lower_swap(a);c=rounded(a);D=dist(0,j,n)
                    assert c>=b
                    C['frames']+=1
                    C['strict']+=c>b
                    C['max_gain']=max(C['max_gain'],c-b)
                    k='same' if j==cur else 'alternate'
                    if D+b<W:C[k+'_baseline_pass']+=1
                    if D+c<W:C[k+'_winding_pass']+=1
                    if D+b<W<=D+c:C[k+'_new_rejections']+=1
    print('RESULT',dict(C),controls(),flush=True)
if __name__=='__main__':run()
