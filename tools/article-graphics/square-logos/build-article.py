# Builds public/content/blog/square-logos.json, "27 Square Logos Explained" (slide format, logo types series),
# and adds or updates its index entry at the top. New article, Nov 30, 2026. Run from the repo root.
import json, sys, os
D='tools/article-graphics/square-logos'
sys.path.insert(0,D); import squares as data
SLUG='square-logos'
P=f'public/content/blog/{SLUG}.json'
I=f'/images/blog/{SLUG}'
B=data.B
names=lambda a,b:", ".join(x[1] for x in B[a:b])
boards=[("square-logos-01-tech-and-app-logos",f"Tech and app square logos, 01 to 09: {names(0,9)}"),
 ("square-logos-02-fashion-and-retail-logos",f"Fashion and retail square logos, 10 to 18: {names(9,18)}"),
 ("square-logos-03-media-banking-and-camera-logos",f"Media, banking and camera square logos, 19 to 27: {names(18,27)}")]
title="27 Square Logos Explained"
seo_title="27 Best Square Logos Explained by a Brand Designer [2026]"
desc="27 famous square logos explained by a brand designer: Microsoft, LinkedIn, Instagram, Supreme, Gap, Uniqlo, LEGO, BBC, American Express, Chase and more, with notes on why the square works."
hero_alt=open(f'{D}/hero_alt.txt').read().strip()
L=lambda h,t:f'<a href="{h}">{t}</a>'
fig=lambda src,alt,w=1920,h=1080:f'<figure class="w-richtext-align-center w-richtext-figure-type-image"><div><img loading="lazy" alt="{alt}" src="{I}/{src}" width="{w}" height="{h}" decoding="async"/></div></figure>'
series=(f'<p><strong>Logo design quick course:</strong> this guide is part of my series on logo types and shapes. Read the others on {L("/blog/circle-logos","circle logos")}, {L("/blog/combination-mark-logos","combination marks")}, {L("/blog/pictorial-mark-logos","pictorial marks")}, {L("/blog/emblem-logos","emblem logos")}, '
 f'{L("/blog/script-logos","script logos")} and {L("/blog/brand-mascots","mascot logos")}, or start with the overview of all {L("/blog/types-of-logos","types of logos")}.</p>')
intro=(
 '<p>A square logo is built on the simplest shape in design: <strong>four equal sides and four right angles</strong>. Microsoft, LinkedIn, Instagram, Supreme, LEGO and American Express all put their brand in a square, '
 'and almost every app on your phone ends up inside one.</p>'
 + fig('square-logos-hero.webp',hero_alt,*data.HERO) + series +
 '<h2 id="what-is-a-square-logo">What is a square logo?</h2>'
 '<p>A square logo uses a square, or a near-square box, as its main shape. Sometimes the square is the whole logo, like the Supreme box or the Gap square. '
 'Sometimes it is a container for letters or a symbol, like LinkedIn\'s in or Lidl\'s yellow circle. And sometimes it is built from several squares, like Microsoft\'s four windows or the BBC\'s three blocks.</p>'
 '<h2 id="what-a-square-means">What does a square mean in a logo?</h2>'
 '<p>In the ' + L("/blog/logo-shapes","psychology of shapes") + ', a square stands for <strong>stability, order, honesty and strength</strong>. It sits flat on the ground and does not roll away, which is why banks, broadcasters and retailers trust it. '
 'A ' + L("/blog/circle-logos","circle logo") + ' feels friendly and complete; a square feels solid and dependable. Rounded corners soften the square, which is why most tech brands use them.</p>'
 '<h2 id="why-squares-are-everywhere">Why square logos are everywhere now</h2>'
 '<p><strong>App icons are squares.</strong> Every logo on a phone home screen, a browser tab or a social profile is shown in a square or a rounded square. A brand that is already a square, like Instagram or LINE, fits perfectly; a long wordmark has to be squeezed or cut down to one letter.</p>'
 '<p><strong>A box makes a name feel like a sign.</strong> Putting the name in a solid box turns any word into a label you can stick on a bag, a shop window or a T-shirt. Supreme, Gap, IKEA and American Express all use the box as their brand.</p>'
 '<p><strong>Squares stack and repeat.</strong> Squares fit together without gaps, so brands like Microsoft, the BBC and Uniqlo can line them up into a system.</p>'
 '<p>I learned this first-hand at Chermayeff &amp; Geismar &amp; Haviv in New York, the studio that drew the Chase octagon around a square in 1961. A good geometric symbol can last for more than sixty years if the shape is simple enough.</p>'
 '<p>Below are 27 famous square logos in three groups of nine: tech and app logos, fashion and retail logos, and media, banking and camera logos. Each one has a slide with my handwritten notes and a short explanation.</p>'
)
process=(
 '<h2 id="how-to-design-a-square-logo">How to design a square logo</h2>'
 '<p><strong>1. Decide what the square does.</strong> Is it the whole logo, a container for your name or initial, or a shape built from smaller squares? Pick one role.</p>'
 '<p><strong>2. Choose sharp or rounded corners.</strong> Sharp corners feel formal and strong, like Gap and the BBC. Rounded corners feel friendly and digital, like LinkedIn and Instagram.</p>'
 '<p><strong>3. Own one colour.</strong> Many square logos are just a coloured box: Supreme red, Gap navy, Nikon yellow. The colour is what people remember, so pick one no competitor uses.</p>'
 '<p><strong>4. Test it as an app icon.</strong> Put the square on a phone home screen and in a browser tab at 16 pixels. If the letters inside disappear, use fewer of them.</p>'
)
post=json.load(open(P)) if os.path.exists(P) else {}
post.update({"slug":SLUG,"url":f"/blog/{SLUG}","category":"Logo Design","categorySlug":"logo-design","author":"arek-dvornechuck-ebaqdesign",
 "title":title,"date":"Nov 30, 2026","readTime":"12 min read","description":desc,
 "image":{"src":f"{I}/square-logos-hero.webp","alt":hero_alt,"thumbnail":f"{I}/square-logos-hero-768w.webp"},
 "seo":{"title":seo_title,"description":desc,"image":f"{I}/square-logos-hero-og.webp"},
 "intro":intro,
 "logoRoster":[b[1] for b in B],
 "logoPageImages":[[{"src":f"{I}/{b[0]}.webp","alt":b[1]}] for b in boards],
 "logoTileImages":[{"src":f"{I}/square-logo-{i+1:02d}-{b[0]}.webp","alt":f"{b[1]} square logo with design notes: "+", ".join(n[0] for n in b[6])} for i,b in enumerate(B)],
 "logoResearch":[{"number":f"{i+1:02d}","name":b[1],"officialUrl":b[2],"verifiedFact":b[3],"observations":[b[4],b[5]]} for i,b in enumerate(B)],
 "logoRosterConfig":{
  "tileStyle":"slide",
  "listHeading":"27 famous square logos",
  "listIntro":["The boards below show all 27 square logos in one consistent format, grouped into tech and app logos, fashion and retail logos, and media, banking and camera logos.","Each logo is reviewed for its design decisions, not for the company behind it."],
  "sectionNames":data.G,
  "sectionIntroductions":["Tech brands live on screens, and screens show logos in squares. Microsoft, Square, LinkedIn, Instagram and LINE were designed to sit perfectly in an app icon.","Fashion and retail brands use the square as a label: a box you can put on a bag, a tag or a shop window. Supreme, Gap, Uniqlo and IKEA are all instantly recognisable from the box alone.","Broadcasters, banks and camera makers use the square for trust and precision. The BBC blocks, the Deutsche Bank slash and the Nikon square are some of the longest-lasting logos in this list."],
  "sectionBridge":["This is a visual study of square logos, not a ranking of companies.","Look at what each square does: is it the whole logo, a box for the name, or a shape built from smaller squares?"],
  "entryFallbacks":[["The square keeps the logo solid and easy to recognise.","Notice how it would look as an app icon."]],
  "findings":[{"heading":"The box is the brand","text":"Supreme, Gap, American Express and Nikon are recognised from a coloured box before anyone reads the name."},{"heading":"Rounded means digital","text":"LinkedIn, Instagram, LINE and Blogger round their corners so the square feels friendly and fits a phone screen."},{"heading":"Squares make systems","text":"Microsoft's four windows, the BBC's three blocks and Uniqlo's two squares repeat one shape to build a whole identity."},{"heading":"Simple squares last","text":"Chase's 1961 octagon, Deutsche Bank's 1974 slash and Kodak's 1971 K are still in use because the geometry never dates."}],
  "checklistHeading":"A practical checklist for a square logo",
  "checklistItems":["Is it clear what the square does: the logo itself, a container or a pattern?","Do the corners, sharp or rounded, match your personality?","Do you own the colour of the box in your market?","Does it still read as a 16-pixel favicon and an app icon?","Would people recognise the box without the name?"],
  "conclusionHtml":process+"<h2 id=\"conclusion\">Want a logo that works as a square?</h2><p>Every brand now has to live in a square, from the app icon to the social profile picture. A logo designed with the square in mind looks sharp everywhere; one that was not ends up squeezed and cropped.</p><p>I design logos and brand identities for startups and growing companies, including the app icon and profile versions from day one. See my <a href=\"/work\"><strong>past work</strong></a> and <a href=\"/start\"><strong>schedule a call</strong></a> to discuss your project.</p>"},
 "faq":[
  {"question":"What does a square logo mean?","answer":"A square usually stands for stability, order, honesty and strength. Sharp corners feel formal and solid, while rounded corners make the square feel friendly and digital."},
  {"question":"Which famous brands have a square logo?","answer":"Well-known square logos include Microsoft, LinkedIn, Instagram, Tumblr, Supreme, Gap, Uniqlo, LEGO, Lidl, the BBC, American Express, Deutsche Bank, Nikon and Kodak."},
  {"question":"Is a square or a circle logo better?","answer":"Neither is better. A square feels stable and dependable, a circle feels friendly and complete. Choose the shape that matches your brand's personality, and make sure either one works as an app icon."},
  {"question":"Should my logo fit in a square?","answer":"Your logo should have a version that fits in a square, because app icons, social profiles and favicons are all square. Many brands use a long logo for signs and a square symbol or initial for screens."},
  {"question":"How much does a square logo cost?","answer":"Prices vary a lot by designer. I design a complete brand identity, including the logo, its square app-icon version, colours and guidelines, in one week for a flat $3,000."}],
 "tags":["square logos","square logo design","box logos","logo shapes","logo design"],
})
if os.path.exists(f'public{I}/cover-collage.webp'):
    post['image']={**post['image'],"src":f"{I}/cover-collage.webp","thumbnail":f"{I}/cover-collage-768w.webp","alt":open(f'{D}/cover_collage_alt.txt').read().strip()}; post['seo']['image']=f"{I}/cover-collage-og.webp"
    credit=open(f'{D}/cover_credit.html').read().strip() if os.path.exists(f'{D}/cover_credit.html') else ''
    if credit and credit not in post['logoRosterConfig']['conclusionHtml']: post['logoRosterConfig']['conclusionHtml']+=credit
json.dump(post,open(P,'w'),ensure_ascii=False,indent=2)
idx=json.load(open('public/content/blog/index.json'))
entry={k:post[k] for k in ('slug','url','title','description','category','categorySlug','readTime','date','image')}
pos=next((i for i,x in enumerate(idx) if x['slug']==SLUG),None)
if pos is None: idx.insert(0,entry)
else: idx[pos]={**idx[pos],**entry}
json.dump(idx,open('public/content/blog/index.json','w'),ensure_ascii=False,indent=2)
print('ok', len(B))
