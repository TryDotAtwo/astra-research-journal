from dataclasses import replace
from fractions import Fraction as Q
from ledger_author import NEW,verify
import json
v=[(0,0,0,0),(1000,0,0,0),(1000,1000,1000,0),(1000,1000,1000,1000),(965,965,0,0),(1000,930,0,0),(1000,1000,70,0),(1000,1000,35,35)]
margins=[(1940+sum(x))**2-8*sum(t*t for t in x) for x in v]
assert min(margins)==40900
assert 3*(4+2*Q(70,1000)**2)<Q(347,100)**2
assert 2*(1+Q(70,1000)**2)<Q(3,2)**2
assert Q(1935,1000)+Q(70,1000)<3*Q(9,4)
floor=(Q(1935,1000)+Q(70,1000))**2/6-Q(9,4)*Q(70,1000)
assert floor>Q(1,2)
p=replace(NEW,gap_units=134,grids=(70,163,396,981,2414,5916,14551,36689,89394), discrepancy=Q(87981,200000000000),high_load=Q(1,10560),side=Q(1,65776),rank_cap=Q(101619,1000000),cell_charge=Q(594,100))
print(json.dumps({'vertices':v,'vertex_margins':margins,'active_floor':str(floor),'parameters':{k:str(t) for k,t in vars(p).items()},'exact_ledger':verify(p)},indent=2))
