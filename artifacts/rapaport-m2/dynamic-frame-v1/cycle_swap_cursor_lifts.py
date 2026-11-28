from exact_cyclic_swap_bound import exact_swap
from phase_interval_screen import *
from compile_alt_frame import schedule
from universal_windows import literal

def make_trace(a,finish,bias,rng,tiefree):
    n=len(a);target=[0]*n
    for i,v in enumerate(a):target[v]=i
    d=[(v-i)%n for i,v in enumerate(target)];q=sum(d)//n
    order=sorted(range(n),key=lambda i:(-d[i],rng.random() if tiefree else i))
    for i in order[:q]:d[i]-=n
    assert sum(d)==0 and max(d)-min(d)<=n
    p=list(range(n));pos=0; out=[]
    while any(d):
        opts=[]
        for b in range(n):
            c=(b+1)%n;u,v=p[b],p[c]
            if d[u]<=d[v]:continue
            for j in (2*b,2*b+1):
                cost=dist(pos,j,n)+bias*dist(j,finish,n)
                opts.append((cost,-abs(d[u]-d[v]),rng.random() if tiefree else 0,j,b,u,v))
        assert opts
        _,_,_,pos,b,u,v=min(opts)
        c=(b+1)%n;p[b],p[c]=p[c],p[b];d[u]-=1;d[v]+=1;out.append(b)
    assert p==list(a)
    return out

def run():
    src=Path('official-2481103/release-2481103.csv'); old=Path('official-2481137/submission.csv')
    assert hashlib.sha256(src.read_bytes()).hexdigest()=='2ab39ba5b51d330a72ae7748d6700defb19c321f1b1532033d52df8f42cb40bb'
    assert hashlib.sha256(old.read_bytes()).hexdigest()=='319478849a9cb013492756d9f3e8bf7288ac152a6733ce83789274206611bed8'
    prior={int(r['id']):r['solution'].replace('.','') for r in csv.DictReader(old.open())}
    rng=Random(2349);R=Random(83216);R2=Random(33);C=Counter();winners=[]
    cyc={1412,1464,1511,1535,1570,1616,1737,1808,1828,1841}
    for r in csv.DictReader(src.open()):
        row=int(r['id']);w=r['solution'].replace('.','');p=tuple(map(int,r['permutation'].split(','))); n=len(p)
        if 2233<=row<=2264:
            cases=[(W,at) for W in (64,128,256) for at in rng.sample(range(len(prior[row])-W+1),2)]
        elif row in cyc:
            cases=[(W,at) for W in (2*n+32,2*n+64) for at in R2.sample(range(len(w)-W+1),4)]
        else:continue
        family='n100' if n==100 else 'cyclic rows'
        for W,at in cases:
            s=w[at:at+W];_,j=analyze(s,n); a=get_a(cycle_key(s,n),j); q=exact_swap(a)
            C[family,'windows']+=1
            C[family,'swap_count_strict']+=q<s.count('S')
            traces=set()
            for bias in (0,.15,.35,.8):
                for pert in (False,True):
                    x=tuple(make_trace(a,j,bias,R,pert));assert len(x)==q;traces.add(x)
            C[family,'unique_schedules']+=len(traces)
            cost,tr=min((schedule(t,n,j),t) for t in traces)
            if cost>=W:continue
            alt=schedule(tr,n,j,True);assert len(alt)==cost and literal(alt,n)==literal(s,n)
            run=w[:at]+alt+w[at+W:];assert tuple(p[z] for z in literal(run,n))==tuple(range(n))
            C[family,'short_windows']+=1;winners.append((row,at,W,cost,alt))
    print('RESULT',dict(C),'winners',[(r,a,w,c) for r,a,w,c,_ in winners],flush=True)
    Path('official-2481103/minimum-swap-cursor-winners.json').write_text(json.dumps(winners)+'\n')
if __name__=='__main__':run()
