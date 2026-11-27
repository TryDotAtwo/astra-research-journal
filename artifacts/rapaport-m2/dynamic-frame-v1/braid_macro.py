"""One Coxeter braid, then exact commutation-class scheduling in a larger local context."""
from commutation_macro import exact
from two_swap_macro import shift,bridge
from universal_windows import literal
import csv,hashlib
from pathlib import Path
from random import Random
p=Path('official-2481137/submission.csv')
assert hashlib.sha256(p.read_bytes()).hexdigest()=='319478849a9cb013492756d9f3e8bf7288ac152a6733ce83789274206611bed8'
R=Random(2332);total=tried=rows=hits=useful=gain=0;out=[]
for row in csv.DictReader(p.open()):
    i=int(row['id'])
    if not 2201<=i<=2264:continue
    rows+=1;w=row['solution'].replace('.','')
    state=tuple(map(int,row['permutation'].split(',')));n=len(state)
    z=0;trace=[];sw=[];frame=[0]
    for k,c in enumerate(w):
        if c=='S':trace.append(z//2);sw.append(k)
        else:z=shift(z,c,n)
        frame.append(z)
    options=[j for j,(a,b,c) in enumerate(zip(trace,trace[1:],trace[2:]))
             if a==c and (a-b)%n in (1,n-1)]
    total+=len(options);best=(0,0,0,'')
    for j in R.sample(options,min(16,len(options))):
        l=max(0,j-3);r=min(len(trace),j+6)
        begin=sw[l-1]+1 if l else 0
        end=sw[r] if r<len(sw) else len(w)
        old=w[begin:end];ph=0;local=[]
        for c in old:
            if c=='S':local.append(ph//2)
            else:ph=shift(ph,c,n)
        a,b,c=local[j-l:j-l+3]
        assert a==c and (a-b)%n in (1,n-1)
        local[j-l:j-l+3]=[b,a,b]
        phases=tuple(2*t for t in local)
        alternate=''.join(bridge(a,b,n)+'S' for a,b in zip((0,)+phases,phases))+bridge(phases[-1],ph,n)
        alt,_=exact(alternate,n)
        assert literal(alt,n)==literal(old,n)
        tried+=1
        d=len(old)-len(alt)
        if d>0:
            hits+=1
            best=max(best,(d,begin,end,alt))
    d,a,b,v=best
    if d:
        u=w[:a]+v+w[b:]
        assert tuple(state[j] for j in literal(u,n))==tuple(range(n))
        useful+=1;gain+=d;out.append((i,a,b,d,v))
print('RESULT rows',rows,'direct_braids',total,'checked',tried,'hits',hits,'winning_rows',useful,'gain',gain)
Path('official-2481137/braid-winners.txt').write_text(repr(out)+'\n')
