import csv, json
from itertools import permutations
import sys, hashlib, io
csv_bytes=open(sys.argv[1],'rb').read()
assert hashlib.sha256(csv_bytes).hexdigest()=='f71538f231383d004318b9a924f857c30f62db39c394cff7b8c3f818a60f47f6'
certs={2299: ([[104824045568, 1267650591935076185604217634815], [671892309882381008896, 1225241323604978724032514850750], [15149720021631485677863436288, 876167108263842312249505166778], [633825300114114700748353704994, 633825298933341583064174685149]], [0, 2, 3, 4, 6, 7, 8, 9, 11, 13, 14, 15, 16, 17, 18, 19, 20, 22, 23, 24, 25, 26, 28, 31, 32, 33, 34, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 49, 50, 51, 52, 55, 56, 57, 60, 63, 64, 65, 67, 68, 70, 71, 72, 76, 77, 78, 82, 83, 88, 89, 90, 91, 94, 95, 96, 97, 98]), 2320: ([[3290701824, 1267650599040071700966425747455], [444908584086536192, 1247350278898374627108736466943], [117797633357636113174364160, 1039442350356540449733365132782], [3094850098213450687247811720, 1264555750129439458724931707767]], [0, 1, 2, 4, 5, 6, 8, 9, 11, 12, 14, 15, 16, 17, 19, 20, 22, 23, 24, 25, 27, 28, 29, 32, 33, 34, 35, 36, 37, 38, 39, 40, 42, 43, 44, 46, 48, 49, 52, 54, 55, 56, 59, 60, 61, 62, 64, 69, 70, 72, 73, 74, 75, 79, 81, 82, 83, 84, 87, 88, 90, 92, 93, 94, 95, 96, 97, 98, 99])}
rows={int(r['id']):r for r in csv.DictReader(io.StringIO(csv_bytes.decode()))}
for jid in [2299,2320]:
 r=rows[jid]; n=int(r['n']); word=r['solution'].split('.'); F=list(range(n))
 pairs=[]; taken=[]
 def cursor(): return tuple(sorted(F[:2]))
 v=cursor()
 for tok in word:
  if tok=='S': taken.append(len(pairs))
  else:
   pairs.append(v)
   for i in range(tok=='K',n-1,2): F[i],F[i+1]=F[i+1],F[i]
   v=cursor()
 pairs.append(v); assert len(set(pairs))==n and len(set(taken))==len(taken)
 N=[[] for i in range(n)]
 for a,b in set(pairs): N[a].append(b); N[b].append(a)
 cyc=[0,1]
 while len(cyc)<n: cyc.append(next(x for x in N[cyc[-1]] if x!=cyc[-2]))
 assert len(set(cyc))==n and 0 in N[cyc[-1]] and all(len(x)==2 for x in N)
 ix={v:i for i,v in enumerate(cyc)}
 Q=[(ix[a] if (ix[a]+1)%n==ix[b] else ix[b]) for a,b in pairs]
 def apply(v,j):
  k=(j+1)%n; c=n if k==0 else 0
  v[j],v[k]=v[k]+c,v[j]-c
 ident=list(range(n)); W=ident.copy()
 for t in taken: apply(W,Q[t])
 def solve(T):
  z=T.copy(); used=[]
  for i in range(len(Q)-1,-1,-1):
   j=Q[i]; k=(j+1)%n
   if z[j]>z[k]+(n if k==0 else 0): apply(z,j); used.append(i)
  return used[::-1] if z==ident else None

 used=solve(W); assert used is not None and len(used)==int(r['after'])-(len(Q)-1)
 D=ident.copy()
 for j in Q:
  k=(j+1)%n; b=n if k==0 else 0
  if D[j]<D[k]+b: apply(D,j)
 R=[u%n for u in W]; S=[u%n for u in D]
 K=[u//n for u in W]; L=[u//n for u in D]
 selected,links=certs[jid]
 todo={tuple(a) for a in selected}; origins={}
 for p in range(n):
  for q in range(n):
   x=[K[i]+(i<=p)-(R[i]<q) for i in range(n)]
   y=[L[i]+(i<=p)-(S[i]<q) for i in range(n)]
   for t in set(x+y):
    z=sum(max(v-t,0) for v in x)-sum(max(v-t,0) for v in y)
    assert z<=0
    if z==0 and todo:
     key=tuple(sum(1<<i for i,v in enumerate(x) if c(v,t)) for c in (lambda v,t:v>t,lambda v,t:v==t))
     if key in todo: todo.remove(key);origins[key]=(p,q,t)
 assert not todo
 ad=[0]*n;az=[0]*n
 for p,z in selected:
  for i in range(n):ad[i]+=(p>>i)&1;az[i]+=(z>>i)&1
 for i in links:ad[i]+=1;az[i]-=1
 assert set(ad)=={1} and min(az)>=1
 print(json.dumps(dict(id=jid,rank_rows=[origins[tuple(x)] for x in selected],ties=len(links),z_weights=[min(az),max(az)],unique_real=1,swaps=len(used),movement=len(Q)-1,length=len(word))),flush=True)
