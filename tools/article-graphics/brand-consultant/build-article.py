# Builds public/content/blog/brand-consultant.json (buyer question: what a brand consultant does,
# costs and when to hire one) and its index.json entry. Run from the repo root.
# Prices come from the verified dataset in tools/article-graphics/brand-identity-cost/packages.py.
import json, os, re

SLUG = "brand-consultant"
P = f"public/content/blog/{SLUG}.json"
I = f"/images/blog/{SLUG}"
DATE = "Dec 1, 2026"
title = "What a Brand Consultant Does"
desc = ("What a brand consultant does, what they deliver, what they cost and when to hire one, "
        "with real published prices from $3,000 to $100,000 and the questions to ask first.")
seo_title = "Brand Consultant: What They Do, Cost and When to Hire One"


def fig(src, alt, w=1920, h=1080):
    # Graphics are added once they exist on disk, so the article can be built before the Figma export.
    if src.startswith(I) and not os.path.exists("public" + src):
        return ""
    return f'<figure><img src="{src}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async" /></figure>'


body = f'''<p><strong>A brand consultant is an outside expert who helps a company decide what its brand stands for and how it should look, sound and compete.</strong></p>
<p>The work usually covers <strong>an audit of where the brand is now, positioning, messaging and the direction for the visual identity</strong>.</p>
<p>Some consultants stop at strategy and hand you a document, while others also design the identity that brings it to life.</p>
{fig("/images/blog/best-senior-freelance-brand-designers/arek-at-studio-desk-portrait.webp", "Arek Dvornechuck, a brand consultant and senior brand designer, at his studio desk in Brooklyn", 1200, 1600)}
<p>I'm Arek Dvornechuck, a brand designer and consultant in New York with over 20 years of brand work.</p>
<p>I sell brand strategy and identity myself, so I have a stake in this topic, and I'll say plainly when you don't need someone like me.</p>
<p><strong>Key takeaways</strong></p>
<ul>
<li>A brand consultant answers the hard questions first: <strong>who the brand is for, why it wins and what it should say</strong>.</li>
<li>Typical deliverables are a brand audit, a positioning statement, messaging, a voice and a brief for the identity.</li>
<li>Published prices for strategy with an identity run from about <strong>$3,000 with a senior independent</strong> to <strong>$10,000 to $15,000 at a small studio</strong> and <strong>$60,000 to $100,000 at an agency</strong>.</li>
<li>Hire one when the brand has to change for a reason: a raise, a rebrand, a merger, a new market or a brand that no longer fits the company.</li>
<li>The biggest risk is <strong>strategy that never turns into design</strong>, so ask who builds the identity before you sign.</li>
</ul>
<h2 id="what-is-a-brand-consultant">What is a brand consultant?</h2>
<p>A brand consultant is a senior specialist you bring in for a project, not an employee.</p>
<p>They look at your business from the outside, the way a customer or an investor would, and tell you what the brand needs to change.</p>
<p>The title covers a wide range of people, from solo strategists to global firms called brand consultancies.</p>
<p>What they share is the job: <strong>turning a business strategy into a clear brand that people remember and choose</strong>.</p>
<h2 id="brand-consultant-vs">Brand consultant vs brand strategist, designer and agency</h2>
<p>The titles overlap, so here is how they usually differ in practice.</p>
<div style="overflow-x:auto"><table>
<thead><tr><th></th><th>Main job</th><th>What you get</th></tr></thead>
<tbody>
<tr><td><strong>Brand consultant</strong></td><td>Advises on what the brand should be and how to change it</td><td>Audit, positioning, messaging, identity direction, rollout plan</td></tr>
<tr><td><strong>Brand strategist</strong></td><td>Defines positioning, audience and messaging</td><td>A strategy document and workshop outputs</td></tr>
<tr><td><strong>Brand designer</strong></td><td>Designs the visual identity</td><td>Logo, colours, type, guidelines and files</td></tr>
<tr><td><strong>Marketing consultant</strong></td><td>Grows demand through channels and campaigns</td><td>A marketing plan, ads, funnels and reports</td></tr>
<tr><td><strong>Branding agency</strong></td><td>Runs strategy, design and rollout with a team</td><td>All of the above, at a larger scale and price</td></tr>
</tbody>
</table></div>
<p>In small projects one senior person often covers the first three rows, which is why the titles blur.</p>
<p>If you want the difference between brand and marketing work in more depth, see my guide to <a href="/blog/brand-strategy">brand strategy</a>.</p>
<h2 id="what-does-a-brand-consultant-do">What does a brand consultant do?</h2>
<p>Most brand consulting projects come down to six jobs.</p>
{fig(f"{I}/what-a-brand-consultant-does.webp", "What a brand consultant does: an audit of where you are now, a position for why you win and a message for what you say")}
<ul>
<li><strong>Brand audit:</strong> a review of how the brand looks, sounds and performs today, across the site, sales materials and social. See how to run a <a href="/blog/brand-audit">brand audit</a>.</li>
<li><strong>Research and competitive analysis:</strong> interviews with founders, customers and the team, plus a map of how competitors present themselves.</li>
<li><strong>Positioning:</strong> one clear answer to who the brand is for, what it offers and why it is different. Read more on <a href="/blog/brand-positioning">brand positioning</a>.</li>
<li><strong>Messaging and voice:</strong> the core message, proof points and the tone the brand speaks in. See <a href="/blog/brand-voice">brand voice</a>.</li>
<li><strong>Naming and architecture:</strong> when needed, a new name or a structure for how products and sub-brands relate. See <a href="/blog/brand-naming">brand naming</a> and <a href="/blog/brand-architecture">brand architecture</a>.</li>
<li><strong>Identity direction and rollout:</strong> the brief for the logo and visual system, and a plan for where the new brand appears first.</li>
</ul>
<p>The output is not a slide deck for its own sake.</p>
<p><strong>A good consultant leaves you with decisions</strong>: a position you can repeat, words your team can use and a direction a designer can build.</p>
<h2 id="brand-consulting-process">The brand consulting process</h2>
<p>The labels change from one consultant to the next, but the order is almost always the same.</p>
{fig(f"{I}/brand-consulting-process.webp", "Brand consulting process in four steps: discover, define, design and deploy")}
<ol>
<li><strong>Discover:</strong> the audit, interviews and competitor review. Usually a few days to two weeks.</li>
<li><strong>Define:</strong> positioning, messaging and personality, often agreed in a <a href="/blog/branding-workshop">branding workshop</a>.</li>
<li><strong>Design:</strong> the identity built on that strategy, either by the consultant or by a designer they brief.</li>
<li><strong>Deploy:</strong> <a href="/blog/brand-guidelines">brand guidelines</a>, templates and the first places the brand goes live.</li>
</ol>
<p>A small project can run all four steps in one or two weeks; a large company with many stakeholders can take several months.</p>
<p>For a step-by-step view of my own version, see the <a href="/blog/branding-process">branding process</a>.</p>
<h2 id="types-of-brand-consultants">Types of brand consultants</h2>
<p>Who you hire matters more than the title on their website.</p>
<ul>
<li><strong>Independent strategist:</strong> one person who does research, positioning and messaging, then hands the design to someone else.</li>
<li><strong>Designer-consultant:</strong> one senior person who does the strategy and designs the identity, so nothing gets lost between the two.</li>
<li><strong>Boutique consultancy or studio:</strong> a small team with a strategist, designers and sometimes a writer or developer.</li>
<li><strong>Global brand consultancy:</strong> firms such as Interbrand, Landor and Prophet, built for large companies, many markets and long rollouts.</li>
</ul>
<p>For a startup or a small company, the first two are usually the right size.</p>
<p>For a company with dozens of brands and thousands of employees, a large consultancy earns its fee.</p>
<h2 id="how-much-does-a-brand-consultant-cost">How much does a brand consultant cost?</h2>
<p>These are published prices for brand strategy with an identity, from my <a href="/blog/brand-identity-cost">brand identity cost comparison</a>.</p>
{fig(f"{I}/brand-consultant-prices.webp", "Bar chart of published brand consulting prices: Ebaq Design $3k, Studiolit $10k, 8GNC $12.5k, Outerbloc $15k, Ramotion $60k and Under $100k")}
<div style="overflow-x:auto"><table>
<thead><tr><th>Provider</th><th>What it covers</th><th>Price</th><th>Time</th></tr></thead>
<tbody>
<tr><td><strong>Ebaq Design (me)</strong></td><td>Brand strategy and positioning, or a complete identity in a one-week sprint</td><td>$3,000 a week</td><td>1 week</td></tr>
<tr><td><strong>Studio Eight Creative</strong></td><td>Strategy, logo suite, visual identity and creative direction</td><td>from $3,000</td><td>Not listed</td></tr>
<tr><td><strong>Studiolit</strong></td><td>Complete strategy and brand identity engagement</td><td>$10,000</td><td>Not listed</td></tr>
<tr><td><strong>8GNC</strong></td><td>Strategy and a full brand system</td><td>$12,500</td><td>3 months</td></tr>
<tr><td><strong>Brand Purist</strong></td><td>Rebrand strategy and design</td><td>from £9,700 (about $13,100)</td><td>6 weeks</td></tr>
<tr><td><strong>Outerbloc</strong></td><td>Strategy, messaging, tone of voice and identity</td><td>$15,000</td><td>3 weeks</td></tr>
<tr><td><strong>Ramotion</strong></td><td>Strategy, visual identity system and pitch deck</td><td>$60,000</td><td>3.5 months</td></tr>
<tr><td><strong>Under</strong></td><td>A full brand with strategy and system</td><td>$100,000</td><td>Not listed</td></tr>
</tbody>
</table></div>
<p>Global consultancies such as Interbrand, Landor and Prophet don't publish prices, because every engagement is scoped to the client.</p>
<p><strong>What moves the price</strong> is the amount of research, the number of people who need to agree, whether naming is included and whether the identity is part of the job.</p>
<p>Strategy on its own is cheaper than strategy plus design, but you will still need to pay someone to design the identity afterwards.</p>
<h2 id="when-to-hire-a-brand-consultant">When to hire a brand consultant</h2>
<p>Hire one when the brand has to change for a business reason, not because you are bored of the logo.</p>
{fig(f"{I}/when-to-hire-a-brand-consultant.webp", "When to hire a brand consultant: before a raise, after a merger, for a new market or when the brand no longer fits, because change needs a reason")}
<ul>
<li><strong>Before a fundraise:</strong> investors judge the story and the polish in minutes. See <a href="/blog/branding-before-fundraising">branding before fundraising</a>.</li>
<li><strong>After a merger or acquisition:</strong> two brands need one story. See <a href="/blog/rebranding-after-acquisition">rebranding after an acquisition</a>.</li>
<li><strong>When you move up-market or into a new market:</strong> the brand that won your first customers may not win the next ones.</li>
<li><strong>When the team describes the company five different ways:</strong> that is a positioning problem, not a design problem.</li>
<li><strong>Before a rebrand or a new website:</strong> strategy first keeps you from redesigning twice. See <a href="/blog/brand-refresh">brand refresh vs rebrand</a>.</li>
</ul>
<h2 id="when-you-dont-need-one">When you don't need a brand consultant</h2>
<p>You probably don't need one yet if you are still testing whether anyone wants the product.</p>
<p>A simple, clean identity and a clear one-line description will carry you until you have real customers to learn from.</p>
<p>You also don't need a separate consultant if the designer you hire already starts every project with positioning and research.</p>
<p>Many good brand designers do, so ask what happens before the first sketch.</p>
<h2 id="how-to-choose-a-brand-consultant">How to choose a brand consultant</h2>
<p>A few direct questions sort out most of the risk.</p>
<ul>
<li>Who exactly will do the work, and can I see strategy and identity they did themselves?</li>
<li>What do I get at the end: decisions and a finished identity, or a document?</li>
<li>How do you research the market, and who do you interview?</li>
<li>How many people on our side need to be involved, and how do you get them to agree?</li>
<li>What is the fixed price, the timeline and what is not included?</li>
</ul>
<p>For a longer list with good and bad answers, see <a href="/blog/questions-to-ask-brand-designer">questions to ask before hiring a brand designer</a>.</p>
<p><strong>Red flags</strong> are a long discovery phase with no fixed end, a strategy deck full of generic values, and a senior person who sells the project and then disappears.</p>
<h2 id="where-i-fit">Where I fit</h2>
<p>I work as a designer-consultant: I do the strategy and I design the identity, so the person who understood your business is the one who draws it.</p>
<p>A <a href="/services/brand-strategy"><strong>brand strategy and positioning</strong></a> week covers the audit, the competition, the audience and the messaging, for $3,000.</p>
<p>A <a href="/brand-sprint"><strong>Brand Sprint</strong></a> turns that into a complete identity in one week, also for a flat $3,000.</p>
<p>If you need a large research programme across many markets, I'll tell you on the first call that a bigger firm is the better fit.</p>
<p>If you are still comparing options, see how a <a href="/blog/brand-sprint-vs-agency">brand sprint compares with an agency</a> and whether a <a href="/blog/freelancer-vs-studio">senior freelancer or a small studio</a> suits you better.</p>
<h2 id="conclusion">The short version</h2>
<p>A brand consultant earns their fee when they leave you with clear decisions and a brand your team can use the next day.</p>
<p>Hire one when the business has changed and the brand hasn't caught up, and make sure the strategy turns into real design.</p>
<p>Browse my <a href="/work"><strong>past work</strong></a> and <a href="/start"><strong>schedule a call</strong></a> to talk through your brand.</p>'''

faq = [
    {"question": "What does a brand consultant do?",
     "answer": "A brand consultant helps a company decide what its brand stands for and how it should look and sound. The work usually includes a brand audit, research, positioning, messaging, voice and direction for the visual identity, and sometimes naming and the identity design itself."},
    {"question": "How much does a brand consultant cost?",
     "answer": "Published prices for brand strategy with an identity start around $3,000 with a senior independent consultant, run from about $10,000 to $15,000 at small studios and reach $60,000 to $100,000 at agencies. I offer a brand strategy and positioning week, or a complete identity in one week, for a flat $3,000."},
    {"question": "What is the difference between a brand consultant and a brand strategist?",
     "answer": "A brand strategist focuses on positioning, audience and messaging. A brand consultant usually covers that too, but also advises on the identity, naming, architecture and how the new brand rolls out. In small projects one senior person often does both."},
    {"question": "When should a company hire a brand consultant?",
     "answer": "Hire one when the brand has to change for a business reason: before a fundraise, after a merger or acquisition, when moving into a new market, before a rebrand or new website, or when the team can no longer describe the company the same way."},
    {"question": "Is a brand consultant worth it for a startup?",
     "answer": "Once you have real customers and a reason to change, yes, as long as the strategy turns into a finished identity. Before product-market fit, a simple clean identity and a clear one-line description are usually enough."},
]

text = re.sub(r"<[^>]+>", " ", body)
words = len(text.split()) + sum(len((f["question"] + " " + f["answer"]).split()) for f in faq)
read = f"{max(1, round(words / 230))} min read"

cover = f"{I}/cover-collage.webp"
if os.path.exists("public" + cover):
    image = {"src": cover, "alt": open("tools/article-graphics/brand-consultant/cover_alt.txt").read().strip(),
             "thumbnail": f"{I}/cover-collage-768w.webp"}
    og = f"{I}/cover-collage-og.webp"
else:
    image = {"src": "/images/blog/best-senior-freelance-brand-designers/arek-at-studio-desk-portrait.webp",
             "alt": "Arek Dvornechuck, a brand consultant and senior brand designer, at his studio desk in Brooklyn"}
    og = image["src"]

art = {
    "slug": SLUG, "url": f"/blog/{SLUG}", "title": title,
    "category": "Branding", "categorySlug": "branding", "author": "arek-dvornechuck-ebaqdesign",
    "date": DATE, "readTime": read, "description": desc, "image": image,
    "seo": {"title": seo_title, "description": desc, "image": og},
    "body": body, "faq": faq,
    "tags": ["brand consultant", "brand consulting", "branding consultant", "brand strategy consultant"],
}
json.dump(art, open(P, "w"), indent=2, ensure_ascii=False)
open(P, "a").write("\n")

IX = "public/content/blog/index.json"
idx = json.load(open(IX))
entry = {k: art[k] for k in ["slug", "url", "title", "description", "category", "categorySlug", "readTime", "date", "image"]}
idx = [p for p in idx if p["slug"] != SLUG]
idx.insert(0, entry)
json.dump(idx, open(IX, "w"), indent=2, ensure_ascii=False)  # file has no trailing newline
print("built", P, read, words, "words")
