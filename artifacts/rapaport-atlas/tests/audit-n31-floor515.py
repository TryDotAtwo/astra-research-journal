# Audit one n=31 component: upper words and adjacency, not the two centre exclusions.
# Usage: python audit-n31-floor515.py size31_a095_754_floor515_*.b64
import base64,gzip,hashlib,json,sys
from collections import Counter,deque
from pathlib import Path
sha=lambda b:hashlib.sha256(b).hexdigest()
b=Path(sys.argv[1]).read_bytes()
raw=gzip.decompress(base64.b64decode(b))
assert sha(raw)=="9ce2ae9433f55f462be933cb0f92ca4aa0ea5ee0930c50f76f9a3f7cd7b3d00c"
data=json.loads(raw)
N=31
identity=tuple(range(N))
def move(p,g):
    a=list(p)
    for i in range(g=="K",(2 if g=="S" else N)-1,2):
        a[i],a[i+1]=a[i+1],a[i]
    return tuple(a)
def inv(p): return tuple(p.index(i) for i in identity)
def neighbors(p): return {move(p,g) for g in "SIK"}|{inv(move(inv(p),g)) for g in "SIK"}
def rec(rows,size):
    out=set()
    for r in rows:
        p=tuple(r["p"])
        assert sorted(p)==list(identity) and p not in out
        assert sha(",".join(map(str,p)).encode()).startswith(r["hash"])
        w=r["word"]
        assert len(w)==size and set(w)<={"S","I","K"}
        q=p
        for g in w:q=move(q,g)
        assert q==identity
        out.add(p)
    return out
C=rec(data["centres"],516);A=rec(data["arm"],515);B=rec(data["boundary"],514)
V=C|A
edges={p:neighbors(p) for p in V}
assert len(C)==2 and len(A)==10 and len(V)==12 and len(B)==28 and not V&B
assert len(V|{inv(p) for p in V})==24
assert set.union(*(edges[p] for p in V))-V==B
def reaches(u,v):
    Q=deque([(u,0)]); seen={u}
    while Q:
        p,k=Q.popleft()
        if p==v:return k
        if k<2:
            for w in neighbors(p)-seen:
                seen.add(w);Q.append((w,k+1))
    return 99
assert all(min(reaches(c,p) for c in C)==1 for p in A)
assert all(min(reaches(c,p) for c in C)==2 for p in B)
degrees=Counter(len(edges[p]&V) for p in V)
assert degrees=={1:8,2:2,6:2}
assert len(set.intersection(*(edges[c] for c in C)))==2
print("source",sha(b),"payload",sha(raw),"words",len(V|B),"letters",2*516+10*515+28*514)
print("degrees",dict(sorted(degrees.items())),"boundary",len(B),"all lower labels conditional on the two centre minima")

special=tuple(next(r["p"] for r in data["boundary"] if r["hash"]=="857687370014"))
target=tuple(next(r["p"] for r in data["centres"] if r["hash"]=="75425452a3f8"))
assert inv(move(inv(move(special,"K")),"K"))==target
assert set.union(*(edges[p] for p in V))-V!=B-{special}
print("K conjugation and missing-boundary negative control passed")
