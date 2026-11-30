# Builds public/content/blog/construction-logos.json (27 construction logos, slide format), replacing the Jan 2026 version.
# Writes the blog index entry to tools/article-graphics/construction-logos-2026/index_entry.json (merged into index.json separately).
# Run from the repo root.
import json, sys, os
sys.path.insert(0,'tools/article-graphics/construction-logos-2026'); import data
T='tools/article-graphics/construction-logos-2026'
P='public/content/blog/construction-logos.json'
I='/images/blog/construction-logos'
B=data.B
names=lambda a,b:", ".join(x[1] for x in B[a:b])
boards=[("construction-logos-01-general-contractors",f"General contractor logos, 01 to 09: {names(0,9)}"),
 ("construction-logos-02-global-builders-and-engineers",f"Global builder and engineering firm logos, 10 to 18: {names(9,18)}"),
 ("construction-logos-03-equipment-and-materials",f"Construction equipment and materials logos, 19 to 27: {names(18,27)}")]
title="27 Construction Logos Explained"
desc="27 construction logos explained by a brand designer: Turner, Skanska, Bechtel, AECOM, Caterpillar, JCB, Hilti and more, with notes on the type, colour and symbols behind each one."
hero_alt=open(f'{T}/hero_alt.txt').read().strip()
cover_alt=open(f'{T}/cover_alt.txt').read().strip()
L=lambda h,t:f'<a href="{h}">{t}</a>'
fig=lambda src,alt:f'<figure class="w-richtext-align-center w-richtext-figure-type-image"><div><img loading="lazy" alt="{alt}" src="{src}" width="1920" height="1080" decoding="async"/></div></figure>'
post={"slug":"construction-logos","url":"/blog/construction-logos","category":"Logo Design","categorySlug":"logo-design","author":"arek-dvornechuck-ebaqdesign",
 "title":title,"date":"Nov 29, 2026","readTime":"12 min read","description":desc,
 "image":{"src":f"{I}/construction-logos-cover.webp","alt":cover_alt,"thumbnail":f"{I}/construction-logos-cover-768w.webp"},
 "seo":{"title":title,"description":desc,"image":f"{I}/construction-logos-cover-og.webp"},
 "intro":f'<p>The best construction logos look like they could hold up a building: <strong>heavy type, strong colour and almost no decoration</strong>. A construction company sells reliability, so its logo has to say strength, stability and precision before anyone reads the name.</p>{fig(f"{I}/construction-logos-hero.webp",hero_alt)}<h2 id="what-makes-good-construction-logo">What makes a good construction logo?</h2><p><strong>Bold, heavy type:</strong> most top builders use a thick sans serif, like Turner\'s near-Helvetica Black wordmark, because heavy letters feel solid and dependable.</p><p><strong>Colour you can see on a site:</strong> safety yellow, orange and red work on hoardings, hard hats and machines, which is why Caterpillar, JCB, Kiewit and Hilti own them.</p><p><strong>Simple shapes that survive dirt and distance:</strong> a construction logo is painted on cranes, stitched on vests and printed on signs, so fine detail disappears fast.</p><p><strong>One idea that suggests building:</strong> stepped blocks, an arc like a bridge or a base line under the name can hint at structure without drawing a house or a hammer.</p><p>Below are 27 logos in three groups: general contractors, global builders and engineers, and equipment and materials brands. Each logo has a slide with my handwritten notes and a short explanation. For more ideas, see my {L("/blog/architecture-logos","architecture firm logos")}, my {L("/blog/b2b-logos","B2B logos")} and my guide to {L("/blog/logo-fonts","choosing a logo font")}.</p>',
 "logoRoster":[b[1] for b in B],
 "logoPageImages":[[{"src":f"{I}/{b[0]}.webp","alt":b[1]}] for b in boards],
 "logoTileImages":[{"src":f"{I}/construction-logo-{i+1:02d}-{b[0]}.webp","alt":f"{b[1]} logo with design notes: "+", ".join(n[0] for n in b[6])} for i,b in enumerate(B)],
 "logoResearch":[{"number":f"{i+1:02d}","name":b[1],"officialUrl":b[2],"verifiedFact":b[3],"observations":[b[4],b[5]]} for i,b in enumerate(B)],
 "logoRosterConfig":{
  "tileStyle":"slide",
  "listHeading":"27 construction logos",
  "listIntro":["The boards below show all 27 construction logos in one consistent format, grouped into general contractors, global builders and engineers, and equipment and materials brands.","Each logo is reviewed for its design decisions, not for the quality of the company's projects."],
  "sectionNames":["General contractor logos","Global builder and engineering logos","Equipment and materials logos"],
  "sectionIntroductions":["America's big general contractors mostly use heavy wordmarks in navy, black or orange. Turner, Gilbane and Clark rely on type alone, while Whiting-Turner, Bechtel and Mortenson add one shape that hints at building.","Global builders and engineering firms need logos that work in many countries and on huge projects. Skanska, AECOM and Fluor use wide, confident capitals, and Vinci, Bouygues and PCL add a single bold shape or colour.","Equipment and materials brands live on machines, tools and bags of cement, so they use loud colours and very heavy letters. Caterpillar, JCB, DeWalt and Hilti are recognisable from across a building site."],
  "sectionBridge":["This is a visual comparison of construction logos, not a ranking of companies.","Look at how each logo uses weight, colour and one simple shape to signal strength and reliability."],
  "entryFallbacks":[["The identity relies on a few clear decisions to stay recognizable.","Notice how the logo would look on a hard hat, a crane and a site hoarding."]],
  "findings":[{"heading":"Heavy type wins","text":"Turner, Skanska, AECOM, Caterpillar and Liebherr all use very bold letters. Thick type feels as solid as the buildings and machines behind it."},{"heading":"Safety colours are brand colours","text":"Yellow, orange and red come straight from the job site. Kiewit, JCB, DeWalt, Hilti and Whiting-Turner turned safety colours into their identity."},{"heading":"Symbols are rare and simple","text":"When builders add a symbol, it is one shape: Bechtel's arc, Mortenson's stepped blocks, Caterpillar's triangle or Vinci's red blocks."},{"heading":"Boxes and panels help on site","text":"Clark, Suffolk, Hilti, JCB and DeWalt put their names in solid boxes, which keeps the logo readable on dirty, busy backgrounds."}],
  "checklistHeading":"A practical checklist for a construction logo",
  "checklistItems":["Is the type heavy enough to read on a crane or a site hoarding?","Does it still work in one colour, stitched on a vest or stamped on a tool?","Do you own one colour that stands out on a busy job site?","If you use a symbol, is it one simple shape rather than a hammer or a house?","Does it look trustworthy next to big names on a tender document?"],
  "conclusionHtml":"<h2 id=\"conclusion\">Need a logo for your construction company?</h2><p>In construction, a <strong>strong brand is as important as a strong foundation</strong>. Clients, architects and tender panels judge you before they read your bid.</p><p>I design brand identities for construction, engineering and real estate companies, from the logo and colours to site signage, vehicles and brand guidelines.</p><p>See my <a href=\"/work\"><strong>past work</strong></a> and <a href=\"/start\"><strong>schedule a call</strong></a> to discuss your project.</p>"},
 "faq":[
  {"question":"What makes a good construction logo?","answer":"A good construction logo uses heavy, simple type, one strong colour and little or no decoration. It has to stay readable on cranes, hard hats, vests and site hoardings, often from far away and covered in dust."},
  {"question":"What colours are best for a construction company logo?","answer":"Navy and black suggest reliability, while yellow, orange and red come from job-site safety colours and stand out on machines and signs. Pick one main colour you can own and use it everywhere."},
  {"question":"Should a construction logo include a symbol?","answer":"It is optional. Many leading contractors use only a wordmark. If you add a symbol, keep it to one simple shape, like an arc, a block or a base line, and avoid clichés like hammers, houses and cranes."},
  {"question":"What fonts work for construction logos?","answer":"Heavy sans serifs, condensed capitals and wide geometric letters work best. They feel solid and stay readable when printed small or painted large."},
  {"question":"How much does a construction logo cost?","answer":"Prices range from a few hundred dollars for a template to tens of thousands with a large agency. I design a complete brand identity in one week for a flat $3,000, including the logo, colours, typography and guidelines."}],
 "tags":["construction logos","construction company logos","contractor logos","building company logos","logo design"],
}

# Collage cover (saved from tools/cover-generator): keep it as the cover and credit its photo.
if os.path.exists(f'public/images/blog/construction-logos/cover-collage.webp'):
    _d='tools/article-graphics/construction-logos-2026'
    post['image']={**post['image'],"src":f"/images/blog/construction-logos/cover-collage.webp","thumbnail":f"/images/blog/construction-logos/cover-collage-768w.webp","alt":open(_d+'/cover_collage_alt.txt').read().strip()}
    post['seo']['image']=f"/images/blog/construction-logos/cover-collage-og.webp"
    _c=open(_d+'/cover_credit.html').read().strip()
    if _c not in post['logoRosterConfig']['conclusionHtml']: post['logoRosterConfig']['conclusionHtml']+=_c
json.dump(post,open(P,'w'),ensure_ascii=False,indent=2)
entry={k:post[k] for k in ('slug','url','title','description','category','categorySlug','readTime','date','image')}
json.dump(entry,open(f'{T}/index_entry.json','w'),ensure_ascii=False,indent=2)
print('ok', len(B))
