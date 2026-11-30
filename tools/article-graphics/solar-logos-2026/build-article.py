# Builds public/content/blog/solar-logos.json (27 solar logos, slide format) and writes its index entry to
# tools/article-graphics/solar-logos-2026/index_entry.json (merged into index.json separately). Run from the repo root.
import json, os, sys, importlib.util
T='tools/article-graphics/solar-logos-2026'
spec=importlib.util.spec_from_file_location('data',f'{T}/data.py'); data=importlib.util.module_from_spec(spec); spec.loader.exec_module(data)
P='public/content/blog/solar-logos.json'
I='/images/blog/solar-logos'
B=data.B
names=lambda a,b:", ".join(x[1] for x in B[a:b])
boards=[("solar-logos-01-solar-panel-makers",f"Solar panel maker logos, 01 to 09: {names(0,9)}"),
 ("solar-logos-02-residential-solar-and-home-energy",f"Residential solar and home energy logos, 10 to 18: {names(9,18)}"),
 ("solar-logos-03-inverters-trackers-and-utilities",f"Solar inverter, tracker and utility logos, 19 to 27: {names(18,27)}")]
title="27 Solar Logos Explained"
desc="27 solar company logos explained by a brand designer: panel makers like LONGi and First Solar, installers like Sunrun and Palmetto, and inverter brands like Enphase and SolarEdge."
hero_alt=open(f'{T}/hero_alt.txt').read().strip()
cover_alt=open(f'{T}/cover_alt.txt').read().strip()
L=lambda h,t:f'<a href="{h}">{t}</a>'
fig=lambda src,alt:f'<figure class="w-richtext-align-center w-richtext-figure-type-image"><div><img loading="lazy" alt="{alt}" src="{src}" width="1920" height="1080" decoding="async"/></div></figure>'
post={"slug":"solar-logos","url":"/blog/solar-logos","category":"Logo Design","categorySlug":"logo-design","author":"arek-dvornechuck-ebaqdesign",
 "title":title,"date":"Nov 29, 2026","readTime":"12 min read","description":desc,
 "image":{"src":f"{I}/solar-logos-cover.webp","alt":cover_alt,"thumbnail":f"{I}/solar-logos-cover-768w.webp"},
 "seo":{"title":title,"description":desc,"image":f"{I}/solar-logos-cover-og.webp"},
 "intro":f'<p>The best solar logos make clean energy feel <strong>trustworthy, modern and bright</strong>. A solar company asks people to put a 25-year product on their roof, so the logo has to look stable and professional, not just sunny.</p><p>Most solar brands lean on a sun, a ray or a horizon line, but the ones you remember own <strong>one simple shape or one colour</strong>: First Solar\'s red sun, SunPower\'s orange O or Qcells\' green-to-blue gradient.</p>{fig(f"{I}/solar-logos-hero.webp",hero_alt)}<h2 id="what-makes-good-solar-logo">What makes a good solar logo?</h2><p><strong>A fresh take on the sun:</strong> almost every solar company uses a sun, so draw it in a way only you own, like REC\'s striped circle or Enphase\'s split horizon.</p><p><strong>Trust before excitement:</strong> homeowners and investors are buying a long-term promise, so calm, solid type often works better than flashy effects.</p><p><strong>Colours that mean energy:</strong> yellow, orange and red suggest sunlight, while green and blue suggest clean power and technology.</p><p><strong>Works on hardware:</strong> the logo has to read on a panel frame, an inverter box, an installer van and a small app icon.</p><p>Below are 27 logos in three groups: solar panel makers, residential solar and home energy brands, and inverter, tracker and utility companies. Each logo has a slide with my handwritten notes and a short explanation. A few brands from my earlier list are gone: SolarCity is now part of Tesla Energy, and Suniva and Sungevity have left the market, so this version focuses on brands you can still buy from. For more, see my guide to {L("/blog/logo-color","logo colours")}, my {L("/blog/tech-startup-logos","tech startup logos")} and my {L("/blog/branding-checklist","branding checklist for startups")}.</p>',
 "logoRoster":[b[1] for b in B],
 "logoPageImages":[[{"src":f"{I}/{b[0]}.webp","alt":b[1]}] for b in boards],
 "logoTileImages":[{"src":f"{I}/solar-logo-{i+1:02d}-{b[0]}.webp","alt":f"{b[1]} logo with design notes: "+", ".join(n[0] for n in b[6])} for i,b in enumerate(B)],
 "logoResearch":[{"number":f"{i+1:02d}","name":b[1],"officialUrl":b[2],"verifiedFact":b[3],"observations":[b[4],b[5]]} for i,b in enumerate(B)],
 "logoRosterConfig":{
  "tileStyle":"slide",
  "listHeading":"27 solar logos",
  "listIntro":["The boards below show all 27 solar logos in one consistent format, grouped into panel makers, residential solar and home energy, and inverters, trackers and utilities.","Each logo is reviewed for its design decisions, not for the quality or price of the products behind it."],
  "sectionNames":["Solar panel maker logos","Residential solar and home energy logos","Inverter, tracker and utility logos"],
  "sectionIntroductions":["The world's biggest panel makers are mostly Chinese manufacturers, and their logos are bold wordmarks in red, green or blue. The sun usually appears as a small detail, like LONGi's i, Trina's red dot or Canadian Solar's rays.","Residential brands sell to homeowners, so their logos feel warmer and more personal: Palmetto's script, Freedom Forever's light bulb and Trinity Solar's sunrise arc. Tesla Energy and SunPower lean on clean, premium type instead.","Inverter, tracker and utility companies sell to engineers and investors, so their logos look technical and solid: SMA's blue panel, Fronius' red oval, Array's condensed capitals and Ørsted's switch-shaped Ø."],
  "sectionBridge":["This is a visual comparison of solar logos, not a ranking of panels, installers or energy companies.","Look at how each logo shows the sun, or avoids it, and how colour signals energy, nature or technology."],
  "entryFallbacks":[["The identity relies on a few clear decisions to stay recognizable.","Notice how the logo would look on a panel frame, an installer van and an app icon."]],
  "findings":[{"heading":"The sun is everywhere","text":"Suns, rays and horizons appear in most solar logos. The best ones draw it as one simple shape, like First Solar, Enphase and REC."},{"heading":"Colour does the work","text":"Red and orange say sunlight, green says clean energy and blue says technology and trust. Qcells blends green into blue to say both."},{"heading":"Homeowner brands feel warmer","text":"Palmetto, Freedom Forever and Trinity Solar use scripts, rounded letters and soft symbols because they sell to families, not engineers."},{"heading":"Hardware brands keep it technical","text":"SMA, Fronius, SolarEdge and Array use boxes, ovals and heavy capitals that look at home printed on equipment."}],
  "checklistHeading":"A practical checklist for a solar company logo",
  "checklistItems":["If you use a sun, is it drawn in a way no competitor uses?","Does it feel trustworthy enough for a 25-year product on someone's roof?","Do your colours say sunlight, clean energy or technology, on purpose?","Does it read on a panel frame, a van and a 32-pixel app icon?","Would it still work if the company grows from installs into batteries and EV chargers?"],
  "conclusionHtml":"<h2 id=\"conclusion\">Branding a solar or clean energy company?</h2><p>I design brand identities for startups and energy companies, from the logo and symbol to the colours, typography and brand guidelines your sales team and installers need.</p><p>I design a complete brand identity in one week for a flat $3,000. See my <a href=\"/work\"><strong>past work</strong></a> and <a href=\"/start\"><strong>schedule a call</strong></a> to discuss your project.</p>"},
 "faq":[
  {"question":"What makes a good solar company logo?","answer":"A good solar logo is simple, trustworthy and recognisable at any size. It usually includes one ownable idea, like a distinctive sun, a horizon line or a signature colour, and it works on panels, vans and apps."},
  {"question":"What colours are best for a solar logo?","answer":"Yellow, orange and red suggest sunlight and energy. Green suggests clean, natural power, and blue suggests technology and trust. Many strong solar brands pick one main colour and use it everywhere."},
  {"question":"Should a solar logo include a sun?","answer":"It helps people understand what you do, but nearly every competitor uses one. If you include a sun, draw it in a way that is clearly yours, or use colour and type instead, like Sunrun and Maxeon."},
  {"question":"What happened to SolarCity's logo?","answer":"Tesla bought SolarCity in 2016 and now sells solar panels, solar roofs and Powerwall batteries under the Tesla Energy brand, so the SolarCity logo is no longer used."},
  {"question":"How much does a solar company logo cost?","answer":"Prices range from a few hundred dollars for a template to tens of thousands with a big agency. I design a complete brand identity in one week for a flat $3,000, including the logo, colours, typography and guidelines."}],
 "tags":["solar logos","solar company logos","solar energy logos","renewable energy logos","logo design"],
}

# Collage cover (saved from tools/cover-generator): keep it as the cover and credit its photo.
if os.path.exists(f'public/images/blog/solar-logos/cover-collage.webp'):
    _d='tools/article-graphics/solar-logos-2026'
    post['image']={**post['image'],"src":f"/images/blog/solar-logos/cover-collage.webp","thumbnail":f"/images/blog/solar-logos/cover-collage-768w.webp","alt":open(_d+'/cover_collage_alt.txt').read().strip()}
    post['seo']['image']=f"/images/blog/solar-logos/cover-collage-og.webp"
    _c=open(_d+'/cover_credit.html').read().strip()
    if _c not in post['logoRosterConfig']['conclusionHtml']: post['logoRosterConfig']['conclusionHtml']+=_c
json.dump(post,open(P,'w'),ensure_ascii=False,indent=2)
entry={k:post[k] for k in ('slug','url','title','description','category','categorySlug','readTime','date','image')}
json.dump(entry,open(f'{T}/index_entry.json','w'),ensure_ascii=False,indent=2)
print('ok', len(B))
