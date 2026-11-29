# Independent static audit; never executes the source JavaScript.
# Usage: python audit-n28-threshold-boundary.py wave2.cjs [first.cjs second.cjs]
# The optional arguments are the two exact-distance source wrappers.
# Interior lower labels are not proved by this test; the outside witnesses
# suffice to certify that no route staying at >=419 can leave either tree.
import base64, gzip, hashlib, json, sys
from pathlib import Path
from collections import Counter
b=Path(sys.argv[1]).read_bytes()
def decode(b):
  s=b.decode()
  return gzip.decompress(base64.b64decode(''.join(json.loads('['+s.split('Buffer.from([',1)[1].split('].join',1)[0]+']'))))
raw=decode(b)
sha=lambda a:hashlib.sha256(a).hexdigest()
assert sha(raw)=='6993b63626894325887a154aab2ffc908979a1c28e444e33e127a66a30af2b57'
d=json.loads(raw)['payload']
I=tuple(range(28))
def move(p,g):
  q=list(p)
  for i in range(g=='K',(2 if g=='S' else 28)-1,2):
    q[i],q[i+1]=q[i+1],q[i]
  return tuple(q)
def inv(p):
  q=[0]*28
  for i,v in enumerate(p):q[v]=i
  return tuple(q)
def edges(p):
  return {move(p,g) for g in 'SIK'}|{inv(move(inv(p),g)) for g in 'SIK'}
def replay(p,w):
  for g in w:
    assert g in 'SIK'
    p=move(p,g)
  assert p==I
def family(rows,outer):
  P={}
  for r in rows:
    if outer:
      tag,w=r
      p=tuple(int(c,36) for c in tag)
    else:
      p=tuple(r['p']);w=r['word']
    assert sorted(p)==list(I)
    assert (len(w)<=418 if outer else r['lower']>=419)
    replay(p,w);replay(inv(p),w[::-1]);P[p]=P[inv(p)]=len(w)
  return P
A,O=family(d['vertices'],False),family(d['outside'],True)
assert not A.keys()&O.keys()
N={p:edges(p) for p in A}
assert set.union(*N.values())-A.keys()==O.keys()
seen=set(); comps=[]; full=[]
for p in A:
  if p in seen:continue
  F={p};Q=[p]
  for x in Q:
    for y in N[x]&A.keys()-F:
      F.add(y);Q.append(y)
  seen|=F
  e=sum(len(N[x]&F) for x in F)//2
  out=set.union(*(N[x] for x in F))-F
  comps.append((len(F),e,len(out),sum(A[x]==420 for x in F)))
  full.append((F,out))
print(sha(b),sha(raw))
print(len(A),len(O),len(comps),dict(Counter(t[0] for t in comps)),[c for c in comps if c[0]>=11],2*(sum(len(r['word']) for r in d['vertices'])+sum(len(r[1]) for r in d['outside'])))
assert len(comps)==52
assert sum(c[:3]==(11,10,31) for c in comps)==2

if len(sys.argv)==4:
  p,q=[tuple(json.loads(decode(Path(src).read_bytes()))['payload']['p']) for src in sys.argv[2:]]
  def comp(x):
    return next((F,o) for F,o in full if x in F)
  fp,op=comp(p);fi,oi=comp(inv(p))
  assert fp.isdisjoint(fi)
  assert (len(fp),len(op),len(fi),len(oi))==(11,31,11,31)
  assert not {q,inv(q)} & (fp|fi)
  assert all(O[x]<=418 for x in op|oi)
  print('endpoint binding: 2 trees and both remote orientations verified')
