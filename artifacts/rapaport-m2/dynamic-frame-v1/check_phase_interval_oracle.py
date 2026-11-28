from collections import deque
from phase_interval_screen import lower_swap,passing_arc

for n in (4,5,6):
    state=(tuple(range(n)),0);D={state:0};Q=deque([state]); strict=0
    while Q:
        a,t=Q.popleft();d=D[a,t]
        # Use uncompressed single-move BFS, not the interval abstraction.
        assert passing_arc(a,t,d,lower_swap(a)) is not None,(n,a,t,d)
        old=lower_swap(a)+min(t,2*n-t)
        strict+=passing_arc(a,t,old,lower_swap(a)) is None
        b=list(a);i=t//2;j=(i+1)%n;b[i],b[j]=b[j],b[i]
        for nxt in ((a,(t-1)%(2*n)),(a,(t+1)%(2*n)),(tuple(b),t)):
            if nxt not in D:D[nxt]=d+1;Q.append(nxt)
    print(n,len(D),strict)
