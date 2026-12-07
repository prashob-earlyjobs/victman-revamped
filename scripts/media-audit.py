import re,glob,collections,os
root='.next/server/app'
use=collections.defaultdict(set)
for f in glob.glob(root+'/**/*.html',recursive=True):
    route=f[len(root):-5] or '/'
    txt=open(f,errors='ignore').read()
    for m in set(re.findall(r'/(?:hero|clips|media)/[A-Za-z0-9_-]+\.(?:jpg|mp4|png|webp)',txt)):
        stem=m.rsplit('.',1)[0]
        use[stem].add(route)
dups={k:sorted(v) for k,v in use.items() if len(v)>1}
print('pages',len(glob.glob(root+'/**/*.html',recursive=True)),'assets',len(use),'dup',len(dups))
for k,v in sorted(dups.items()): print(k,len(v),v[:8])
order=['/index','/about','/ai-data-collection-india','/collection-partners','/data-collection','/data-operations','/data-security-privacy','/data-types','/faq','/industries','/locations','/quality-assurance','/request-data','/solutions','/tasks']
rank=lambda r: order.index(r) if r in order else 99
fix=collections.defaultdict(list)
for k,v in dups.items():
    v=sorted(v,key=rank)
    for r in v[1:]: fix[r].append(k)
print('--- replace with placeholder')
for r,ks in sorted(fix.items(),key=lambda x:rank(x[0])): print(r,sorted(ks))
allh={f'/hero/{i:02d}' for i in range(1,34)}
allc={'/clips/'+os.path.basename(f)[:-4] for f in glob.glob('public/clips/*.mp4')}
print('unused:',sorted((allh|allc)-set(use)))
