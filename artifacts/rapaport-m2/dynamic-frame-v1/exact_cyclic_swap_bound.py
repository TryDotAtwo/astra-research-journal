"""Exact cyclic-adjacent swap length after selecting a balanced displacement lift."""
from balanced_winding import *
def exact_swap(a):
    n=len(a)
    d=[(v-i)%n for i,v in enumerate(a)]
    q,rem=divmod(sum(d),n);assert rem==0
    for i in sorted(range(n),key=d.__getitem__,reverse=True)[:q]:d[i]-=n
    assert sum(d)==0 and max(d)-min(d)<=n
    y=[i+v for i,v in enumerate(d)]
    return sum(abs((b-a)//n) for i,a in enumerate(y) for b in y[i+1:])

def test():
    checked=0
    for n in range(4,9):
        init=tuple(range(n));todo=deque([init]);D={init:0}
        while todo:
            a=todo.popleft();d=D[a];assert exact_swap(a)==d,(n,a,exact_swap(a),d)
            checked+=1
            for u in range(n):
                v=(u+1)%n;b=list(a);b[u],b[v]=b[v],b[u];b=tuple(b)
                if b not in D:D[b]=d+1;todo.append(b)
    return checked

def run_exact():
    source=Path('official-2481103/release-2481103.csv')
    base=Path('official-2481137/submission.csv')
    assert hashlib.sha256(source.read_bytes()).hexdigest()=='2ab39ba5b51d330a72ae7748d6700defb19c321f1b1532033d52df8f42cb40bb'
    assert hashlib.sha256(base.read_bytes()).hexdigest()=='319478849a9cb013492756d9f3e8bf7288ac152a6733ce83789274206611bed8'
    old={int(r['id']):r['solution'].replace('.','') for r in csv.DictReader(base.open())}
    R=Random(2349);C=Counter()
    for row in csv.DictReader(source.open()):
        i=int(row['id'])
        if not 2233<=i<=2264:continue
        w=row['solution'].replace('.','');n=len(row['permutation'].split(','))
        for W in (64,128,256):
            for at in R.sample(range(len(old[i])-W+1),2):
                src=w[at:at+W];_,cur=analyze(src,n);p=cycle_key(src,n);C['windows']+=1
                for j in range(2*n):
                    a=get_a(p,j);d=dist(0,j,n);r=rounded(a)
                    if d+r>=W:continue
                    c=exact_swap(a);assert c>=r;k='same' if j==cur else 'alt'
                    C[k+'_checked']+=1;C[k+'_gain']+=c>r;C[k+'_reject']+=d+c>=W
                    if k=='same':assert c<=src.count('S')
    print('RESULT',test(),dict(C),flush=True)
if __name__=='__main__':run_exact()
