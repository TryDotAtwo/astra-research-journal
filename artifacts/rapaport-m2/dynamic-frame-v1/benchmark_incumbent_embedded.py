import csv,hashlib,json,sys
from collections import Counter
from pathlib import Path
from time import perf_counter
from universal_windows import compile_table,rewrite_word,literal
p=Path('official-2481137/submission.csv')
expected='319478849a9cb013492756d9f3e8bf7288ac152a6733ce83789274206611bed8'
if hashlib.sha256(p.read_bytes()).hexdigest()!=expected:raise ValueError('unexpected incumbent bytes')
W=int(sys.argv[1]) if len(sys.argv)>1 else 10
compiled,_=compile_table(W)
hist={}; R=[]; elapsed=perf_counter()
with p.open(newline='') as f:
 for j,row in enumerate(csv.DictReader(f)):
    assert int(row['id'])==j
    s=tuple(map(int,row['permutation'].split(',')));n=len(s);goal=tuple(range(n))
    assert sorted(s)==list(goal)
    toks=row['solution'].split('.') if row['solution'] else []
    assert all(t in ('I','K','S') for t in toks)
    w=''.join(toks)
    assert tuple(s[i] for i in literal(w,n))==goal
    u=w
    rounds=0
    if n>=W+3:
      while True:
        v=rewrite_word(u,n,W,compiled)
        if len(v)==len(u):assert v==u;break
        u=v;rounds+=1
    assert len(u)<=len(w) and tuple(s[i] for i in literal(u,n))==goal
    R.append((j,n,len(w),len(u),rounds,u))
    h=hist.setdefault(n,Counter());h.update({'rows':1,'old':len(w),'new':len(u),'better':len(u)<len(w),'saved':len(w)-len(u)})
    if j%250==249:print('processed',j+1,'improved',sum(a>b for _,_,a,b,_,_ in R),'saved',sum(a-b for _,_,a,b,_,_ in R),'elapsed',round(perf_counter()-elapsed,2),flush=True)
assert len(R)==2401 and sum(a for _,_,a,_,_,_ in R)==2481137
print('RESULT',json.dumps({'W':W,'total':len(R),'eligible':sum(n>=W+3 for _,n,_,_,_,_ in R),'new':sum(b for _,_,_,b,_,_ in R),'old':sum(a for _,_,a,_,_,_ in R),'improved':sum(a>b for _,_,a,b,_,_ in R),'saved':sum(a-b for _,_,a,b,_,_ in R),'hist':hist,'seconds':round(perf_counter()-elapsed,3)}),flush=True)
with (p.parent/f'candidate-W{W}.csv').open('w',newline='') as f:
 w=csv.writer(f,lineterminator='\n');w.writerow(['id','solution']);w.writerows((j,'.'.join(r)) for j,_,_,_,_,r in R)
