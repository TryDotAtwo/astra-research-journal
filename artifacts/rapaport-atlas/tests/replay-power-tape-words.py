import sys, gzip, base64, hashlib, collections,json
from pathlib import Path
cases=((11,2,10082),(11,4,40402),(19,2,53282))
for (q,t,c),path in zip(cases,sys.argv[1:],strict=True):
 n=q*q*t; e=list(range(n)); cyc=[0]+list(range(1,n,2))+list(reversed(range(2,n,2)))
 assert sorted(cyc)==e
 tape=[None]*n
 label_class={}
 for x,v in enumerate(cyc):
  tape[v]=cyc[(x+q*t*pow(x,(q-1)//2,n))%n]
  j=pow(x,(q-1)//2,q)
  label_class[v]=0 if j==0 else 1 if j==1 else -1
 assert sorted(tape)==e
 b=Path(path).read_bytes()
 zipped=base64.b64decode(b''.join(b.split()),validate=True)
 text=gzip.decompress(zipped)
 w=b''.join(text.split()).decode()
 assert len(w)==c and set(w)<=set('SIK')
 counts=collections.Counter()
 pairs=collections.Counter(); per=collections.defaultdict(collections.Counter)
 for g in w:
  counts[g]+=1
  if g=='S':
   classes=tuple(sorted((label_class[tape[0]],label_class[tape[1]])))
   pairs[str(classes)]+=1
   a,b=tape[:2]; per[a][label_class[b]]+=1; per[b][label_class[a]]+=1
   tape[0],tape[1]=tape[1],tape[0]
  elif g=='I':
   tape[::2],tape[1::2]=tape[1::2],tape[::2]
  else:
   tape[1:-1:2],tape[2::2]=tape[2::2],tape[1:-1:2]
 assert tape==e
 print(n, {j:dict(collections.Counter((per[i][1],per[i][-1],per[i][0]) for i in e if label_class[i]==j)) for j in (-1,0,1)},flush=True)
 print(json.dumps(dict(n=n,moves=len(w),moves_by_generator=counts,classes_swapped=pairs,sha256=hashlib.sha256(w.encode()).hexdigest(),sorted=True)),flush=True)
