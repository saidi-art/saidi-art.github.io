import json,sys,os
BASE=os.path.join(os.path.dirname(__file__),'..','..','sphere-staging','assets','anim','sphere-demo-strings.%s.json')
def flat(o,p=''):
    ks=set()
    if isinstance(o,dict):
        for k,v in o.items(): ks|=flat(v,p+'/'+k)
    elif isinstance(o,list):
        for i,v in enumerate(o): ks|=flat(v,p+'/'+str(i))
    else: ks.add(p)
    return ks
def walk(o,p='',num=None,out=None):
    if out is None: out=[]
    if isinstance(o,dict):
        for k,v in o.items(): walk(v,p+'/'+k,num,out)
    elif isinstance(o,list):
        for i,v in enumerate(o): walk(v,p+'/'+str(i),num,out)
    else:
        if p.split('/')[-1] in ('duration','start','end') and isinstance(o,(int,float)):
            out.append((p,o))
        if p.endswith('/faster'):
            out.append((p,json.dumps(o)))
    return out
langs=['en','fr','ar']
bad=False
data={}
for l in langs:
    f=BASE.replace('%s',l)
    if not os.path.exists(f):
        print('MISSING FILE',f); sys.exit(1)
    data[l]=json.load(open(f,encoding='utf-8'))
keys={l:flat(data[l]) for l in langs}
for l in langs[1:]:
    miss=keys['en']-keys[l]; extra=keys[l]-keys['en']
    if miss: print(l,'missing keys:',sorted(miss)); bad=True
    if extra: print(l,'extra keys:',sorted(extra)); bad=True
en_num={p:v for p,v in walk(data['en'])}
for l in langs[1:]:
    ln={p:v for p,v in walk(data[l])}
    for p,v in en_num.items():
        if ln.get(p)!=v:
            print(l,'timing/value mismatch at',p,':',ln.get(p),'!=',v); bad=True
print('i18n strings check:', 'FAIL' if bad else 'OK')
sys.exit(1 if bad else 0)
