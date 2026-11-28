"""Usage: node order-fixed8.js | python order-fixed8-verify.py"""
import json, sys
from fractions import Fraction as Q
rows = [json.loads(line) for line in sys.stdin]
g = rows[0]['G']
n, s, t = (rows[0][c] for c in ['N','S','T'])
assert (n,s,t,len(g)) == (40320, 2**20, 320, 20)
v = {r['mode']: r['R'] for r in rows[1:]}
a, c = v['adjacent'], v['crossing']
d = len(g)
assert all(len(m)==d and all(len(row)==d and all(type(x) is int for x in row) for row in m) for m in (g,a,c))
e = Q(24,49)*(Q(17,2*s)+204*Q(16,17)**(t+1))
assert e < Q(1,100000)
def positive(H):
    for i in range(d):
        p = H[i][i]
        if p <= 0:
            return False, i
        for j in range(i+1,d):
            for k in range(i+1,d):
                H[j][k] -= H[j][i]*H[i][k]/p
    return True, d
def check(m):
    h = [[Q(a[i][j]+a[j][i]-c[i][j]-c[j][i],2*s*n*49) - m*Q(g[i][j],n*49) - (d*Q(1,100000) if i==j else 0) for j in range(d)] for i in range(d)]
    return positive(h)
assert positive([[Q(x,n*49) for x in row] for row in g]) == (True,20)
assert check(Q(7,250)) == (True,20)
assert not check(Q(3,100))[0]
print("PASS: exact 20-pivot certificate of a 7/250 generalized lower margin; 3/100 negative control fails.")
