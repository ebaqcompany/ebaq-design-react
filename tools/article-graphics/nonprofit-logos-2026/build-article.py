# Builds public/content/blog/nonprofit-logos.json (27 nonprofit logos, slide format) and writes its index entry
# to tools/article-graphics/nonprofit-logos-2026/index_entry.json (the parent merges it into index.json).
# Rebuild of the Jan 2026 article (9 logos); keeps its strategy-first advice and its simple/memorable/appropriate test.
# Run from the repo root.
import json, sys, os
T='tools/article-graphics/nonprofit-logos-2026'
sys.path.insert(0,T); import data
P='public/content/blog/nonprofit-logos.json'
I='/images/blog/nonprofit-logos'
B=data.B
names=lambda a,b:", ".join(x[1] for x in B[a:b])
boards=[("nonprofit-logos-01-humanitarian-and-health",f"Humanitarian and health nonprofit logos, 01 to 09: {names(0,9)}"),
 ("nonprofit-logos-02-environment-and-animals",f"Environment and animal nonprofit logos, 10 to 18: {names(9,18)}"),
 ("nonprofit-logos-03-community-rights-and-education",f"Community, rights and education nonprofit logos, 19 to 27: {names(18,27)}")]
title="27 Nonprofit Logos Explained"
desc="27 nonprofit logos explained by a brand designer: WWF, UNICEF, Red Cross, Feeding America, Amnesty International, charity: water and more, with notes on what makes each one work."
hero_alt=open(f'{T}/hero_alt.txt').read().strip()
cover_alt=open(f'{T}/cover_alt.txt').read().strip()
L=lambda h,t:f'<a href="{h}">{t}</a>'
fig=lambda src,alt:f'<figure class="w-richtext-align-center w-richtext-figure-type-image"><div><img loading="lazy" alt="{alt}" src="{src}" width="1920" height="1080" decoding="async"/></div></figure>'
post={"slug":"nonprofit-logos","url":"/blog/nonprofit-logos","category":"Logo Design","categorySlug":"logo-design","author":"arek-dvornechuck-ebaqdesign",
 "title":title,"date":"Nov 29, 2026","readTime":"12 min read","description":desc,
 "image":{"src":f"{I}/nonprofit-logos-cover.webp","alt":cover_alt,"thumbnail":f"{I}/nonprofit-logos-cover-768w.webp"},
 "seo":{"title":title,"description":desc,"image":f"{I}/nonprofit-logos-cover-og.webp"},
 "intro":f'<p>A good nonprofit logo helps you <strong>connect with donors and remind supporters what you stand for</strong>. The best ones turn a mission into one simple, human symbol: WWF\'s panda, Habitat for Humanity\'s people-shaped house or Feeding America\'s wheat stalk.</p>{fig(f"{I}/nonprofit-logos-hero.webp",hero_alt)}<h2 id="what-makes-good-nonprofit-logo">What makes a good nonprofit logo?</h2><p><strong>A symbol that tells the mission:</strong> a panda for wildlife, a water can for clean water, a candle for human rights. People should get the cause in a second.</p><p><strong>Warmth and humanity:</strong> hands, figures, children and handwriting appear again and again, because a nonprofit asks people to care, not just to buy.</p><p><strong>Cheap to reproduce:</strong> nonprofit logos end up on t-shirts, tote bags, collection tins and volunteer badges, so one or two flat colours work best.</p><p><strong>Simple, memorable, appropriate:</strong> my three rules for judging any logo concept apply to nonprofits exactly as they do to companies.</p><p>Remember that <strong>design without strategy is just art</strong>. Before you design, get clear on who you are and who you need to reach, ideally in a {L("/blog/branding-workshop","brand strategy workshop")}.</p><p>Below are 27 logos in three groups: humanitarian and health, environment and animals, and community, rights and education. Each logo has a slide with my handwritten notes and a short explanation. For more, see my {L("/blog/animal-logos","animal logos")}, my {L("/blog/pictorial-mark-logos","pictorial mark logos")} and my guide to {L("/blog/logo-redesign","redesigning a logo")}.</p>',
 "logoRoster":[b[1] for b in B],
 "logoPageImages":[[{"src":f"{I}/{b[0]}.webp","alt":b[1]}] for b in boards],
 "logoTileImages":[{"src":f"{I}/nonprofit-logo-{i+1:02d}-{b[0]}.webp","alt":f"{b[1]} logo with design notes: "+", ".join(n[0] for n in b[6])} for i,b in enumerate(B)],
 "logoResearch":[{"number":f"{i+1:02d}","name":b[1],"officialUrl":b[2],"verifiedFact":b[3],"observations":[b[4],b[5]]} for i,b in enumerate(B)],
 "logoRosterConfig":{
  "tileStyle":"slide",
  "listHeading":"27 nonprofit logos",
  "listIntro":["The boards below show all 27 nonprofit logos in one consistent format, grouped into humanitarian and health, environment and animals, and community, rights and education.","Each logo is reviewed for its design decisions, not for the work of the organisation behind it."],
  "sectionNames":["Humanitarian and health nonprofit logos","Environment and animal nonprofit logos","Community, rights and education nonprofit logos"],
  "sectionIntroductions":["Humanitarian organisations use simple human symbols that work in any country: a cross, a running figure, a child with raised arms, a circle of hands. Many use red or orange so they are easy to spot in a crisis.","Environmental and animal groups lean on nature itself: WWF's panda, the Sierra Club's sequoia, the Rainforest Alliance's frog. Green and blue dominate, and Greenpeace's hand-drawn letters add a protest spirit.","Community, rights and education charities use the most expressive logos here. Amnesty's candle, Mind's scribble and Feeding America's wheat stalk each turn a cause into one clear idea."],
  "sectionBridge":["This is a visual comparison of nonprofit logos, not a ranking of charities.","Look at how each logo turns a mission into a symbol, a colour and a typeface that volunteers can wear and donors can trust."],
  "entryFallbacks":[["The identity relies on a few clear decisions to stay recognizable.","Notice how the logo would look on a t-shirt, a collection tin and a social media profile."]],
  "findings":[{"heading":"People and hands everywhere","text":"Save the Children, CARE, Habitat for Humanity, Humanity & Inclusion and St. Jude all put a person or a hand at the centre, because the work is about people."},{"heading":"Negative space does a lot","text":"WWF's panda is mostly white space, and Feeding America's wheat stalk replaces a letter. Both read instantly with very little drawing."},{"heading":"Warm colours ask for help","text":"Red and orange (Red Cross, MSF, Save the Children, CARE, ASPCA) signal urgency. Green and blue (WWF, Nature Conservancy, WaterAid) signal calm and nature."},{"heading":"Handmade feels honest","text":"Greenpeace's painted letters and Mind's scribble feel human and grassroots, which suits organisations that rely on volunteers."}],
  "checklistHeading":"A practical checklist for a nonprofit logo",
  "checklistItems":["Does the symbol tell your mission in a second?","Is it simple, memorable and appropriate for your cause?","Will it print cheaply in one or two colours on t-shirts and tote bags?","Does it feel warm and human, not corporate?","Is your brand strategy clear before you start designing?"],
  "conclusionHtml":"<h2 id=\"conclusion\">Need a logo for your nonprofit?</h2><p>A nonprofit logo is the most exposed part of your brand and the first thing people picture when they hear your name. Having clarity about who you are and who you need to reach is what makes it work.</p><p>I design brand identities for nonprofits, foundations and mission-driven startups, from the logo and symbol to the colours, typography and guidelines your volunteers will use.</p><p>See my <a href=\"/work\"><strong>past work</strong></a> and <a href=\"/start\"><strong>schedule a call</strong></a> to discuss your project.</p>"},
 "faq":[
  {"question":"What makes a good nonprofit logo?","answer":"A good nonprofit logo tells your mission in one simple symbol, feels warm and human, and prints cheaply on t-shirts, tote bags and collection tins. It should pass three tests: simple, memorable and appropriate."},
  {"question":"What colours work best for a nonprofit logo?","answer":"Red and orange feel urgent and caring, which suits humanitarian work. Green and blue feel calm and natural, which suits environmental causes. Pick one main colour you can own."},
  {"question":"Should a nonprofit logo have a symbol?","answer":"Most of the best ones do, like WWF's panda, Amnesty's candle and charity: water's jerry can, because a symbol tells the cause faster than words and works on small merchandise."},
  {"question":"How do I design a logo for my nonprofit?","answer":"Start with strategy: who you help, who your donors are and what makes you different. Then sketch a simple symbol that tells that story and test it small, in one colour and on merchandise."},
  {"question":"How much does a nonprofit logo cost?","answer":"Prices range from a few hundred dollars for a template to tens of thousands with an agency. I design a complete brand identity in one week for a flat $3,000, including the logo, colours, typography and guidelines."}],
 "tags":["nonprofit logos","charity logos","non profit logo design","nonprofit branding","logo design"],
}
if os.path.exists('public/images/blog/nonprofit-logos/cover-collage.webp'):
    post['image']={**post['image'],"src":f"{I}/cover-collage.webp","thumbnail":f"{I}/cover-collage-768w.webp","alt":open(f'{T}/cover_collage_alt.txt').read().strip()}; post['seo']['image']=f"{I}/cover-collage-og.webp"

# Collage cover (saved from tools/cover-generator): keep it as the cover and credit its photo.
if os.path.exists(f'public/images/blog/nonprofit-logos/cover-collage.webp'):
    _d='tools/article-graphics/nonprofit-logos-2026'
    post['image']={**post['image'],"src":f"/images/blog/nonprofit-logos/cover-collage.webp","thumbnail":f"/images/blog/nonprofit-logos/cover-collage-768w.webp","alt":open(_d+'/cover_collage_alt.txt').read().strip()}
    post['seo']['image']=f"/images/blog/nonprofit-logos/cover-collage-og.webp"
    _c=open(_d+'/cover_credit.html').read().strip()
    if _c not in post['logoRosterConfig']['conclusionHtml']: post['logoRosterConfig']['conclusionHtml']+=_c
json.dump(post,open(P,'w'),ensure_ascii=False,indent=2)
entry={k:post[k] for k in ('slug','url','title','description','category','categorySlug','readTime','date','image')}
json.dump(entry,open(f'{T}/index_entry.json','w'),ensure_ascii=False,indent=2)
print('ok', len(B))
