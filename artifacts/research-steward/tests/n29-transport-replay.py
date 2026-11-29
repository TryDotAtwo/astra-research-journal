import base64, gzip, hashlib, heapq, itertools, json, re, sys
from pathlib import Path
raw=Path(sys.argv[1]).read_text()
payload=re.search(r'^__END__\s*\n([A-Za-z0-9+/=\r\n]+)',raw,re.M)[1]
body=gzip.decompress(base64.b64decode(''.join(payload.split()),validate=True))
sha=hashlib.sha256(body).hexdigest()
assert sha=='2a2a9d13188e5b77f557f95783ea6994004bd5386caaa9f861942939127434ef'
obj=json.loads(body)
dec=lambda p:tuple(int(c,36) for c in p)
q=dec(obj['seed']); n=len(q); E=tuple(range(n))
def inv(p): return tuple(sorted(E,key=p.__getitem__))
def compose(a,b): return tuple(a[i] for i in b)
def gen(pairs):
    g=list(E)
    for i in pairs: g[i],g[i+1]=g[i+1],g[i]
    return tuple(g)
G={'S':gen([0]),'I':gen(range(0,n-1,2)),'K':gen(range(1,n-1,2))}
def replay(p,w):
    for g in w: p=compose(p,G[g])
    return p
H={E}; todo=[E]
while todo:
    a=todo.pop()
    for g in ('I','K'):
        b=compose(G[g],a)
        if b not in H: H.add(b); todo.append(b)
def family(p): return {compose(compose(a,p),b) for a,b in itertools.product(H,repeat=2)}
L,R=family(q),family(inv(q)); domain=L|R
norm=lambda p:min(p,inv(p))
expected={norm(p) for p in domain}
cap=obj['cap']
words,high=obj['words'],obj.get('high',[])
d={}; pq=[]
def offer(p,w):
    x=norm(p)
    if x!=p: w=w[::-1]
    assert x in expected
    if len(w)>cap or len(w)>=len(d.get(x,'-'*(cap+1))): return
    d[x]=w; heapq.heappush(pq,(len(w),x))
for label,w in words:
    p=dec(label); assert p in domain and replay(p,w)==E and len(w)<=cap
    a=0
    while True:
        b=len(w); x=p
        while True:
            offer(x,w[a:b])
            if b<=a or w[b-1] not in 'IK': break
            x=compose(G[w[b-1]],x); b-=1
        if a==len(w) or w[a] not in 'IK': break
        p=compose(p,G[w[a]]); a+=1
while pq:
    dist,p=heapq.heappop(pq); w=d[p]
    if len(w)!=dist: continue
    for s in 'IK':
        offer(compose(G[s],p),w+s)
        offer(compose(p,G[s]),s+w)
pre=len(d)
for label,w in high:
    p=dec(label); x=norm(p)
    assert x in expected and x not in d and len(w)==cap and replay(p,w)==E
    d[x]=w if x==p else w[::-1]
assert len(H)==58 and len(L)==len(R)==1682 and not L&R and set(d)==expected and len(domain)==3364 
for p in domain:
    x=norm(p); w=d[x] if p==x else d[x][::-1]
    assert replay(p,w)==E and len(w)<=cap
print(json.dumps(dict(sha=sha,group=len(H),forward=len(L),inverse=len(R),intersection=len(L&R),words=len(words)+len(high),letters=sum(len(w) for _,w in words+high),below_cap_classes=sum(len(w)<cap for w in d.values()),cap_classes=sum(len(w)==cap for w in d.values()),physical_word_replays=len(domain),maximum_replayed_length=max(map(len,d.values())))))
