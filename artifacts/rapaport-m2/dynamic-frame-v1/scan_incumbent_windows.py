"""Read-only guard-first scan. Inputs: verified 0-based test permutations and literal IKS paths."""
import argparse,csv,hashlib,json
from universal_windows import compile_table,rewrite_word,literal

def load(path,id_col,value_col):
    with open(path,encoding='utf-8-sig',newline='') as f:
        rows={}
        for row in csv.DictReader(f):
            key=row[id_col]
            if key in rows:raise ValueError(f'duplicate ID: {key}')
            rows[key]=row[value_col]
    return rows
def digest(p):
    with open(p,'rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
def main(args):
    if digest(args.test)!=args.test_sha or digest(args.words)!=args.words_sha:raise ValueError('source hash mismatch')
    starts=load(args.test,args.id_col,args.state_col)
    paths=load(args.words,args.id_col,args.word_col)
    if set(starts)!=set(paths) or len(paths)!=args.expected_rows:raise ValueError('source ID sets or counts differ')
    table,_=compile_table(args.width)
    result=[]
    for j,(key,w) in enumerate(paths.items()):
        if j>=args.rows:break
        state=json.loads(starts[key]);n=len(state)
        goal=tuple(range(n))
        if not isinstance(state,list) or any(type(x) is not int for x in state) or sorted(state)!=list(goal) or any(x not in 'IKS' for x in w):raise ValueError(f'invalid state or move alphabet {key}')
        if tuple(state[i] for i in literal(w,n))!=goal:raise ValueError(f'invalid incumbent {key}')
        after=rewrite_word(w,n,args.width,table) if n>=args.width+3 else w
        if len(after)>len(w) or tuple(state[i] for i in literal(after,n))!=goal:raise ValueError(f'invalid replacement {key}')
        result.append((key,n,len(w),len(after)))
    summary=dict(rows=len(result),eligible=sum(n>=args.width+3 for _,n,_,_ in result),
        improved=sum(a>b for _,_,a,b in result),saved=sum(a-b for _,_,a,b in result),
        old=sum(a for _,_,a,_ in result),new=sum(b for _,_,_,b in result),
        width=args.width,test_sha=args.test_sha,words_sha=args.words_sha)
    print(json.dumps(summary,sort_keys=True))
    return result

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('test');p.add_argument('words')
    p.add_argument('--test-sha',required=True);p.add_argument('--words-sha',required=True)
    p.add_argument('--id-col',required=True);p.add_argument('--state-col',required=True);p.add_argument('--word-col',required=True)
    p.add_argument('--width',type=int,default=10);p.add_argument('--rows',type=int,default=64)
    p.add_argument('--expected-rows',type=int,required=True)
    main(p.parse_args())
