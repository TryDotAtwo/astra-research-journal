"""Audit a public Euler_sol replay bundle without executing its JavaScript."""
import argparse,base64,gzip,hashlib,json,re
F=lambda h,x,n:x-(x-h-1)//n
G=lambda h,x,n:F(h,x,n)-(x-h-2)//n
def parity(a,b):
 a=max(a,abs(b))
 return a+(a-b)%2
def arc(lo,d,m):
 z=(1<<m)-1
 q,r=divmod(d,m)
 v=((1<<r)-1)<<(lo%m)
 return ((v&z)^(v>>m))^(z if q%2 else 0)
def run(file):
 s=open(file).read().split('Buffer.from([',1)[1].split('].join',1)[0]
 P=json.loads(gzip.decompress(base64.b64decode(''.join(re.findall(r'"([^"]+)"',s)))))['payload']
 p=P['p'];n=len(p);cap=P['cap']
 if P['searchInverse']: p=sorted(range(n),key=p.__getitem__)
 chart=[0]+list(range(1,n,2))+list(range(2*((n-1)//2),0,-2))
 d=sorted(range(n),key=[chart.index(p[j]) for j in chart].__getitem__)
 roots={}; tested=0; leaves=0; retained=0
 for H in range(-cap,cap+1):
  v=[(((-1 if H%2 else 1)*x)+(H+1)//2)%n for x in d]
  inv=sum(x>y for i,x in enumerate(v) for y in v[i+1:])
  r=[(x-i)%n for i,x in enumerate(v)];k=sum(r)//n;u=[i+x for i,x in enumerate(r)]
  c0=sum(abs((u[j]-u[i])//n) for i in range(n) for j in range(i+1,n))+k*(n-k)
  w=[2*(k-x) for x in r];e=H//2;h=(H-1)//2;m=n-2
  rows=[]
  for i,x in enumerate(u):
   out=[]
   for b in [0,1]:
    a=x-n*b;j=G(h,a,n)-G(-1,i,n);l=G(-1,i,n)
    out.append((abs(F(e,a,n)-F(0,i,n)),abs(j),arc(l,j,m) if j>0 else 0,arc(l+j,-j,m) if j<0 else 0))
   rows.append(out)
  options=[]
  for A,B,D,o in [(6,6,3,0),(12,0,3,-6),(8,6,0,-6),(14,0,0,-12)]:
   base=A*c0+sum(B*z[0][0]+D*z[0][1] for z in rows)+o
   ds={i:A*w[i]+B*(rows[i][1][0]-rows[i][0][0])+D*(rows[i][1][1]-rows[i][0][1]) for i in range(n) if r[i]}
   order=sorted(ds,key=ds.get)
   low=base+sum(ds[i] for i in order[:k])
   options.append((low,base,ds,order))
  tested+=1
  low,base,ds,order=max(options,key=lambda y:y[0])
  if low>6*cap: continue
  retained+=1
  prefix=[0]
  for i in order:prefix.append(prefix[-1]+ds[i])
  def enum(t,b,left,ids):
   nonlocal leaves
   if b+left>len(order) or t+prefix[b+left]-prefix[b]>6*cap:return
   if not left:
    leaves+=1
    a=[x-(n if i in ids else 0) for i,x in enumerate(u)]
    qq=[(a[j]-a[i])//n for i in range(n) for j in range(i+1,n)]
    if any(abs(x)>1 for x in qq):return
    C=sum(map(abs,qq))
    assert C==c0+sum(w[i] for i in ids)
    K=I=Pp=Np=0
    for i,z in enumerate(rows):
     sx,sy,sp,sn=z[i in ids]; K+=sx;I+=sy;Pp^=sp;Np^=sn
    numerator=I+Pp.bit_count()+Np.bit_count()
    assert numerator%2==0
    floor=C+parity(max(K,C-1),e)+parity(max(numerator//2,(C+2)//3-1),h+1)
    if floor<=cap:
     roots[str(H)+':'+','.join(map(str,a))]=(H,C)
    return
   i=order[b]
   enum(t+ds[i],b+1,left-1,ids|{i})
   enum(t,b+1,left,ids)
  enum(base,0,k,set())
 expected={x['key']:(x['H'],x['C']) for x in P['roots']}
 assert len(expected)==len(P["roots"]), "duplicate reference keys"
 print(json.dumps(dict(tag=P['tag'],searchInverse=P['searchInverse'],cap=cap,head_frames=tested,weighted_retained=retained,balanced_leaves=leaves,roots=len(roots),expected=len(expected),missing=len(expected.keys()-roots.keys()),extra=len(roots.keys()-expected.keys()),wrong=sum(expected[k]!=roots[k] for k in (roots.keys()&expected.keys())),root_sha=hashlib.sha256(('\n'.join(sorted(roots))+'\n').encode()).hexdigest())),flush=True)
 assert expected==roots, "root catalogue mismatch"

if __name__ == "__main__":
 parser=argparse.ArgumentParser(description=__doc__)
 parser.add_argument("bundle",nargs="+",help="public n=28 standalone replay bundle")
 for file in parser.parse_args().bundle:
  run(file)
