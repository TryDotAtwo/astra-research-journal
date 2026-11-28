from dataclasses import replace
from fractions import Fraction as Q
from math import ceil
from ledger_author import NEW,verify
import json,sys
def horizons(p):
 h=2*p.side
 b=Q(33,32*p.grids[-1])
 n=ceil(9+32*b/p.side+16/p.side+16*b/p.side**2)
 tau=Q(1,400*n);theta=Q(1,32*n);s=Q(14,3)*n+16;c=1-Q(1,8*n)/h
 return {u:str(t*2**74) for u,t in {'receiver':(4*n*theta)**4*c**4/(128*n**3*(h+theta)*(1+theta/h)), 'winding':s*tau**3/3, 'discrepancy':p.discrepancy**3/12}.items()}
v=json.loads(open(sys.argv[1] if len(sys.argv)>1 else 'propose-ledger.jsonl').readline())
p=replace(NEW,gap_units=134,grids=tuple(v['grids']),discrepancy=Q(v['eta']),high_load=Q(v['high_load']),side=Q(v['side']),rank_cap=Q(v['rank_cap']))
print(json.dumps({'fixed_ceilings':horizons(NEW),'nearby_ceilings':horizons(p),'resolved':{'old_charge':str(NEW.cell_charge),'k':134}}),flush=True)
L,R=4000,6000;best=None
while L<=R:
 m=(L+R)//2
 try: x=verify(replace(p,cell_charge=Q(m,1000)))
 except AssertionError: R=m-1
 else: best=x;L=m+1
print(json.dumps({'hypothetical_only':best,'next_milli_fails':L if best else None,'parameters':v}),flush=True)
