"""Filter long incumbent windows by per-frame movement, transposition and displacement bounds."""
import csv,hashlib,json
from pathlib import Path
from random import Random
from time import perf_counter
from collections import Counter
from frame_change_screen import rank
from two_swap_macro import dist
from variable_swap_exact import analyze
from universal_windows import cycle_key

def analyze_frame(w,n):
    _,cur=analyze(w,n);p=cycle_key(w,n)
    counts=Counter();min_lb=len(w)+2*n
    for j in range(2*n):
        if j==cur:continue
        s,k=(-1,(j//2+1)%n) if j&1 else (1,j//2)
        a=[p[s*(i-k)%n] for i in range(n)]
        r=rank(a);d=dist(0,j,n)
        below_rank=d+r<len(w);counts['frames']+=1;counts['rank_pass']+=below_rank
        raw=sum(min((x-i)%n,(i-x)%n) for i,x in enumerate(a))
        x=max(r,(raw+1)//2);lb=d+x+(r-x)%2
        min_lb=min(min_lb,lb)
        counts['joint_pass']+=lb<len(w)
    return counts,min_lb

if __name__=='__main__':
    p=Path('official-2481137/submission.csv')
    assert hashlib.sha256(p.read_bytes()).hexdigest()=='319478849a9cb013492756d9f3e8bf7288ac152a6733ce83789274206611bed8'
    R=Random(2349);C=Counter();f=[];start=perf_counter()
    for row in csv.DictReader(p.open()):
        i=int(row['id'])
        if not 2233<=i<=2264:continue
        w=row['solution'].replace('.','');n=len(row['permutation'].split(','))
        C['rows']+=1
        for W in (64,128,256):
            for a in R.sample(range(len(w)-W+1),2):
                k,m=analyze_frame(w[a:a+W],n);C.update(k)
                C['windows']+=1;C['windows_no_alt']+=not k['joint_pass']
                if k['joint_pass']:f.append((i,a,W,k['joint_pass'],m))
    print('RESULT',dict(C),'seconds',round(perf_counter()-start,3),flush=True)
    print('by width',dict(Counter(W for _,_,W,_,_ in f)),'sample',f[:8])
    Path('official-2481137/large-frame-screen.json').write_text(json.dumps(f)+'\n')
