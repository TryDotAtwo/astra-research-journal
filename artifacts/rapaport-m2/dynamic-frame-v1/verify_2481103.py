"""Reconstruct the two room releases from checked data, not bundled code."""
import csv,io,json,hashlib
from pathlib import Path
from universal_windows import literal
old=Path('official-2481137/submission.csv')
d=Path('official-2481103')
base='319478849a9cb013492756d9f3e8bf7288ac152a6733ce83789274206611bed8'
middle='0f2b0c359ddf4b4c19f4ede77e16f0a26725a947035a504cadfb7e9dad4529ae'
final='2ab39ba5b51d330a72ae7748d6700defb19c321f1b1532033d52df8f42cb40bb'
digest=lambda b:hashlib.sha256(b).hexdigest()
assert digest(old.read_bytes())==base
rows=list(csv.DictReader(old.open())); ids={r['id']:r for r in rows}
def install(idx,before,after,new):
    r=ids[idx]; a=r['solution'].replace('.',''); b=new.replace('.','')
    n=len(r['permutation'].split(','));p=tuple(map(int,r['permutation'].split(',')))
    assert len(a)==int(before)>int(after)==len(b)
    assert literal(a,n)==literal(b,n) and tuple(p[z] for z in literal(b,n))==tuple(range(n))
    r['solution']='.'.join(b)
def save(name,sha):
    s=io.StringIO(newline='')
    w=csv.DictWriter(s,fieldnames=rows[0],lineterminator='\r\n');w.writeheader();w.writerows(rows)
    b=s.getvalue().encode(); h=digest(b); print(name,len(rows),sum(len(x['solution'].split('.')) for x in rows),h,flush=True)
    assert h==sha
    (d/name).write_bytes(b)
A=list(csv.DictReader((d/'naumov-replacements.csv').open()));assert {a['id'] for a in A}=={'2243','2268','2340','2388'}
for a in A:install(a['id'],a['before'],a['after'],a['solution'])
save('release-1495.csv',middle)
raw=(d/'patch_2481103_from_1495.jsonl').read_bytes();assert digest(raw)=='3daa45721b466f6ef0f2d73d8eee0d5bf6a549f8f475eab81404a51307ee3256'
B=list(map(json.loads,raw.splitlines()));assert B[0]=={'type':'input','sha256':middle};assert len(B)==14 and len({a['id'] for a in B[1:]})==13
for a in B[1:]:install(a['id'],a['before'],a['after'],a['word'])
save('release-2481103.csv',final)

for r in rows:
    a=tuple(map(int,r['permutation'].split(',')));w=r['solution'].replace('.','')
    assert tuple(a[z] for z in literal(w,len(a)))==tuple(range(len(a))),r['id']
print('FULL_LITERAL_REPLAY',len(rows),sum(len(r['solution'].split('.')) for r in rows),final)
