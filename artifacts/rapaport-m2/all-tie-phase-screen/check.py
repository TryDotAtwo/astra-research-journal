from collections import Counter
def cert(p):
 n=len(p); a=[(x-i)%n for i,x in enumerate(p)];m=sum(a)//n
 cut=sorted(a,reverse=True)[m-1] if m else n
 T=[i for i,x in enumerate(a) if x==cut]
 d=[x-(n if x>cut else 0) for x in a]
 t=m-sum(x>cut for x in a)
 S=[j for j in range(n) if a[j]!=cut]
 W=sum(map(abs,d))+t*(abs(cut-n)-abs(cut))
 def inv(i,x,j,y):
  if i>j:i,j,x,y=j,i,y,x
  z=(j+y)-(i+x)
  return int(z<0 or z>n)
 C=sum(inv(i,d[i],j,d[j]) for k,i in enumerate(S) for j in S[k+1:])
 ch=[]
 for i in T:
  b=sum(inv(i,cut,j,d[j]) for j in S)
  C+=b
  ch.append(sum(inv(i,cut-n,j,d[j]) for j in S)-b)
 C+=sum(sorted(ch)[:t])+t*(len(T)-t)
 assert 2*C>=W
 if 3*W//2+C < 5*n*n//16:
  # Does some cut have no traffic even after the worst feasible selection?
  def cross(i,x,c):
   j=c-((c-i)%n)
   return int(j+x>c)
  poss=[]
  for c in range(n):
   base=sum(cross(i,d[i],c) for i in S)+sum(cross(i,cut,c) for i in T)
   delta=sorted((cross(i,cut-n,c)-cross(i,cut,c) for i in T),reverse=True)
   poss.append(base+sum(delta[:t]))
  rmax=min(poss)
  return max(3*W//2+C,W+2*C-n*(rmax//2)), rmax==0
 return 3*W//2+C, False
p=(0,7,6,5,1,2,3,4)
for k in (1,2,3,4,6,8,12,16,20):
 n=8*k
 q=tuple(x*k+i for x in p for i in range(k))
 a=[(*cert([(s*x+t)%n for x in q]),s,t) for s in (1,-1) for t in range(n)]
 b=min(a)
 print(k,len(a),sum(x[1] for x in a),b,flush=True)
