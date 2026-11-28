from dataclasses import replace
from fractions import Fraction as Q
import json, hashlib
from pathlib import Path
from ledger_author import NEW, verify
p=Path('ledger_author.py').read_bytes()
print(json.dumps({'source_script_sha':hashlib.sha256(p).hexdigest()}),flush=True)
for charge in (Q(6), Q(6)-Q(1,10**6)):
    lo=128
    hi=int(NEW.discrepancy**3 * 2**74 / 12)
    good=verify(replace(NEW,gap_units=lo,cell_charge=charge))
    assert good['surplus_lower_1e8']>50000
    while lo<hi:
        k=(lo+hi+1)//2
        try:
            v=verify(replace(NEW,gap_units=k,cell_charge=charge))
        except AssertionError as e:
            print(json.dumps({'charge':str(charge),'k':k,'status':'certificate rejected','detail':str(e)}),flush=True)
            hi=k-1
        else:
            good=v
            lo=k
            print(json.dumps({'charge':str(charge),'k':k,'status':'certificate passed','margin':v['surplus_lower_1e8']}),flush=True)
    print(json.dumps({'best':lo,'charge':str(charge),'receipt':good}),flush=True)
