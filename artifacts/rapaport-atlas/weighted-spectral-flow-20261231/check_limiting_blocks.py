from itertools import product
from collections import Counter
from fractions import Fraction

# Independent direct permutations: do not use semidirect normalization.
def inf_eval(word,x):
    for g in reversed(word):
        if g=='I':x=1-x
        elif g=='K':x=-x
        elif x in (0,1):x=1-x
    return x

def inf_identity(word):
    r=len(word)
    # Outside the affected local region, a nonidentity affine map cannot fix
    # two distinct integer points. The range includes both the local region
    # and two exterior test points.
    return all(inf_eval(word,x)==x for x in range(-2*r-4,2*r+5))

def physical_gen(g,x,n):
    if g=='S':
        return 1-x if x in (0,1) else x
    if g=='I':
        return x-1 if x%2 else x+1 if x+1<n else x
    return x+1 if x%2 and x+1<n else x-1 if x%2==0 and x>0 else x

def finite_identity(word,n):
    for x in range(n):
        y=x
        for g in reversed(word):
            y=physical_gen(g,y,n)
        if y!=x:return False
    return True

def quotient_path(word,start=0):
    j=start; path=[j]
    for g in word:
        if g=='I':j=j+1 if j%2==0 else j-1
        elif g=='K':j=j-1 if j%2==0 else j+1
        path.append(j)
    return path

def block_fixed(word,L,start):
    # Direct internal permutation state and cursor, no use of formula.
    board=list(range(L+1));j=start
    for g in word:
        if g=='I':j=j+1 if j%2==0 else j-1
        elif g=='K':j=j-1 if j%2==0 else j+1
        else:
            a=j//2;board[a],board[a+1]=board[a+1],board[a]
        if not 0<=j<2*L:return False
    return j==start and board==list(range(L+1))

allwords=0;blockcomp=0;finitecomp=0
for r in range(0,9):
    M=Counter();B={L:Counter() for L in {max(1,r),max(1,r)+1,2*max(1,r)}}
    correction=Counter()
    for word in product('IKS',repeat=r):
        allwords+=1;e=inf_identity(word)
        for n in (max(4,2*r+3),max(5,2*r+4)):
            assert finite_identity(word,n)==e,(r,word,n,e)
            finitecomp+=1
        powers=tuple(word.count(g) for g in 'IKS')
        path=quotient_path(word);p,q=min(path),max(path)
        boundary=(-p+1)//2+q//2
        if e:
            M[powers]+=1
            correction[powers]+=boundary
        for L,tab in B.items():
            count=sum(block_fixed(word,L,j) for j in range(2*L))
            assert count==(2*(L-boundary) if e else 0),(r,word,L,count,e,p,q)
            tab[powers]+=Fraction(count,2*L)
            blockcomp+=1
    for L,tab in B.items():
        for key in set(M)|set(tab)|set(correction):
            assert tab[key]+Fraction(correction[key],L)==M[key]
    print('degree',r,'returning words',sum(M.values()),'boundary correction',sum(correction.values()),flush=True)
print('ALL PASS words',allwords,'finite comparisons',finitecomp,'block comparisons',blockcomp)
