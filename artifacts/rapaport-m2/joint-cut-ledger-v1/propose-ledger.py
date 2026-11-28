import itertools, math, json
from dataclasses import replace
from fractions import Fraction as Q
from pathlib import Path
from scipy.optimize import differential_evolution
from ledger_author import NEW, verify
s=Path('ledger_author.py').read_text()
a=s.index('def bounds_root('); b=s.index('def log_upper(',a)
s=s[:a]+'''def bounds_root(value, degree):
    r = value ** (1/degree)
    return r,r
'''+s[b:]
s=s.replace('from fractions import Fraction as Q','def Q(x, y=1): return x/y')
s=s.replace('        assert margin > Q(1, 2000), (i, float(margin))','        pass  # proposal stage only')
s=s.replace("Q(i, bins), Q(i+1, bins)","Q(2*i+1, 2*bins), Q(2*i+1, 2*bins)")
s=s.replace('    return dict(gap=str(z),','    return dict(min_margin=least, gap=str(z),')
ap={'__name__':'approx'};exec(compile(s,'proposal-only','exec'),ap)
base=NEW.grids
size=[(.93,1.07),(.76,1.2),(.90,1.14),(.91,1.07),(.94,1.07),(.96,1.1),(.9,1.1),(.90,1.12)]
def params(x,k):
    gr=list(round(b*x[0]) for b in base[:5])+list(round(b*y) for b,y in zip(base[5:],x[4:]))
    return replace(NEW,gap_units=k,grids=tuple(gr),discrepancy=Q(math.ceil((12*k/2**74)**(1/3)*1e12)+3,10**12),high_load=Q(1,round(10475*x[1])),side=Q(1,round(65226*x[2])),rank_cap=Q(round(101536*x[3]),10**6))
X=(1,)*8; best=None
for k in (134,135,136):
    def objective(x):
        p=params(x,k)
        h=2*float(p.side); b=33/(32*p.grids[-1]); side=float(p.side)
        n=math.ceil(9+32*b/side+16/side+16*b/side**2)
        wind_cap=((14/3)*n+16)*2**74/(3*(400*n)**3)
        if wind_cap<=k+1e-7:return 0.1+(k-wind_cap)*0.001
        try:
            v=ap['verify'](replace(p,discrepancy=float(p.discrepancy),high_load=float(p.high_load),side=float(p.side),rank_cap=float(p.rank_cap),cell_charge=float(p.cell_charge)),256)
            return -v['min_margin']
        except (AssertionError,ValueError,TypeError,ZeroDivisionError):return 1
    sol=differential_evolution(objective,size,seed=503+k,maxiter=160,popsize=9,polish=False,x0=X,tol=1e-5)
    X=tuple(sol.x); p=params(X,k)
    entry={'k':k,'proposal_margin':-sol.fun,'grids':p.grids,'eta':str(p.discrepancy),'high_load':str(p.high_load),'side':str(p.side),'rank_cap':str(p.rank_cap),'recovery':p.recovery,'incidence_reciprocal':p.incidence_reciprocal,'charge':str(p.cell_charge)}
    try:
        v=verify(p)
    except AssertionError as e:
        entry['status']='proposal rejected';entry['guard']=str(e)
    else:
        entry['status']='exact pass';entry['receipt']=v
        best=entry
    print(json.dumps(entry),flush=True)
    if k>134 and sol.fun>0.002:break
print(json.dumps({'best':best}),flush=True)
