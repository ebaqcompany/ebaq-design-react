# Downloads the chosen logo file for each slug: <dir>/chosen.txt lines "slug File_name.ext" (skips slugs already present).
import urllib.request,urllib.parse,time,sys,os
d=sys.argv[1]; UA={'User-Agent':'ebaqdesign-article-graphics/1.0 (logo research)'}
for l in open(f'{d}/chosen.txt').read().strip().split('\n'):
    s,f=l.split(' ',1); ext=f.rsplit('.',1)[1].lower(); out=f'{d}/logos/{s}.{ext}'
    if os.path.exists(out) and os.path.getsize(out)>200: continue
    for i in range(5):
        try:
            data=urllib.request.urlopen(urllib.request.Request('https://en.wikipedia.org/wiki/Special:FilePath/'+urllib.parse.quote(f),headers=UA),timeout=40).read()
            if data[:200].lstrip().lower().startswith(b'<!doctype html'): raise Exception('html')
            open(out,'wb').write(data); print('ok',s,len(data)); break
        except Exception as e: print('retry',s,e); time.sleep(10*(i+1))
    time.sleep(3)
