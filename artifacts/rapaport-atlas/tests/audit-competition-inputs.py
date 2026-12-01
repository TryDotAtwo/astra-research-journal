"""Replay a Rapaport M2 route CSV against a separate Kaggle test CSV."""
import argparse
import csv
import hashlib
import json
import re
from collections import defaultdict
from pathlib import Path


def moves(n):
    def matching(first):
        out = list(range(n))
        for i in range(first, n-1, 2):
            out[i], out[i+1] = out[i+1], out[i]
        return tuple(out)
    return dict(I=matching(0), K=matching(1), S=(1, 0, *range(2, n)))


def apply(state, move):
    return tuple(state[i] for i in move)


def balanced_exchange(p, lift=False):
    n = len(p)
    d = [(x-i) % n for i, x in enumerate(p)]
    count, residue = divmod(sum(d), n)
    if residue:
        raise ValueError("unbalanced permutation")
    order = sorted(range(n), key=d.__getitem__, reverse=True)
    unique = count == 0 or d[order[count-1]] > d[order[count]]
    for i in order[:count]:
        d[i] -= n
    q = [i+x for i, x in enumerate(d)]
    lo, hi = min(q), max(q)
    size = hi-lo+1
    tree = [0]*(size+1)

    def prefix(x):
        i = min(size, x-lo+1)
        result = 0
        while i > 0:
            result += tree[i]
            i -= i & -i
        return result

    total = 0
    for j, x in enumerate(q):
        total += j-prefix(x)+prefix(x-n)
        i = x-lo+1
        while i <= size:
            tree[i] += 1
            i += i & -i
    return (total, q, d, unique) if lift else total


class Frames:
    def __init__(self, n):
        self.n = n
        self.id = tuple(range(n))
        self.moves = moves(n)
        self.frames = [self.id]
        for j in range(2*n-1):
            self.frames.append(apply(self.frames[-1], self.moves["I" if j % 2 == 0 else "K"]))
        if len(set(self.frames)) != 2*n or apply(self.frames[-1], self.moves["K"]) != self.id:
            raise ValueError(f"invalid frame cycle for n={n}")
        ring = [0]
        for _ in range(n-1):
            ring.append(self.frames[2][ring[-1]])
        self.ring = ring
        self.rank = {x:i for i,x in enumerate(ring)}
        for h, f in enumerate(self.frames):
            j = h//2
            if set(f[:2]) != {ring[j], ring[(j+1)%n]}:
                raise ValueError("frame/port convention mismatch")

    def floors(self, state):
        best_swap, best_paid = float("inf"), float("inf")
        for h, f in enumerate(self.frames):
            p = [self.rank[f[state[x]]] for x in self.ring]
            c = balanced_exchange(p)
            travel = max(min(h, 2*self.n-h), (3*c-4)//2)
            travel += (h-travel) % 2
            best_swap = min(best_swap, c)
            best_paid = min(best_paid, c+travel)
        return best_swap, best_paid

    def endpoint_floor(self, state):
        n = self.n
        def dist(a, b):
            gap = abs(a-b)
            return min(gap, 2*n-gap)

        def score(h, c, movement=0):
            travel = max(dist(0, h), max(0, (3*c-4)//2) + movement)
            return c + travel + (h-travel) % 2

        def endpoints(q, h):
            return min(min(dist(h, 2*j), dist(h, 2*j+1)) for j in range(n)
                       if q[j] > q[(j+1)%n] + (n if j+1 == n else 0))

        best = float("inf")
        for h, f in enumerate(self.frames):
            p = [self.rank[f[state[x]]] for x in self.ring]
            c, q, d, unique = balanced_exchange(p, lift=True)
            bound = score(h, c)
            if c > 0 and unique:
                inv = [0]*n
                for i, x in enumerate(p):
                    inv[x] = x-d[i]
                movement = endpoints(q, 0) + endpoints(inv, h)
                bound = min(score(h, c, movement), score(h, c+2))
            best = min(best, bound)
        return best

    def replay(self, state, word):
        for token in word:
            state = apply(state, self.moves[token])
        return state == self.id


def state_values(raw, n):
    raw = raw.strip()
    if raw.startswith("["):
        vals = json.loads(raw)
    elif re.fullmatch(r"[0-9]+(?:[ ,;]+[0-9]+)*", raw):
        vals = [int(x) for x in re.split(r"[ ,;]+", raw)]
    else:
        raise ValueError(f"unrecognized permutation encoding: {raw[:60]!r}")
    if not isinstance(vals, list) or len(vals) != n or any(type(x) is not int for x in vals):
        raise ValueError("wrong permutation length or type")
    if set(vals) == set(range(n)):
        return tuple(vals), 0
    if set(vals) == set(range(1, n+1)):
        return tuple(x-1 for x in vals), 1
    raise ValueError("not a permutation")


def tokens(raw):
    raw = raw.strip()
    if re.fullmatch("[IKS]*", raw):
        return tuple(raw)
    if re.fullmatch(r"[IKS](?:\.[IKS])+", raw):
        return tuple(raw.split("."))
    raise ValueError(f"invalid I/K/S route: {raw[:60]!r}")


def read_keyed(path, keys, required):
    with path.open(newline="", encoding="utf-8-sig") as file:
        reader = csv.DictReader(file)
        fields = reader.fieldnames or []
        key = next((x for x in keys if x in fields), None)
        if key is None or any(x not in fields for x in required):
            raise ValueError(f"{path.name}: unexpected header {fields}")
        rows = {}
        for record in reader:
            k = record[key]
            if k is None or not re.fullmatch("[0-9]+", k) or int(k) in rows:
                raise ValueError(f"{path.name}: missing or duplicate ID {k!r}")
            rows[int(k)] = record
        return rows


def sha(path, expected):
    digest = hashlib.sha256(path.read_bytes()).hexdigest()
    if expected is not None and digest != expected:
        raise ValueError(f"{path.name}: SHA-256 mismatch")
    return digest


def audit(test, solution, expected_rows=None, expected_total=None, endpoints=False):
    if test.resolve() == solution.resolve():
        raise ValueError("provide two independent CSV inputs")
    t = read_keyed(test, ["initial_state_id", "id"], [])
    s = read_keyed(solution, ["initial_state_id", "id"], ["solution"])
    if t.keys() != s.keys() or not t or (expected_rows is not None and len(t) != expected_rows):
        raise ValueError("input and solution ID populations do not match expectations")
    groups, rows, models, bases = defaultdict(list), [], {}, set()
    for ident, record in sorted(t.items()):
        n = int(record.get("state_size", record.get("n")))
        p, base = state_values(record.get("initial_state", record.get("permutation")), n)
        if s[ident].get("permutation") is not None:
            if state_values(s[ident]["permutation"], n)[0] != p:
                raise ValueError(f"embedded permutation mismatch at row {ident}")
        bases.add(base)
        word = tokens(s[ident]["solution"])
        if n not in models:
            models[n] = Frames(n)
        f = models[n]
        if not f.replay(p, word):
            raise ValueError(f"row {ident} does not replay to identity")
        swap, lo = f.floors(p)
        hi = len(word)
        if lo > hi:
            raise ValueError(f"bound exceeds replayed witness at row {ident}")
        item = (ident, n, swap, lo, hi, int(lo == hi))
        if endpoints:
            stronger = f.endpoint_floor(p)
            if not lo <= stronger <= hi:
                raise ValueError(f'endpoint floor inconsistent at row {ident}')
            item += (stronger, int(stronger == hi))
        groups[n].append(item)
        rows.append(item)
    if len(bases) != 1:
        raise ValueError("mixed zero/one-based states")
    total = sum(row[4] for row in rows)
    if expected_total is not None and total != expected_total:
        raise ValueError(f"expected total {expected_total}, replayed {total}")
    stats = {n: dict(count=len(g), lower_sum=sum(r[3] for r in g),
                     upper_sum=sum(r[4] for r in g), floor_exact=sum(r[5] for r in g))
             for n, g in sorted(groups.items())}
    if endpoints:
        for n, g in groups.items():
            stats[n].update(endpoint_lower_sum=sum(r[6] for r in g),
                            endpoint_exact=sum(r[7] for r in g),
                            endpoint_improved=sum(r[6] > r[3] for r in g))
    return rows, stats


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("test", type=Path)
    parser.add_argument("solution", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--test-sha")
    parser.add_argument("--solution-sha")
    parser.add_argument("--endpoints", action="store_true", help="compare stricter unique-lift endpoint floor")
    parser.add_argument("--expect-rows", type=int, default=2401)
    parser.add_argument("--expect-total", type=int, default=2480593)
    args = parser.parse_args()
    fingerprints = [sha(args.test, args.test_sha), sha(args.solution, args.solution_sha)]
    rows, stats = audit(args.test, args.solution, args.expect_rows, args.expect_total, args.endpoints)
    with args.output.open("x", encoding="utf-8", newline="") as out:
        writer = csv.writer(out)
        cols = ["id", "n", "swap_floor", "paid_lower_bound", "replayed_upper_bound", "floor_exact"]
        if args.endpoints:
            cols += ["endpoint_lower_bound", "endpoint_exact"]
        writer.writerow(cols)
        writer.writerows(rows)
    print(json.dumps({"test_sha256": fingerprints[0], "solution_sha256": fingerprints[1],
                      "groups": stats}, sort_keys=True))


if __name__ == "__main__":
    main()
