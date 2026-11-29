"""Audit packing shape keys without executing the embedded JavaScript."""
import base64, gzip, hashlib, heapq, itertools, json, re, sys
from pathlib import Path

def connector(p):
    cycles = set()
    for seed in range(len(p)):
        ring = {seed}
        i = p[seed]
        while i not in ring:
            ring.add(i)
            i = p[i]
        if len(ring) > 1:
            cycles.add(frozenset(ring))
    spans = [(q, set(range(min(q), max(q) + 1))) for q in cycles]
    need = set().union(*cycles)
    empty = frozenset()
    costs, queue, order = {empty: 0}, [(0, 0, empty)], 0
    while queue:
        cost, _, done = heapq.heappop(queue)
        if costs[done] != cost:
            continue
        if need <= done:
            return cost
        for gate in done | {-1, len(p)}:
            for direction in (-1, 1):
                seen = set(done)
                i = gate + direction
                while 0 <= i < len(p) and i not in seen and i not in need:
                    seen.add(i)
                    i += direction
                if not (0 <= i < len(p) and i not in seen and i in need):
                    continue
                seen.add(i)
                while True:
                    after = seen | set().union(*(span for q, span in spans if q & seen))
                    if after == seen:
                        break
                    seen = after
                key = frozenset(seen)
                candidate = cost + 4 * abs(i - gate) + 2
                if candidate < costs.get(key, float("inf")):
                    costs[key] = candidate
                    order += 1
                    heapq.heappush(queue, (candidate, order, key))
    raise ValueError("Infeasible connector")

def short_arc(a, b):
    delta = (b - a + 8) % 17 - 8
    return {(a + i * (1 if delta >= 0 else -1)) % 17 for i in range(abs(delta) + 1)}

def weight(width):
    maximum = 0
    for p in itertools.permutations(range(width)):
        per_frame = {}
        for start in range(width):
            for end in range(start + 2, width + 1):
                image = p[start:end]
                if max(image) - min(image) != end - start - 1:
                    continue
                segment = set(range(start, end))
                for sign in (-1, 1):
                    phase = start - sign * (min(image) if sign == 1 else max(image))
                    if any(short_arc(i, phase + sign*p[i]) & segment
                           for i in range(width) if i not in segment):
                        continue
                    key = phase % 17, sign
                    cost = connector([phase + sign*x - start for x in image])
                    per_frame[key] = max(per_frame.get(key, 0), cost)
        maximum = max(maximum, sum(per_frame.values()))
    return maximum

def main(file):
    outer = Path(file).read_bytes()
    encoded = re.search(rb'const encoded = "([A-Za-z0-9+/=]+)";', outer)[1]
    raw = gzip.decompress(base64.b64decode(encoded, validate=True))
    payload_sha = hashlib.sha256(raw).hexdigest()
    assert payload_sha == "26e2773a9397dcf438b5d1af0b9b0647f98a2b4139ff2ea7d1964f7124a828a6"
    data = json.loads(raw)
    weights = tuple(map(weight, (2, 3, 4)))
    assert weights == (6, 12, 18)
    counts = []
    completed = data["completed"]
    baseline = data["baseline"]
    assert [r["window"] for r in baseline] == list(range(4))
    assert [r["cutoff"] for r in baseline] == [30, 31, 25, 15]
    for r in baseline:
        w = r["window"]
        keys = {",".join(["4"]*c + ["3"]*b + ["2"]*a)
                for a,b,c in itertools.product(range(9), range(6), range(5))
                if 2*a + 3*b + 4*c <= 17 - (w or 2)
                and sum(i*j for i,j in zip(weights, (a,b,c))) >= r["cutoff"]}
        old = set(r["closed"])
        new = [x["shape"] for x in completed if x["window"] == w]
        assert len(old) == len(r["closed"]) and len(set(new)) == len(new)
        assert len(keys) == len(r["expected"]) and keys == set(r["expected"])
        assert old.isdisjoint(new) and keys == old | set(new)
        counts.append((w, len(keys), len(old), len(new)))
    assert sum(row[-1] for row in counts) == len(completed)
    print(json.dumps(dict(weights=weights, counts=counts, payload_sha=payload_sha)))

if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("Usage: python audit-n18-packing-inventory.py euler-size18-cap194-remainder-replay.cjs")
    main(sys.argv[1])
