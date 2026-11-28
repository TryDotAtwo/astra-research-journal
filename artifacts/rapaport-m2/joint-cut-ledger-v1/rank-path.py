from fractions import Fraction as Q
import json
def edge(x,t,w):
    # current cell rank x; union rank t; interval length w
    v=2-t
    cut=min(w,max(Q(0),(v-x)/2))
    return x*cut+cut**2/2 + v*(w-cut)-(w*w-cut*cut)/2
rows=[]
for n in (1,2,4,8,16,32,64):
    dp={(0,0):Q(0)}
    for i in range(n+1):
        for j in range(n+1):
            if not i+j: continue
            p=[]
            if i:p.append(dp[(i-1,j)]+edge(Q(i-1,n),Q(i+j-1,n),Q(1,n)))
            if j:p.append(dp[(i,j-1)]+edge(Q(j-1,n),Q(i+j-1,n),Q(1,n)))
            dp[(i,j)]=min(p)
    b=dp[(n,n)]
    assert b>=Q(2,3)
    rows.append({'blocks_per_cell':n,'min_exact':str(b),'excess':str(b-Q(2,3))})
e=Q(4,10**5);d=80*e;r=Q(443,500)
assert (1-r)**2>322*e
assert r*r/4>d*d
assert Q(2,3)*r*r-4*d>Q(1,2)
print(json.dumps({'rows':rows,'stability_epsilon':str(e),'active_charge_floor':str(Q(2,3)*r*r-4*d)}))
