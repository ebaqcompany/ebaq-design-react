# Builds public/content/blog/insurance-logos.json (27 insurance logos, slide format) and adds or updates its index entry.
# New article, Nov 30, 2026. Run from the repo root.
import json, sys, os
T='tools/article-graphics/insurance-logos'
sys.path.insert(0,T); import data
P='public/content/blog/insurance-logos.json'
I='/images/blog/insurance-logos'
B=data.B
names=lambda a,b:", ".join(x[1] for x in B[a:b])
boards=[("insurance-logos-01-home-and-auto-insurers",f"Home and auto insurance logos, 01 to 09: {names(0,9)}"),
 ("insurance-logos-02-global-and-life-insurers",f"Global and life insurance logos, 10 to 18: {names(9,18)}"),
 ("insurance-logos-03-insurtech-and-health-insurers",f"Insurtech and health insurance logos, 19 to 27: {names(18,27)}")]
title="27 Insurance Logos Explained"
desc="27 insurance logos explained by a brand designer: State Farm, Allstate, Travelers, Allianz, AXA, MetLife, Lemonade, Root, Oscar and more, with notes on the symbols, type and colour behind each one."
hero_alt=open(f'{T}/hero_alt.txt').read().strip()
L=lambda h,t:f'<a href="{h}">{t}</a>'
fig=lambda src,alt:f'<figure class="w-richtext-align-center w-richtext-figure-type-image"><div><img loading="lazy" alt="{alt}" src="{src}" width="1920" height="1080" decoding="async"/></div></figure>'
post={"slug":"insurance-logos","url":"/blog/insurance-logos","category":"Logo Design","categorySlug":"logo-design","author":"arek-dvornechuck-ebaqdesign",
 "title":title,"date":"Nov 30, 2026","readTime":"12 min read","description":desc,
 "image":{"src":f"{I}/insurance-logos-hero.webp","alt":hero_alt,"thumbnail":f"{I}/insurance-logos-hero-768w.webp"},
 "seo":{"title":title,"description":desc,"image":f"{I}/insurance-logos-hero-og.webp"},
 "intro":f'<p>An insurance logo has one job: make a stranger trust you with their house, their car or their family before they read a single policy. That is why the best insurance logos are built from <strong>symbols of protection, steady colours and very clear names</strong>.</p>{fig(f"{I}/insurance-logos-hero.webp",hero_alt)}<h2 id="what-makes-good-insurance-logo">What makes a good insurance logo?</h2><p><strong>A symbol of protection:</strong> hands, umbrellas, shields, rocks and statues all say the same thing, that someone is looking after you. Allstate, Travelers, Farmers and Prudential built their brands on them.</p><p><strong>Calm, trustworthy colour:</strong> blue dominates the category because it feels stable. Red works when it is warm and friendly, like State Farm, and green or orange signal a newer, simpler kind of insurer.</p><p><strong>A clear, readable name:</strong> people find insurers by searching and calling, so the name has to be easy to read on a phone screen, an agent\'s window and an ID card.</p><p><strong>A personality that fits the buyer:</strong> century-old insurers lean on heritage, while insurtech startups like Lemonade, Root and Oscar look like friendly apps.</p><p>Below are 27 logos in three groups: home and auto insurers, global and life insurers, and insurtech and health insurers. Each logo has a slide with my handwritten notes and a short explanation. For more, see my {L("/blog/bank-logos","bank logos")}, my {L("/blog/fintech-logos","fintech logos")} and my {L("/blog/healthcare-logos","healthcare logos")}.</p>',
 "logoRoster":[b[1] for b in B],
 "logoPageImages":[[{"src":f"{I}/{b[0]}.webp","alt":b[1]}] for b in boards],
 "logoTileImages":[{"src":f"{I}/insurance-logo-{i+1:02d}-{b[0]}.webp","alt":f"{b[1]} logo with design notes: "+", ".join(n[0] for n in b[6])} for i,b in enumerate(B)],
 "logoResearch":[{"number":f"{i+1:02d}","name":b[1],"officialUrl":b[2],"verifiedFact":b[3],"observations":[b[4],b[5]]} for i,b in enumerate(B)],
 "logoRosterConfig":{
  "tileStyle":"slide",
  "listHeading":"27 insurance logos",
  "listIntro":["The boards below show all 27 insurance logos in one consistent format, grouped into home and auto insurers, global and life insurers, and insurtech and health insurers.","Each logo is reviewed for its design decisions, not for the company's prices, coverage or claims record."],
  "sectionNames":["Home and auto insurance logos","Global and life insurance logos","Insurtech and health insurance logos"],
  "sectionIntroductions":["America's big home and auto insurers sell through agents and TV ads, so their logos have to be recognised in a second. State Farm, Allstate, Travelers and The Hartford each own one simple symbol, while GEICO and Progressive rely on bold, fast wordmarks.","Global and life insurers carry long histories, and their logos show it: Generali's winged lion, Prudential's rock and Zurich's Z. Newer refreshes like MetLife's M and Allianz's three bars keep the meaning but drop the detail.","Insurtech startups and health insurers want to feel simple and human. Lemonade, Root, Hippo and Oscar use friendly lowercase type and bright colours that look more like apps than insurance companies."],
  "sectionBridge":["This is a visual comparison of insurance logos, not a ranking of insurers.","Look at how each logo signals protection and trust: with a symbol, a colour or simply a calm, readable name."],
  "entryFallbacks":[["The identity relies on a few clear decisions to stay recognizable.","Notice how the logo would look on an agent's window, an app icon and an insurance card."]],
  "findings":[{"heading":"Protection is the big idea","text":"Allstate's hands, Travelers' umbrella, Farmers' shield and Prudential's rock all turn the promise of protection into one picture."},{"heading":"Blue is the default","text":"GEICO, Progressive, Allianz, AXA, Zurich and Aviva all use blue. Brands that break away, like State Farm's red and Root's orange, stand out on a crowded comparison page."},{"heading":"Mascots stay out of the logo","text":"GEICO's gecko and Progressive's Flo live in the ads, and MetLife dropped Snoopy in 2016. Aflac is the rare insurer that put its duck inside the logo."},{"heading":"Insurtechs look like apps","text":"Lemonade, Root, Hippo and Oscar use friendly lowercase type and one bright colour, so a buyer expects a fast, simple app instead of paperwork."}],
  "checklistHeading":"A practical checklist for an insurance logo",
  "checklistItems":["Does it feel trustworthy at first glance, before anyone reads the name?","Is the name easy to read on a phone screen, a card and an office window?","If you use a symbol, does it suggest protection without looking like a cliché shield?","Do you own a colour, or do you disappear among the blue insurers?","Does the style fit your buyer: heritage and stability, or a fast, friendly app?"],
  "conclusionHtml":"<h2 id=\"conclusion\">Need a logo for your insurance company?</h2><p>In insurance, <strong>trust is the product</strong>. Your logo is often the first thing a customer sees on a comparison site or an agent's window, and it has to make them feel safe in a second.</p><p>I design brand identities for insurers, insurtech startups and financial companies, from the logo and colours to the app icon, cards and brand guidelines.</p><p>See my <a href=\"/work\"><strong>past work</strong></a> and <a href=\"/start\"><strong>schedule a call</strong></a> to discuss your project.</p>"},
 "faq":[
  {"question":"What makes a good insurance logo?","answer":"A good insurance logo signals trust and protection at first glance. It uses a calm colour, a clear name and, if it has a symbol, one simple image like hands, an umbrella or a shield that still reads small on a phone or an insurance card."},
  {"question":"What colours do insurance companies use in their logos?","answer":"Blue is the most common because it feels stable and trustworthy, used by GEICO, Progressive, Allianz, AXA and Zurich. Red feels warm and friendly, like State Farm and Travelers, and insurtechs often pick green, orange or purple to look new."},
  {"question":"Which insurance companies have a symbol in their logo?","answer":"Well-known examples include State Farm's three ovals, Allstate's cupped hands, Travelers' red umbrella, The Hartford's stag, Prudential's Rock of Gibraltar, Liberty Mutual's Statue of Liberty and Generali's winged lion."},
  {"question":"Should an insurance startup logo look like a traditional insurer?","answer":"Not necessarily. Lemonade, Root, Hippo and Oscar look like friendly tech brands on purpose, to promise a simpler experience. Keep it trustworthy, though: clear type and a consistent colour matter more than a clever symbol."},
  {"question":"How much does an insurance logo cost?","answer":"Prices range from a few hundred dollars for a template to tens of thousands with a large agency. I design a complete brand identity in one week for a flat $3,000, including the logo, colours, typography and guidelines."}],
 "tags":["insurance logos","insurance company logos","insurance logo design","insurtech logos","logo design"],
}

# Collage cover (saved from tools/cover-generator): keep it as the cover and credit its photo.
if os.path.exists('public/images/blog/insurance-logos/cover-collage.webp'):
    post['image']={**post['image'],"src":f"{I}/cover-collage.webp","thumbnail":f"{I}/cover-collage-768w.webp","alt":open(f'{T}/cover_collage_alt.txt').read().strip()}
    post['seo']['image']=f"{I}/cover-collage-og.webp"
    if os.path.exists(f'{T}/cover_credit.html'):
        _c=open(f'{T}/cover_credit.html').read().strip()
        if _c not in post['logoRosterConfig']['conclusionHtml']: post['logoRosterConfig']['conclusionHtml']+=_c
json.dump(post,open(P,'w'),ensure_ascii=False,indent=2)
idx=json.load(open('public/content/blog/index.json'))
entry={k:post[k] for k in ('slug','url','title','description','category','categorySlug','readTime','date','image')}
pos=next((i for i,x in enumerate(idx) if x['slug']=='insurance-logos'),None)
if pos is None: idx.insert(0,entry)
else: idx[pos]=entry
json.dump(idx,open('public/content/blog/index.json','w'),ensure_ascii=False,indent=2)
print('ok', len(B))
