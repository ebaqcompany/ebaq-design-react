# Builds public/content/blog/airline-logos.json (36 airlines, slide format) and adds or updates its index entry.
# Restores the article removed in the Nov 18, 2026 cleanup (commit 826dc9c9). Run from the repo root.
import json, sys, os
sys.path.insert(0,'tools/article-graphics/airline-logos'); import airlines as data
P='public/content/blog/airline-logos.json'
I='/images/blog/airline-logos'
B=data.B
names=lambda a,b:", ".join(x[1] for x in B[a:b])
boards=[("airline-logos-01-north-american-airlines",f"North American airline logos, 01 to 09: {names(0,9)}"),
 ("airline-logos-02-european-airlines",f"European airline logos, 10 to 18: {names(9,18)}"),
 ("airline-logos-03-middle-east-and-asia-pacific-airlines",f"Middle East and Asia-Pacific airline logos, 19 to 27: {names(18,27)}"),
 ("airline-logos-04-low-cost-airlines",f"Low-cost airline logos, 28 to 36: {names(27,36)}")]
title="36 Airline Logos Explained"
desc="36 airline logos explained by a brand designer: Delta, Lufthansa, Emirates, Qantas, easyJet and more, with notes on the symbols, colours and type behind each one."
hero_alt=open('tools/article-graphics/airline-logos/hero_alt.txt').read().strip()
checkin_alt="Airport check-in hall with a row of airline signs: Delta, United, American Airlines, Southwest, Lufthansa, British Airways, SWISS, Iberia, Emirates, Qatar Airways and more"
L=lambda h,t:f'<a href="{h}">{t}</a>'
post={"slug":"airline-logos","url":"/blog/airline-logos","category":"Logo Design","categorySlug":"logo-design","author":"arek-dvornechuck-ebaqdesign",
 "title":title,"date":"Nov 29, 2026","readTime":"14 min read","description":desc,
 "image":{"src":f"{I}/airline-check-in-counters.webp","alt":checkin_alt,"thumbnail":f"{I}/airline-check-in-counters-768w.webp"},
 "seo":{"title":title,"description":desc,"image":f"{I}/airline-check-in-counters-og.webp"},
 "intro":f'<p>The best airline logos are <strong>one simple symbol that works on a tail fin</strong>. An airline logo has to read from a mile away on a plane, tiny on a boarding pass and huge on a terminal wall, so the strongest ones are built around one shape: Lufthansa\'s crane, Qantas\'s kangaroo, Delta\'s triangle or the Swiss cross.</p><figure class="w-richtext-align-center w-richtext-figure-type-image"><div><img loading="lazy" alt="{hero_alt}" src="{I}/airline-logos-hero.webp" width="1920" height="1080" decoding="async"/></div></figure><h2 id="what-makes-good-airline-logo">What makes a good airline logo?</h2><p><strong>A symbol that fits a tail:</strong> the tail fin is the biggest billboard an airline owns, so the best logos have a mark that still reads when it is painted 10 metres tall and seen at an angle.</p><p><strong>National pride:</strong> flag carriers borrow their country\'s flag, animal or emblem, like Air Canada\'s maple leaf, Qatar\'s oryx and Aeroméxico\'s Eagle Knight.</p><p><strong>Colour you can spot at the gate:</strong> most airlines use blue for the sky and trust, so the ones that stand out pick a different colour, like easyJet orange, Emirates red or Wizz Air magenta.</p><p><strong>Type that feels like movement:</strong> italic, wide or slanted letters suggest speed, while calm, evenly spaced capitals suggest safety.</p><p>Below are 36 logos in four groups: North American airlines, European airlines, Middle East and Asia-Pacific airlines, and low-cost airlines. Each logo has a slide with my handwritten notes and a short explanation. For more ideas, see my {L("/blog/luxury-car-logos","luxury car logos")}, my {L("/blog/hotel-logos","hotel logos")} and my guide to {L("/blog/logo-shapes","logo shapes and what they mean")}.</p>',
 "logoRoster":[b[1] for b in B],
 "logoPageImages":[[{"src":f"{I}/{b[0]}.webp","alt":b[1]}] for b in boards],
 "logoTileImages":[{"src":f"{I}/airline-logo-{i+1:02d}-{b[0]}.webp","alt":f"{b[1]} logo with design notes: "+", ".join(n[0] for n in b[6])} for i,b in enumerate(B)],
 "logoResearch":[{"number":f"{i+1:02d}","name":b[1],"officialUrl":b[2],"verifiedFact":b[3],"observations":[b[4],b[5]]} for i,b in enumerate(B)],
 "logoRosterConfig":{
  "tileStyle":"slide",
  "listHeading":"36 airline logos",
  "listIntro":["The boards below show all 36 airline logos in one consistent format, grouped into North American, European, Middle East and Asia-Pacific, and low-cost airlines.","Each logo is reviewed for its design decisions, not for the airline's service, safety record or prices."],
  "sectionNames":["North American airline logos","European airline logos","Middle East and Asia-Pacific airline logos","Low-cost airline logos"],
  "sectionIntroductions":["North American airlines lean on simple symbols and red, white and blue. Delta's triangle, United's globe and American's eagle all work on a tail, while Southwest's heart and Hawaiian's Pualani bring warmth to a corporate category.","Europe's flag carriers are some of the oldest brands in aviation. Lufthansa's crane dates from 1918 and KLM's crown from its royal name, while SWISS, Iberia and Air France turn their national colours into a tail fin or a stripe.","Gulf and Asian carriers use national symbols and calligraphy to signal luxury. Emirates and Etihad pair Arabic and Latin scripts, Qatar has its oryx, and Singapore Airlines, Cathay Pacific and Japan Airlines use a single bird or brush stroke.","Low-cost airlines need to be cheap to paint and impossible to miss. They use one loud colour, like easyJet orange, Ryanair yellow and navy, Wizz Air magenta and Transavia green, and bold, friendly type."],
  "sectionBridge":["This is a visual comparison of airline logos, not a ranking of airlines.","Look at how each logo uses one symbol, one colour and its type to signal safety, national pride or low prices."],
  "entryFallbacks":[["The identity relies on a few clear decisions to stay recognizable.","Notice how the logo would look on a tail fin, a boarding pass and an app icon."]],
  "findings":[{"heading":"Blue means trust","text":"Most airlines use blue for the sky and for safety. Delta, United, Lufthansa, KLM, Finnair and SAS all build on it."},{"heading":"Flags and national symbols","text":"Flag carriers borrow from their country: the Swiss cross, Air Canada's maple leaf, Iberia's red and yellow, Qatar's oryx and Air New Zealand's koru."},{"heading":"Birds and animals fly well","text":"Cranes, geese, kangaroos and oryxes give an airline a symbol people can describe in one word, which makes it easy to remember."},{"heading":"Low-cost means loud colour","text":"easyJet, Ryanair, Wizz Air, Transavia and Vueling each own one bright colour, so a cheap plane is still recognisable across the airport."}],
  "checklistHeading":"A practical checklist for an airline or travel logo",
  "checklistItems":["Does the symbol still work painted huge on a tail fin?","Is it readable tiny on a boarding pass and an app icon?","Does it use one colour you can own at a busy airport?","Does it say something about where you come from or what you stand for?","Will it still feel modern in 20 years, like Lufthansa's 1918 crane?"],
  "conclusionHtml":"<h2 id=\"conclusion\">Building a travel or aviation brand?</h2><p>I design brand identities for startups and travel brands, from the logo and symbol to the colours, typography and brand guidelines. See how I branded <a href=\"/work/airport-executive\">Airport Executive</a>, a premium airport transfer service.</p><p>See my <a href=\"/work\"><strong>past work</strong></a> and <a href=\"/start\"><strong>schedule a call</strong></a> to discuss your project.</p>"},
 "faq":[
  {"question":"What makes a good airline logo?","answer":"A good airline logo is built around one simple symbol that still reads on a tail fin, a boarding pass and an app icon. It usually uses one strong colour and type that feels safe or fast."},
  {"question":"Why are so many airline logos blue?","answer":"Blue suggests the sky, calm and safety, which is what nervous passengers want to feel. That is also why airlines that pick another colour, like easyJet orange or Emirates red, stand out."},
  {"question":"Why do airlines use birds and animals in their logos?","answer":"A bird or animal gives an airline a symbol people can name in one word. Lufthansa's crane, Japan Airlines' crane, Turkish Airlines' goose and the Qantas kangaroo are easy to remember and fit a tail fin."},
  {"question":"Which airline logo is the oldest?","answer":"Lufthansa's crane was drawn by Otto Firle in 1918, and KLM has flown under its original name since 1919. Both logos have been redrawn many times but keep their original idea."},
  {"question":"How much does an airline or travel logo cost?","answer":"A large airline rebrand can cost millions with a big agency. For a travel startup, I design a complete brand identity in one week for a flat $3,000, including the logo, colours, typography and guidelines."}],
 "tags":["airline logos","airline brands","aviation logos","travel logos","logo design"],
}
if os.path.exists('public/images/blog/airline-logos/cover-collage.webp'):
    C=I; post['image']={**post['image'],"src":f"{C}/cover-collage.webp","thumbnail":f"{C}/cover-collage-768w.webp","alt":open('tools/article-graphics/airline-logos/cover_alt.txt').read().strip()}; post['seo']['image']=f"{C}/cover-collage-og.webp"
    credit=open('tools/article-graphics/airline-logos/cover_credit.html').read().strip() if os.path.exists('tools/article-graphics/airline-logos/cover_credit.html') else ''
    if credit: post['logoRosterConfig']['conclusionHtml']+=credit

# Collage cover (saved from tools/cover-generator): keep it as the cover and credit its photo.
if os.path.exists(f'public/images/blog/airline-logos/cover-collage.webp'):
    _d='tools/article-graphics/airline-logos'
    post['image']={**post['image'],"src":f"/images/blog/airline-logos/cover-collage.webp","thumbnail":f"/images/blog/airline-logos/cover-collage-768w.webp","alt":open(_d+'/cover_collage_alt.txt').read().strip()}
    post['seo']['image']=f"/images/blog/airline-logos/cover-collage-og.webp"
    _c=open(_d+'/cover_credit.html').read().strip()
    if _c not in post['logoRosterConfig']['conclusionHtml']: post['logoRosterConfig']['conclusionHtml']+=_c
json.dump(post,open(P,'w'),ensure_ascii=False,indent=2)
idx=json.load(open('public/content/blog/index.json'))
entry={k:post[k] for k in ('slug','url','title','description','category','categorySlug','readTime','date','image')}
pos=next((i for i,x in enumerate(idx) if x['slug']=='airline-logos'),None)
if pos is None: idx.insert(0,entry)
else: idx[pos]=entry
json.dump(idx,open('public/content/blog/index.json','w'),ensure_ascii=False,indent=2)
print('ok', len(B))
