import base64,gzip,io,zipfile,re,json,hashlib
from pathlib import Path
def sha(data): return hashlib.sha256(data).hexdigest()
p=Path('a1495.b64').read_bytes()
a=base64.b64decode(b''.join(p.split()),validate=True)
assert sha(a)=='c33d3966b84a5c862839cb3df59a83e591203ff9b0a27e292d9950e81ad2380f'
with zipfile.ZipFile(io.BytesIO(a)) as z:
    assert z.getinfo('submission.csv').file_size<=8_000_000
    s=z.read('submission.csv')
    assert sha(s)=='0f2b0c359ddf4b4c19f4ede77e16f0a26725a947035a504cadfb7e9dad4529ae'
    Path('base1495.csv').write_bytes(s)
    print('baseline',len(s),repr(s.splitlines()[0]),repr(s.splitlines()[1][:75]))
for n,k,h in [
('1063','patch_2481063_from_1495.jsonl','665e941fbb53d5b60c63995bda65f02d57f65ef55d4a241861d7a8e2aa9ae165'),
('1037','combined_round4_finished.jsonl','56e8aa911ea668cba751d4f4e893eebe9e8ee06b2712743693cf5216dc778cf7')]:
    md=Path(f'a{n}.md').read_text()
    m=re.search(r'const packed=(\[.*?\])\.join\(""\);',md,re.S)
    if not m:
        m=re.search(r'=\s*(\[\s*"H4sI[\s\S]*?\])\.join\(""\);',md)
    b=base64.b64decode(''.join(json.loads(re.sub(r',\s*\]$',']',m[1]))),validate=True)
    with gzip.GzipFile(fileobj=io.BytesIO(b)) as f: raw=f.read(16_000_001)
    assert len(raw)<=16_000_000
    x=json.loads(raw)[k].encode()
    assert sha(x)==h
    Path(f'patch{n}.jsonl').write_bytes(x)
    for line in x.splitlines()[:3]:
        o=json.loads(line)
        print(n,[(i,str(v)[:115]) for i,v in o.items()])
