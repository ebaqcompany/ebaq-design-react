# For each "slug|name|wiki" line in <dir>/list.txt, lists logo-like images on the English Wikipedia article (slow, rate-limit safe).
import json,urllib.request,urllib.parse,time,sys
d=sys.argv[1]; UA={'User-Agent':'ebaqdesign-article-graphics/1.0 (logo research)'}
skip=['Commons-logo','Wiki','Flag_of','OOjs','Semi-protection','Ambox','Question','Edit-clear','Folder','Portal','Industry5','Symbol_','Crystal_Clear','Nuvola','Disambig','Increase','Decrease','Steady','Red_pog','Lock-','Padlock','Office-building','Text_document','People_icon','Globe','Emblem-','Camera-photo']
out={}
for l in open(f'{d}/list.txt').read().strip().split('\n'):
    s,n,w=l.split('|'); p={}
    for i in range(5):
        try: p=json.load(urllib.request.urlopen(urllib.request.Request('https://en.wikipedia.org/w/api.php?action=parse&prop=images&format=json&redirects=1&page='+w,headers=UA),timeout=30)); break
        except Exception as e: time.sleep(10*(i+1))
    imgs=[x for x in p.get('parse',{}).get('images',[]) if x.lower().endswith(('.svg','.png')) and not any(k in x for k in skip)]
    logo=[x for x in imgs if 'logo' in x.lower() or 'wordmark' in x.lower()]
    out[s]=(logo or imgs)[:5]; print(s, out[s], 'ERR' if not p else ''); time.sleep(2.5)
json.dump(out,open(f'{d}/candidates.json','w'),indent=1)
