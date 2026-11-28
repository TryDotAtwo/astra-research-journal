from fractions import Fraction as F
import json,sys
b,a,c=map(json.loads,sys.stdin)
# Q is scaled by 1600*S**2; W is scaled by 2*(800*S)**2.
assert (a['mode'],c['mode'])==('adjacent','crossing')
for obj in [b,a,c]:
 for key in set(obj)&{'G','Q','W'}:
  obj[key]=[list(map(int,row)) for row in obj[key]]
G=b['G']; wd=2*(800*b['S'])**2; qd=1600*b['S']**2
def piv(m,sgn=1):
 D=[[F(sgn*(a['Q'][i][j]+a['Q'][j][i]-c['Q'][i][j]-c['Q'][j][i]),2*qd)-F(a['W'][i][j]+c['W'][i][j],wd)-m*G[i][j] for j in range(4)]for i in range(4)]
 out=[]
 for i in range(4):
  out.append(float(D[i][i])/G[i][i])
  if D[i][i]<=0:return out,False
  for j in range(i+1,4):
   for k in range(i+1,4):D[j][k]-=D[j][i]*D[i][k]/D[i][i]
 return out,True
print("states",b["N"],"steps",b['T'],"max_relative_budget",max(z['W'][i][i]/(wd*G[i][i])for z in (a,c)for i in range(4)))
for m in [F(0),F(1,40),F(1,25),F(1,20),F(27,500),F(11,200)]:
 print(str(m),piv(m))

upper=F(a['Q'][0][0]-c['Q'][0][0],qd)+F(a['W'][0][0]+c['W'][0][0],wd)
assert upper<F(11,200)*G[0][0]
print("first basis vector verified upper margin",float(upper/G[0][0]))
