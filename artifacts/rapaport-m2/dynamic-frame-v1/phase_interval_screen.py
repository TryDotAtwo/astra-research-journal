"""Necessary movement + exchange bound on a 2n-cycle of phase states."""
import csv, json, hashlib
from pathlib import Path
from collections import Counter
from time import perf_counter
from random import Random
from compile_alt_frame import inversion
from frame_change_screen import rank
from two_swap_macro import dist
from universal_windows import cycle_key
from variable_swap_exact import analyze

def inversion_cost(a, first, number):
    n=len(a)
    if number>=n:return None # all cycle bonds; use external bound
    size=number+1
    q=[(a[(first+i)%n]-first)%n for i in range(size)]
    if any(x>=size for x in q) or any(a[(first+i)%n]!=(first+i)%n for i in range(size,n)):
        return -1
    return inversion(q)

def passing_arc(a,finish,budget,swap_lb):
    n=len(a); N=2*n; D=dist(0,finish,n)
    room=budget-swap_lb
    if room< D:return None
    # A walk using every phase-cycle edge has >=N movement. In that case the
    # relaxed swap bound is all we use. Walks missing an edge lie in an arc,
    # including Hamiltonian paths, which are covered by the loop.
    if room>=N:return ("full-edge relaxation", N+swap_lb)
    for left in range(min(N-1,room)+1):
        first=(-left)%N
        length_to_finish=(finish-first)%N
        low=max(left,length_to_finish)
        sep=abs(left-length_to_finish)
        high=min(N-1,(room+sep)//2)
        for length in range(low,high+1):
            move=2*length-sep
            b_first=(-left)//2
            b_count=(length-left)//2-b_first+1
            need=inversion_cost(a,b_first,b_count)
            if need==-1:continue
            if need is None:need=swap_lb
            if move+max(need,swap_lb)<=budget:return (first,length,move,max(need,swap_lb))
    return None

def get_a(p,j):
    n=len(p); s,k=(-1,(j//2+1)%n) if j&1 else (1,j//2)
    return [p[s*(z-k)%n] for z in range(n)]

def lower_swap(a):
    n=len(a);r=rank(a)
    x=max(r,(sum(min((z-v)%n,(v-z)%n) for z,v in enumerate(a))+1)//2)
    return x+(r-x)%2

def run():
    C=Counter();rng=Random(55221)
    for n in range(4,19):
        for _ in range(120):
            w=''.join(rng.choices('IKS',k=rng.randrange(1,86)))
            _,j=analyze(w,n); a=get_a(cycle_key(w,n),j)
            assert passing_arc(a,j,len(w),lower_swap(a)) is not None,(n,w,j,a)
            C['literal_word_positive_controls']+=1
    p=Path('official-2481137/submission.csv')
    assert hashlib.sha256(p.read_bytes()).hexdigest()=='319478849a9cb013492756d9f3e8bf7288ac152a6733ce83789274206611bed8'
    rows={int(r['id']):r for r in csv.DictReader(p.open())}; C0=Counter(); survivors=[]
    for i,at,W,expected,_ in json.loads(Path('official-2481137/large-frame-screen.json').read_text()):
        row=rows[i]; n=len(row['permutation'].split(',')); w=row['solution'].replace('.','')[at:at+W]
        _,cur=analyze(w,n); t=cycle_key(w,n); found=0
        for j in range(2*n):
            if j==cur:continue
            a=get_a(t,j); lb=lower_swap(a)
            if dist(0,j,n)+lb>=W:continue
            found+=1
            C0[(W,'old_pass')]+=1
            got=passing_arc(a,j,W-1,lb)
            if got is not None:
                C0[(W,'new_pass')]+=1
                if len(got)==2:C0[(W,'full_edge_relaxation')]+=1
                survivors.append([i,at,W,j,got])
        assert found==expected,(i,at,found,expected)
        C['source_windows']+=1
    Path('official-2481137/phase-interval-survivors.json').write_text(json.dumps(survivors)+'\n')
    print('RESULT',dict(C),dict(sorted(C0.items())),'survivors',len(survivors))

if __name__=='__main__':run()
