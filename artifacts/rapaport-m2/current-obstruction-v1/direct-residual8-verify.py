from fractions import Fraction as F
import json,sys
m,a,c=map(json.loads,sys.stdin)
assert (a['mode'],c['mode'])==('adjacent','crossing')
k=len(m['G']);d=128*m['S']**2
def check(t):
 D=[[F(int(a['Q'][i][j])+int(a['Q'][j][i])-int(c['Q'][i][j])-int(c['Q'][j][i]),2*d) - F(a['W'][i][j]+c['W'][i][j],d) - t*m['G'][i][j] for j in range(k)] for i in range(k)]
 for i in range(k):
  if D[i][i]<=0:return i
  for j in range(i+1,k):
   for l in range(i+1,k):
    D[j][l]-=D[j][i]*D[i][l]/D[i][i]
 return k
print(json.dumps(dict(steps=m['T'],dimensions=k,passing_pivots_7_250=check(F(7,250)),passing_pivots_3_100=check(F(3,100)),max_residual_diagonal=float(max(F(z['W'][i][i],d*m['G'][i][i]) for z in (a,c) for i in range(k))))))
