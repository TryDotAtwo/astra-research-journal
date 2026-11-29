"""Replay the published size-31 cut without executing its JavaScript."""
import base64, gzip, hashlib, itertools, json, re, sys
from collections import Counter
from pathlib import Path

def audit(path):
    source = Path(path).read_bytes()
    encoded = re.search(rb'Buffer.from\("([A-Za-z0-9+/=]+)",\s*"base64"\)', source)[1]
    payload = gzip.decompress(base64.b64decode(encoded, validate=True))
    assert hashlib.sha256(payload).hexdigest() == "a91916b409c3b845b61519e49e76b804b8819bf737757aa5f89784b68f50610d"
    data = json.loads(payload)
    start, end = (tuple(data[x]) for x in ("start", "end"))
    n = len(start)
    identity = list(range(n))
    assert n == 31 and sorted(start) == sorted(end) == identity
    cut = {}
    for i, entry in enumerate(data["cuts"]):
        p = entry["p"][:]
        w = entry["word"]
        assert len(w) < data["floor"] and set(w) <= set("SIK")
        assert tuple(p) not in cut and sorted(p) == identity
        cut[tuple(p)] = 1 << i
        for g in w:
            for j in range(int(g == "K"), 1 if g == "S" else n - 1, 2):
                p[j], p[j + 1] = p[j + 1], p[j]
        assert p == identity
    pos = {x: i for i, x in enumerate(end)}
    def distance(p):
        unseen = set(range(n))
        cycles = 0
        while unseen:
            j = next(iter(unseen))
            cycles += 1
            while j in unseen:
                unseen.remove(j)
                j = pos[p[j]]
        return n - cycles
    layers = [{start: Counter({cut.get(start, 0): 1})}]
    remaining = distance(start)
    for k in range(remaining - 1, -1, -1):
        next_layer = {}
        for p, masks in layers[-1].items():
            for a, b in itertools.combinations(range(n), 2):
                q = list(p)
                q[a], q[b] = q[b], q[a]
                q = tuple(q)
                if distance(q) != k:
                    continue
                counts = next_layer.setdefault(q, Counter())
                for m,c in masks.items():
                    counts[m | cut.get(q, 0)] += c
        layers.append(next_layer)
    assert list(layers[-1]) == [end]
    routes = layers[-1][end]
    assert sum(routes.values()) == 180 and routes[0] == 0 and len(cut) == 17
    private = [routes[x] for x in cut.values()]
    assert all(private)
    print(json.dumps({"layers":[len(x) for x in layers], "paths":sum(routes.values()),
                      "avoiding_cut":routes[0], "private_paths_per_cut_vertex":private}))

if __name__ == "__main__":
    audit(sys.argv[1])
