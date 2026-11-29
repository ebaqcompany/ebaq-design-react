# Finds logo files for each airline on Wikimedia Commons and English Wikipedia (infobox image).
import json,urllib.request,urllib.parse,time,sys
UA={'User-Agent':'ebaqdesign-article-graphics/1.0 (logo research)'}
A=[l.split('|') for l in open('airlines.txt').read().strip().split('\n')]
def get(u):
    for i in range(4):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30))
        except Exception as e: time.sleep(3*(i+1))
    return {}
out={}
for slug,name,wiki in A:
    # infobox logo from the enwiki article
    q=get('https://en.wikipedia.org/w/api.php?'+urllib.parse.urlencode({'action':'parse','page':wiki,'prop':'images','format':'json'}))
    imgs=[i for i in q.get('parse',{}).get('images',[]) if 'logo' in i.lower()]
    out[slug]=imgs[:6]
    print(slug, imgs[:6]); time.sleep(0.4)
json.dump(out,open('candidates.json','w'),indent=1)
