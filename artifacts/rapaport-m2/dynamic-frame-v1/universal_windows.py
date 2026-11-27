"""Exact short-word replacements in the unit-cost literal I/K/S model."""

def words(W):
    layer=['']
    for depth in range(W+1):
        yield from layer
        layer=[w+g for w in layer for g in 'IKS' if not w or g!=w[-1]]

def cycle_key(w,n):
    a=list(range(n)); s,k=1,0
    for g in w:
        if g=='S':
            i,j=k%n,(k+s)%n
            a[i],a[j]=a[j],a[i]
        else:
            k=(k+s*(g=='I'))%n
            s=-s
    return tuple(a[(s*i+k)%n] for i in range(n))

def compile_table(W):
    if W<1: raise ValueError('W must be positive')
    rep={}; rewrite={}
    for w in words(W):
        r=rep.setdefault(cycle_key(w,W+3),w)
        if len(r)<len(w): rewrite[w]=r
    return rewrite,rep

def reduce_word(w):
    z=[]
    for g in w:
        if g not in 'IKS': raise ValueError('moves must be I/K/S')
        if z and z[-1]==g:z.pop()
        else:z.append(g)
    return ''.join(z)

def rewrite_word(word,n,W,table):
    if n<W+3: raise ValueError('universal table not certified at this size')
    z=reduce_word(word); m=len(z)
    gain=[0]*(m+1); choice=[None]*m
    for i in range(m-1,-1,-1):
        gain[i]=gain[i+1]
        for j in range(i+1,min(m,i+W)+1):
            r=table.get(z[i:j])
            if r is not None and j-i-len(r)+gain[j]>gain[i]:
                gain[i]=j-i-len(r)+gain[j];choice[i]=(r,j)
    out=[];i=0
    while i<m:
        if choice[i] is None:out.append(z[i]);i+=1
        else:
            r,i=choice[i];out.append(r)
    return reduce_word(''.join(out))

def literal(w,n):
    a=list(range(n))
    for g in w:
        pairs=[0] if g=='S' else range(g=='K',n-1,2)
        for i in pairs:a[i],a[i+1]=a[i+1],a[i]
    return tuple(a)

if __name__=='__main__':
    from random import Random
    from time import perf_counter
    start=perf_counter();W=10;T,R=compile_table(W); print('table',sum(1 for _ in words(W)),len(R),sum(len(w)==W for w in T),flush=True)
    assert len(R)==511 and sum(len(w)==W for w in T)==1040
    for n in (13,14,16,17,29,61):
        forward={};back={}
        for w in words(W):
            x,y=cycle_key(w,W+3),literal(w,n)
            assert forward.setdefault(x,y)==y and back.setdefault(y,x)==x
        print('complete equivalence',n,len(back),flush=True)
    rng=Random(2310)
    for n in (13,16,29,64,128):
        wins=total=0
        for _ in range(100):
            w=''.join(rng.choices('IKS',k=100))
            u=rewrite_word(w,n,W,T)
            assert literal(w,n)==literal(u,n)
            wins+=len(u)<len(reduce_word(w));total+=len(reduce_word(w))-len(u)
        print('synthetic',n,wins,total,flush=True)
    print('elapsed',round(perf_counter()-start,3))
