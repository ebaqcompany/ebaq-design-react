# Rebuilds public/content/blog/brand-identity-cost.json with every published package from packages.py (Nov 30, 2026):
# all freelancers, studios and agencies from Arek's research sheet that publish prices, plus labelled estimates for the
# famous agencies that do not. Keeps the live article's figures and its startup-rebrand sections. Run from the repo root.
import json, re, sys, os
D = 'tools/article-graphics/brand-identity-cost'
sys.path.insert(0, D); import packages as pk
P_PATH = 'public/content/blog/brand-identity-cost.json'
I = '/images/blog/brand-identity-cost'
post = json.load(open(P_PATH)); live = post['body']
def figsrc(s):
    m = re.search(r'<figure[^>]*>(?:(?!</figure>).)*' + re.escape(s) + r'(?:(?!</figure>).)*</figure>', live)
    assert m, s; return m.group(0)
def fig(src, alt, w=1440, h=900, cap=None):
    c = f'<figcaption>{cap}</figcaption>' if cap else ''
    return f'<figure><img src="{src}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async" />{c}</figure>'
def ext(u, t): return f'<a href="{u}">{t}</a>' if u.startswith('/') else f'<a href="{u}" target="_blank" rel="noopener noreferrer">{t}</a>'
Pp = lambda s: f'<p>{s}</p>'
H2 = lambda i, t: f'<h2 id="{i}">{t}</h2>'
R = {p[0]: p for p in pk.P}
pub = [p for p in pk.P]
timed = [p for p in pub if p[6] is not None and p[0] != 'contrast-sprint']  # the trial sprint is in the table, not the chart
providers = sorted({p[1] for p in pub})
N, NT, NP = len(pub), len(timed), len(providers)
SITES = 150  # 87 from the research sheet + 26 famous agencies + 40 found by search, plus the agencies from my other guides
CHK = 'November 2026'
b = []
# ---------- intro ----------
b.append(Pp(f'<strong>I checked the pricing pages of over {SITES} designers, studios and agencies to see how much they charge for brand identity design.</strong> Here is what I found.'))
b.append(Pp('A complete brand identity costs <strong>about $2,500 to $10,000 with a senior freelancer</strong>, <strong>$10,000 to $50,000 with an independent studio</strong> and <strong>$60,000 to $200,000 or more with an agency</strong>. The famous agencies, such as Pentagram, Landor and Chermayeff &amp; Geismar &amp; Haviv, do not publish prices, but their projects <strong>likely start around $100,000 and often pass $250,000</strong>.'))
b.append(figsrc('designer-presenting-brand-identity'))
b.append(Pp(f'Time varies just as much: a small-business studio can deliver in <strong>five days</strong>, a senior freelancer usually takes <strong>4 to 6 weeks</strong>, a startup studio <strong>2 weeks to 3 months</strong> and an agency <strong>3 to 9 months</strong>.'))
b.append(Pp(f'These numbers come from <strong>{N} published packages from {NP} freelancers, studios and agencies</strong>. I went through more than {SITES} design businesses, one website at a time: the ones I follow, the agencies from my other guides and every studio I could find that talks about its prices. I kept every one that puts a price for brand identity work on its own site. I checked each price in {CHK}, and you can see screenshots of most of them below.'))
b.append(Pp('Disclosure: one of them is my own one-week Brand Sprint, and I list it in the same tables and chart as everyone else.'))
b.append(fig(f'{I}/brand-identity-price-vs-time-matrix.webp', f'Grid of brand identity price against delivery time, one dot per company, plus 8 estimates. Fast and affordable, under 10 weeks and $10,000: Inkgility, Theepa Studio, Aviso Studios, Ellie Brown Branding, Lovendear Design, Studio Madz, Ebaq Design, A+M Studio, Studio Seaside, Lander Studio, Studiolit and The Brand Tailor; Primary, Proof of Work Studio and The Branx are fast and expensive; Gabriela Yanez, Dalibor Pajic, Humberto Carrero and Sophie O\'Connor are affordable at 4 to 6 weeks; Ramotion, Focus Lab, Motto and 8GNC are slow and expensive; Pentagram, Landor, COLLINS, Red Antler, Koto, Ragged Edge, Wolff Olins and Chermayeff & Geismar & Haviv are estimated at $100,000 or more', 2800, 2800,
             f'One dot per company, using its complete brand identity package with a published price and timeline, checked {CHK}, plus 8 estimates (outlined dots) for agencies that do not publish prices. Every package is in the table below. Every grid cell is one week across; up the side, each cell is $1,000 below $10,000 and $10,000 above it.'))
# ---------- what counts ----------
b.append(H2('what-counts-as-a-complete-brand-identity', 'What counts as a complete brand identity?'))
b.append(Pp('A complete brand identity is more than a logo: it is the <strong>system</strong> that makes every touchpoint look like the same company.'))
b.append(figsrc('branding-package/styleguide'))
for s in ['At minimum it includes a logo with variations, a colour palette, typography and <strong>brand guidelines</strong> that explain how to use them.',
          'Most packages also add graphic elements such as patterns, icons or illustrations, and mockups that show the brand on real items.',
          'Strategy, naming, copywriting, packaging and a website are extras that change the price and timeline the most.',
          'If you only need a logo, read my guide to <a href="/blog/logo-design-cost">logo design cost</a> instead.']: b.append(Pp(s))
# ---------- method ----------
b.append(H2('how-i-collected-these-prices', 'How I collected these prices'))
for s in ['I keep a research list of design businesses whose work, offers or websites I want to learn from: agencies, studios, freelancers, sprint studios and design subscriptions.',
          'For this guide I opened every one of them, read the home page, the pricing page and the service pages, and noted any published price for brand identity work and any delivery time.',
          'I left out courses, templates, AI tools and anyone who only says "contact us". I added the agencies from my other guides, such as the <a href="/blog/branding-agencies-one-week">one-week branding studios</a> and the <a href="/blog/startup-branding-agencies">startup branding agencies</a>.',
          'Prices in pounds and euros are converted to US dollars at about $1.35 to the pound and $1.16 to the euro, so treat them as approximate. When a provider gives a range, the chart shows the middle of it.',
          'For the famous agencies that never publish prices, I give an <strong>estimate</strong> and say what it is based on. Estimates are labelled "likely" in the text and drawn as outlined dots on the chart.']: b.append(Pp(s))
# ---------- by type ----------
b.append(H2('brand-identity-cost-by-type', 'Brand identity cost by type of provider'))
TYPES = [("Budget studio", "$400–$3,000", "5 days to 2 weeks", ""), ("Small-business one-week studio", "$1,700–$5,000", "5 days to 1 week", "Aviso Studios, Ellie Brown, Lovendear, Studio Madz, A+M Studio, Studio Seaside"),
         ("Senior freelancer", "$2,500–$17,000", "4 to 7 weeks", "Gabriela Yanez, Dalibor Pajic, Humberto Carrero, Sophie O'Connor, Jeroen van Eerden, Jessica Jones"),
         ("Solo senior designer sprint", "$3,000", "1 week", "Ebaq Design (me)"),
         ("Startup sprint studio", "$10,000–$28,000", "10 days to 3 weeks", "Upspire Labs, Foundation, Outerbloc, The Branx, Proof of Work, idgram"),
         ("Independent studio", "$8,000–$50,000", "4 weeks to 4 months", "Glyn, Contrast, Uppermost, Off Menu, Brand Sprints, Gr8r, Demibold"),
         ("Agency with published prices", "$15,500–$200,000", "2 weeks to 4+ months", "The Branded Agency, Bolder, Primary, Ramotion, Focus Lab, Motto, Under"),
         ("Famous global agency (estimate)", "likely $100,000–$500,000+", "4 to 9+ months", "Pentagram, Landor, Wolff Olins, COLLINS, Red Antler, Koto, Ragged Edge, Chermayeff &amp; Geismar &amp; Haviv")]
b.append('<div style="overflow-x:auto"><table><thead><tr><th>Type</th><th>Price</th><th>Time</th></tr></thead><tbody>' + ''.join(f'<tr><td>{a}</td><td><strong>{c}</strong></td><td>{t}</td></tr>' for a, c, t, e in TYPES) + '</tbody></table></div>')
# ---------- full table ----------
b.append(H2('cost-and-timeline-compared', f'All {N} published brand identity packages'))
b.append(Pp('Sorted from lowest to highest price. Every row links to the provider\'s own page.'))
rows = sorted(pub, key=lambda p: p[4])
b.append('<div style="overflow-x:auto"><table><thead><tr><th>Provider</th><th>Package</th><th>Price</th><th>Time</th></tr></thead><tbody>' + ''.join(
    f'<tr><td>{p[1]}<br><small>{p[2]}</small></td><td>{ext(p[8], p[3])}</td><td><strong>{p[5]}</strong></td><td>{p[7]}</td></tr>' for p in rows) + '</tbody></table></div>')
def shot(slug, alt):
    p = R[slug]; return fig(f'{I}/{p[10]}', alt)
# ---------- freelancers ----------
b.append(H2('freelancer-cost', 'How much does a freelancer charge for a brand identity?'))
b.append(Pp('Senior freelance packages in this list range from <strong>$2,560 to $17,000</strong> and take <strong>4 to 7 weeks</strong>.'))
b.append(figsrc('three-timelines'))
for s in ['Beginners on Upwork or Fiverr will quote you a few hundred dollars, but that is not a full identity from someone who knows what they are doing.',
          'At the low end, Gabriela Yanez in Mexico City lists brand identity design at $2,560 in six weeks, with logo versions, a palette, graphic elements and guidelines.']: b.append(Pp(s))
b.append(figsrc('gabriela-yanez-pricing'))
b.append(Pp('Dalibor Pajic in Auckland lists a Visual Identity for Startups at $2,900 in four weeks and a fuller Brand Identity System at $4,150 in six weeks.'))
b.append(figsrc('dalibor-pajic-pricing'))
b.append(Pp('Humberto Carrero in Barcelona lists Brand design at $5,000 in four weeks, and Brand + Packaging at $8,000 in six weeks.'))
b.append(figsrc('humberto-carrero-pricing'))
b.append(Pp('Sophie O\'Connor in London lists a Visual Identity Package at $8,000 in four weeks and a Brand Identity Package at $10,000 in six weeks.'))
b.append(figsrc('sophie-oconnor-pricing'))
b.append(Pp('Jeroen van Eerden in the Netherlands publishes three tiers: a logo from €3,000 in 3 to 4 weeks, a logo with visual identity from <strong>€5,000 in 4 to 6 weeks</strong> and an Elite Identity System from <strong>€10,000 in 5 to 7 weeks</strong>.'))
b.append(shot('jeroen-visual', 'Jeroen van Eerden\'s pricing: Basic Logo Package from €3,000, Premium Logo Package from €5,000 and Elite Identity System from €10,000, with delivery times of 3 to 7 weeks'))
b.append(Pp('At the top, Jessica Jones, an independent designer with 25 years of experience, starts a full brand identity at <strong>$17,000</strong> and a logo with colours and type at $6,000.'))
b.append(shot('jessica-jones', 'Jessica Jones\'s brand identity pricing starting at $17,000, with colour palette, typography, graphic elements, applications and guidelines'))
b.append(Pp('The price rises with <strong>experience and scope</strong>, not with the number of weeks. For more independent designers and their rates, see my list of <a href="/blog/best-senior-freelance-brand-designers">senior freelance brand designers</a>.'))
# ---------- sprints ----------
b.append(H2('brand-sprint-cost', 'How much does a one-week or two-week brand sprint cost?'))
b.append(Pp('A brand sprint compresses the whole identity into one or two weeks of focused work. Published sprints range from <strong>$1,700 to $60,000</strong>, and the price depends on who does the work, not on the number of days.'))
b.append(figsrc('branding-agencies-one-week/one-week-timeline'))
b.append(Pp('Six small studios sell a brand in one week for small businesses and personal brands: Aviso Studios at $1,700, Ellie Brown Branding at $1,950, Lovendear Design at $2,900, Studio Madz at $2,950, A+M Studio at £3,500 and Studio Seaside at $5,000.'))
b.append(Pp('My <a href="/brand-sprint">Brand Sprint</a> costs <strong>$3,000 and takes one week</strong>, including several logo concepts, a logo animation, colours, typography, guidelines, business cards and launch assets, from one senior designer.'))
b.append(figsrc('ebaq-brand-sprint-pricing'))
b.append(Pp('Lander Studio lists logo and branding from $2,000 in two weeks, and Brand Purist in London sells a 10-day visual identity sprint for £2,250 (about $2,950), with strategy, naming and messaging sprints sold separately.'))
b.append(shot('lander', 'Lander Studio\'s services: Logo and Branding starting at $2,000 with two-week delivery, and websites from $3,499'))
b.append(shot('brand-purist', 'Brand Purist\'s brand sprints: brand name sprint £1,050, verbal identity sprint £1,250 and visual identity sprint £2,250'))
b.append(Pp('Startup sprints cost more because they add strategy and a team: Upspire Labs charges $10,000 for 10 working days, Foundation in London £10,000 for 10 days, Proof of Work Studio <strong>$25,000 for a brand ready on day ten</strong> and idgram €24,500 for two to three weeks.'))
b.append(shot('proof-of-work', 'Proof of Work Studio\'s brand sprint page with a $25,000 fixed price and two sprints left in December'))
b.append(Pp('At the top, Primary sells a two-week brand sprint for a flat <strong>$60,000</strong>, and its pricing page compares that with typical agency projects at $80,000 to $300,000 or more.'))
b.append(figsrc('primary-pricing'))
b.append(Pp('The same two weeks can cost $3,000 or $60,000 depending on the team size and overhead behind the work. For more fast options, see my list of <a href="/blog/branding-agencies-one-week">branding agencies that deliver in one week</a>.'))
# ---------- budget and small studios ----------
b.append(H2('budget-studio-cost', 'How much does a budget or small-business branding studio charge?'))
b.append(Pp('At the low end, a few studios sell a fixed-price brand identity for <strong>under $1,000</strong>: Lux Branding in the UK lists brand identity at £299, HELYI Creative from £300 and Inkgility from $799 in 10 days.'))
b.append(Pp('Theepa Studio sells branding for $1,000 in 7 to 10 days and a two-week Launch Sprint with a deck and website for $3,500. Inkgility\'s Pro package is $1,499 in 7 days and its Premium package $2,999 in 5 days.'))
b.append(Pp('Small studios for small businesses sit between <strong>$1,500 and $8,000</strong>: Studio B Print and Design at $1,500 in 2 to 4 weeks, Fancy Girl Design Studio from $2,000, Studiolit at $2,500 in 3 to 4 weeks and $5,500 in 4 to 6 weeks, Studio Eight Creative from $3,000, AMPD Designs at $5,500 in 5 weeks and Olio Creative from £950.'))
b.append(Pp('The Brand Tailor in the UK publishes three tiers: a logo for £1,450 in 1 to 2 weeks, a branding package for £3,800 in 2 to 3 weeks and a complete brand for £5,800 in 3 to 4 weeks.'))
b.append(Pp('At these prices, expect a logo, colours, fonts and a short guide. Strategy, research and a full guidelines book usually start at the next tier.'))
# ---------- studios ----------
b.append(H2('studio-cost', 'How much does a branding studio charge?'))
b.append(Pp('Independent studios usually charge <strong>$10,000 to $50,000</strong> for a complete identity, and most deliver in <strong>3 weeks to 3 months</strong>.'))
b.append(Pp('Glyn, a studio for cybersecurity and tech companies, lists Launchpad from $10,000 in about five weeks and Anchor from $25,000 in three to four months, with one-off projects from $3,000.'))
b.append(figsrc('glyn-pricing'))
b.append(Pp('Outerbloc sells a brand identity for a flat <strong>$15,000 in three weeks</strong>, including strategy, messaging and tone of voice.'))
b.append(shot('outerbloc', 'Outerbloc\'s pricing: Brand Identity at $15,000 and Website Launch at $15,000, flat cost split into payments, three weeks from kickoff to launch'))
b.append(Pp('Contrast Studio publishes a <strong>$10,000 to $25,000</strong> range for brand identity, delivered in one to three months, and sells a two-week trial sprint for $6,179.'))
b.append(shot('contrast', 'Contrast Studio\'s pricing table: Brand Identity at $10,000 to $25,000 and Websites at $10,000 to $35,000'))
b.append(Pp('The Branx, a Spanish studio for tech startups, lists brand identity from <strong>$22,700 in three weeks</strong>.'))
b.append(shot('branx', 'The Branx brand identity service page: timing 3 weeks, price from $22,700'))
b.append(Pp('Uppermost Design says most clients invest <strong>$15,000 to $30,000</strong> in a four- to six-week engagement, and $5,000 to $10,000 for a foundational brand guide.'))
b.append(shot('uppermost', 'Uppermost\'s Growth engagement: a 4 to 6 week brand engagement where most clients invest $15,000 to $30,000'))
b.append(Pp('Brand Sprints lists its sprint at <strong>$25,000 to $50,000</strong> in four to eight weeks, and Off Menu sells a $25,000 fixed-scope sprint of four to six weeks for a brand, a site or a product.'))
b.append(shot('brand-sprints', 'Brand Sprints\' service list: brand sprints in 4 to 8 weeks for $25,000 to $50,000'))
b.append(Pp('Startup studios with fixed prices include Variant-01 at <strong>$12,000 in about six weeks</strong>, 8GNC at $12,500 for a full brand system in three months, Studiolit\'s $10,000 strategy and identity engagement and Zyner\'s $25,000 four-week Launch Sprint with a website, deck and launch video.'))
b.append(Pp('Binaryglyph posts three tiers: Brand Identity at <strong>$12,500 in 5 to 7 weeks</strong>, Brand System at $18,500 in 6 to 8 weeks and a full Brand Book at $28,000 in 10 to 12 weeks. Metabrand starts brand identity at $15,000, and Splash Creative delivers a focused identity from $15,000 in 4 to 6 weeks.'))
b.append(Pp('Others publish starting prices without a timeline: Gr8r Studio from $8,000 and Demibold from $8,000.'))
b.append(Pp('You pay a studio for a small team, a structured process and often a website and support after launch, not only for the visual identity.'))
# ---------- agencies ----------
b.append(H2('agency-cost', 'How much does a branding agency charge?'))
b.append(Pp('Few agencies publish prices, and the ones that do range from <strong>$15,500 for a basic package to $200,000</strong> for a full program.'))
b.append(figsrc('brand-sprint-vs-agency/who-you-work-with'))
b.append(Pp('The Branded Agency lists Brand in a Box Core at $15,500 and Boost at $32,000. Bolder starts pre-seed and seed branding at $15,000 in two to eight weeks, and lists $35,000 to $200,000 for Series A to IPO work.'))
b.append(figsrc('branded-agency-pricing'))
b.append(Pp('Ramotion\'s startup packages put Brand Creation at <strong>$60,000</strong> and Brand Redesign at <strong>$85,000</strong>, both in about 3.5 months, with a website extra.'))
b.append(figsrc('ramotion-pricing'))
b.append(Pp('Focus Lab bills by the month: Focused Branding for startups starts at <strong>$15,000 a month</strong> and a Structural Rebrand at $25,000 a month, typically for three to five months, so about $45,000 to $125,000 in total.'))
b.append(shot('focus-lab', 'Focus Lab\'s services: Structural Rebrand from $25,000 a month, Focused Branding from $15,000 a month, typically 3 to 5 months'))
b.append(Pp('Under sells five brand sprints a year at <strong>$100,000</strong> each, and Motto lists a $100,000+ minimum on Clutch, with at least 16 weeks for a fast-track startup project.'))
b.append(Pp('Clutch also shows minimum project sizes for agencies that manage their own profiles. These are minimums for any project, not the price of a full identity:'))
b.append('<div style="overflow-x:auto"><table><thead><tr><th>Agency</th><th>Clutch minimum project</th></tr></thead><tbody>' + ''.join(f'<tr><td>{a}</td><td>{m}</td></tr>' for a, m in pk.CLUTCH) + '</tbody></table></div>')
b.append(Pp('Agency timelines are often <strong>three to nine months</strong>, because research, stakeholder rounds and approvals take longer than the design itself.'))
# ---------- famous agencies ----------
b.append(H2('famous-agency-cost', 'How much do Pentagram, Landor and other famous agencies charge?'))
b.append(Pp('The best-known agencies never publish prices, so the figures below are <strong>estimates</strong>. They are based on the published agency prices above, fees reported in the press and my own experience inside one of these studios.'))
b.append(Pp('I worked at <strong>Chermayeff &amp; Geismar &amp; Haviv</strong> in New York, on projects like the 2014 Nationwide rebrand, and I saw the invoices: the studio could easily bill <strong>$100,000 or more a month</strong> on a large identity project.'))
b.append('<div style="overflow-x:auto"><table><thead><tr><th>Agency</th><th>Estimate</th><th>Based on</th></tr></thead><tbody>' + ''.join(f'<tr><td>{e[0]}</td><td><strong>{e[1]}</strong></td><td>{e[4]}</td></tr>' for e in pk.EST) + '</tbody></table></div>')
for s in ['Primary\'s pricing page puts typical agency branding projects at <strong>$80,000 to $300,000 or more over three to nine months</strong>, which matches what these agencies charge for a complete identity.',
          'A few famous fees have been reported. Wolff Olins\' London 2012 logo was reported at <strong>£400,000</strong>, a figure listed by Guinness World Records as the most expensive Olympic logo. Pepsi\'s 2008 redesign by Arnell is widely reported at <strong>$1 million</strong>, though Pepsi never confirmed it.',
          'The story that Paula Scher was paid <strong>$1.5 million</strong> for the Citi logo sketched on a napkin is repeated everywhere, but it traces back to a single blog post, so treat it as a myth rather than a price.',
          'These fees cover far more than a logo: research across countries, workshops with dozens of stakeholders, naming checks, guidelines for hundreds of applications and the rollout itself.']: b.append(Pp(s))
# ---------- subscriptions ----------
b.append(H2('design-subscription-cost', 'What about design subscriptions?'))
b.append(Pp('Design subscriptions charge a monthly fee for ongoing design. Some include branding, but they are built for a steady flow of tasks, not for one complete identity. These are the published monthly prices:'))
b.append('<div style="overflow-x:auto"><table><thead><tr><th>Provider</th><th>Monthly price</th></tr></thead><tbody>' + ''.join(f'<tr><td>{ext(u, n)}</td><td>{p}</td></tr>' for n, p, u in pk.SUBS) + '</tbody></table></div>')
b.append(Pp('For a full comparison, see my guide to <a href="/blog/design-subscription-services">design subscription services</a>.'))
# ---------- keep the live sections from "What makes a brand identity cost more?" onward ----------
tail = live[live.index('<h2 id="') if False else live.index('What makes a brand identity cost more?') - 200:]
tail = tail[tail.index('<h2'):]
tail = tail.replace('$10,000 to $25,000</strong> with a studio and <strong>$15,500 to $85,000 or more</strong> with an agency', '$10,000 to $50,000</strong> with a studio and <strong>$60,000 to $200,000 or more</strong> with an agency')
b.append(tail)
body = ''.join(b)
# budget section numbers
body = body.replace('<p><strong>$8,000 to $25,000:</strong> a fuller system with strategy, packaging or a website from an experienced freelancer or a studio.</p><p><strong>$15,000 and up:</strong> an agency, with most full programs at $60,000 to $85,000, when you need research, many stakeholders and a large rollout.</p>',
 '<p><strong>$8,000 to $17,000:</strong> a fuller system from a very experienced freelancer, or a startup sprint with strategy.</p><p><strong>$10,000 to $50,000:</strong> an independent studio, often with strategy, messaging and a website.</p><p><strong>$60,000 to $200,000:</strong> an agency with published prices, when you need research, many stakeholders and a large rollout.</p><p><strong>$100,000 to $500,000+:</strong> a famous global agency such as Pentagram or Landor, usually for large companies with a global rollout.</p>')
assert '$100,000 to $500,000+:' in body
post['body'] = body
title = 'How Much a Complete Brand Identity Costs'
desc = f'A complete brand identity costs $2,500 to $10,000 with a senior freelancer, $10,000 to $50,000 with a studio and $60,000 to $200,000+ with an agency. I checked the prices of {SITES}+ designers and agencies.'
post.update({'title': title, 'date': 'Nov 30, 2026', 'readTime': '16 min read', 'description': desc})
post['seo'] = {**post['seo'], 'title': f'Brand Identity Design Cost: I Checked {SITES}+ Designers and Agencies [2026]', 'description': desc}
post['faq'] = [
 {"question": "How much does a complete brand identity cost?", "answer": f"In the {N} published packages I checked, a complete brand identity costs about $2,500 to $10,000 with a senior freelancer, $10,000 to $50,000 with an independent studio and $60,000 to $200,000 or more with an agency. Most startups spend $2,500 to $25,000."},
 {"question": "How long does a brand identity take?", "answer": "Small-business studios deliver in five days to a week, senior freelancers usually take 4 to 6 weeks, startup studios 2 weeks to 3 months and agencies 3 to 9 months."},
 {"question": "How much does a brand sprint cost?", "answer": "Published brand sprints range from $1,700 for a one-week small-business sprint to $25,000 at Proof of Work Studio and $60,000 at Primary. My one-week Brand Sprint costs $3,000."},
 {"question": "How much does Pentagram charge for a brand identity?", "answer": "Pentagram does not publish prices. Based on published agency prices and reported fees, a Pentagram identity likely costs $250,000 or more, and Primary's pricing page puts typical agency projects at $80,000 to $300,000 or more."},
 {"question": "Why do agencies cost so much more than freelancers?", "answer": "Agencies run larger teams, more research and more stakeholder rounds, and they carry the overhead of an office, account managers and creative directors. A senior freelancer delivers the core identity without that overhead."},
 {"question": "What does a brand identity package include?", "answer": "At minimum a logo with variations, a colour palette, typography and brand guidelines. Larger packages add strategy, naming, messaging, graphic elements, applications, a website and launch assets."},
]
post['tags'] = sorted(set(post.get('tags', []) + ['brand identity cost', 'branding agency cost', 'brand sprint cost', 'Pentagram cost']))
json.dump(post, open(P_PATH, 'w'), ensure_ascii=False, separators=(',', ':'))
idx = json.load(open('public/content/blog/index.json'))
for x in idx:
    if x['slug'] == 'brand-identity-cost': x.update({'title': title, 'description': desc, 'date': 'Nov 30, 2026', 'readTime': '16 min read'})
json.dump(idx, open('public/content/blog/index.json', 'w'), ensure_ascii=False, indent=2)
print('ok', N, NT, NP, len(body))
