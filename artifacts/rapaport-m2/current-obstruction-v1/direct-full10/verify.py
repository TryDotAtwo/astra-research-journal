from fractions import Fraction as F
import json,sys
b,a,c=map(json.loads,sys.stdin)
assert (a['mode'],c['mode'])==('adjacent','crossing')
assert b['N']==3628800
for obj in [b,a,c]:
 for key in set(obj)&{'G','Q','W'}:
  obj[key]=[list(map(int,row)) for row in obj[key]]
G=b['G']; r=len(G); assert r==35
S=b['S']; wd=2*(800*S)**2; qd=1600*S**2; scale=2*wd
Q=[[(wd//qd)*(a['Q'][i][j]+a['Q'][j][i]-c['Q'][i][j]-c['Q'][j][i]) for j in range(r)] for i in range(r)]
W=[[2*(a['W'][i][j]+c['W'][i][j]) for j in range(r)] for i in range(r)]
def form(m, sign):
 return [[m.denominator*(Q[i][j]+sign*W[i][j])-m.numerator*scale*G[i][j] for j in range(r)] for i in range(r)]
def leads(M):
 last=1
 for i in range(r):
  p=M[i][i]
  if p<=0:return i,0 if p==0 else -1
  for j in range(i+1,r):
   for k in range(j,r):
    n=M[j][k]*p-M[j][i]*M[i][k]
    z,rem=divmod(n,last)
    assert rem==0
    M[j][k]=M[k][j]=z
  last=p
 return r,+1
assert leads([row[:] for row in G])==(r,+1)
print("dimensions",r,"states",b['N'],"steps",b['T'],"max_relative_budget",max(W[i][i]/(scale*G[i][i])for i in range(r)))
for m in [F(0),F(1,100),F(3,100),F(1,20)]:
 print("threshold",str(m),"lower",leads(form(m,-1)),"upper",leads(form(m,+1)))

den=10000000
lo,hi=300000,500000
while hi-lo>1:
 m=(hi+lo)//2
 if leads(form(F(m,den),-1))==(r,1):lo=m
 else:hi=m
top=lo+1
while leads(form(F(top,den),1))[1]!=-1:top+=1
print('interval',lo,top,den,leads(form(F(lo,den),-1)),leads(form(F(top,den),1)))
