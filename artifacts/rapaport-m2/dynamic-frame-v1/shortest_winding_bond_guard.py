"""A cursor lower bound conditioned on using the exact swap-only minimum."""
from exact_cyclic_swap_bound import *
def required(a):
    n=len(a);d=[(z-i)%n for i,z in enumerate(a)];q=sum(d)//n
    if not q:return 0
    level=sorted(d,reverse=True)[q-1]; k=q-sum(x>level for x in d)
    must=0
    for b in range(n):
        fixed=ties=0
        for i,x in enumerate(d):
            if (b-i)%n>=x:continue
            if x<level:fixed+=1
            elif x==level:ties+=1
        if fixed+max(0,ties-k)>0:must|=1<<b
    return must

def minimum_travel(n,t,mask):
    N=2*n;distance=dist(0,t,n)
    if not mask:return distance
    # N is conservative in the all-phase-edge branch.
    best=N
    for left in range(N):
        this_t=(t+left)%N;sep=abs(left-this_t);low=max(left,this_t);seen=0
        for ell in range(min(N-1,(best+sep-1)//2)+1):
            seen|=1<<(((ell-left)%N)//2)
            if ell>=low and seen&mask==mask:
                best=min(best,2*ell-sep)
                break
    return best

def bound(a,t,s=None):
    if s is None:s=exact_swap(a)
    move=dist(0,t,len(a))
    lower=minimum_travel(len(a),t,required(a))
    return min(s+lower,s+2+move)

def controls():
    C=Counter()
    for n in range(4,7):
        root=(tuple(range(n)),0);q=deque([root]);seen={root:0};cache={}
        while q:
            p,t=q.popleft();d=seen[p,t]
            if p not in cache:cache[p]=exact_swap(p),required(p)
            s,m=cache[p];earlier=s+dist(0,t,n)
            here=min(s+minimum_travel(n,t,m),earlier+2)
            assert earlier<=here<=d,(n,p,t,earlier,here,d)
            C['checked']+=1;C['tightened']+=here>earlier
            u=t//2;v=(u+1)%n;pp=list(p);pp[u],pp[v]=pp[v],pp[u]
            for z in ((p,(t-1)%(2*n)),(p,(t+1)%(2*n)),(tuple(pp),t)):
                if z not in seen:seen[z]=d+1;q.append(z)
    return C

def run():
    d=Path('official-2481103/release-2481103.csv');b=Path('official-2481137/submission.csv')
    assert hashlib.sha256(d.read_bytes()).hexdigest()=='2ab39ba5b51d330a72ae7748d6700defb19c321f1b1532033d52df8f42cb40bb'
    assert hashlib.sha256(b.read_bytes()).hexdigest()=='319478849a9cb013492756d9f3e8bf7288ac152a6733ce83789274206611bed8'
    old={int(r['id']):r['solution'].replace('.','') for r in csv.DictReader(b.open())};R=Random(2349);C=Counter()
    for row in csv.DictReader(d.open()):
        i=int(row['id'])
        if not 2233<=i<=2264:continue
        w=row['solution'].replace('.','');n=len(row['permutation'].split(','))
        for W in (64,128,256):
            for at in R.sample(range(len(old[i])-W+1),2):
                x=w[at:at+W];_,cur=analyze(x,n);p=cycle_key(x,n);C['windows']+=1
                for j in range(2*n):
                    a=get_a(p,j);move=dist(0,j,n)
                    if move+rounded(a)>=W:continue
                    s=exact_swap(a)
                    if move+s>=W:continue
                    k='same' if j==cur else 'alt';u=bound(a,j,s)
                    C[k+'_checked']+=1;C[k+'_tightened']+=u>move+s;C[k+'_reject']+=u>=W
    print('RESULT',dict(controls()),dict(C),flush=True)
if __name__=='__main__':run()
