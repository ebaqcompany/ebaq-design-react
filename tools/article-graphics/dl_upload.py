# Downloads Wikimedia files straight from upload.wikimedia.org (md5 path), trying Commons then English Wikipedia.
# Usage: python3 dl_upload.py <dir>  (reads <dir>/chosen.txt "slug File_name.ext", skips existing)
import hashlib,urllib.request,urllib.parse,time,sys,os
d=sys.argv[1]; UA={'User-Agent':'ebaqdesign-article-graphics/1.0 (logo research)'}
for l in open(f'{d}/chosen.txt').read().strip().split('\n'):
    s,f=l.split(' ',1); f=f.replace(' ','_'); ext=f.rsplit('.',1)[1].lower(); out=f'{d}/logos/{s}.{ext}'
    if os.path.exists(out) and os.path.getsize(out)>200: continue
    h=hashlib.md5(f.encode()).hexdigest(); ok=False
    for proj in ('commons','en'):
        u=f'https://upload.wikimedia.org/wikipedia/{proj}/{h[0]}/{h[:2]}/{urllib.parse.quote(f)}'
        try: data=urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=40).read(); open(out,'wb').write(data); print('ok',s,proj,len(data)); ok=True; break
        except Exception as e: pass
    if not ok: print('FAIL',s,f)
    time.sleep(1)
