# Rebuilds public/content/blog/branding-brand-identity.json in place (same URL) and its index.json entry.
# Run from the repo root. Search Console (Sep-Nov 2026): "branding and brand identity" 1,660 impressions at p29,
# "brand image" 728, "branding and identity" 360, "brand identity vs brand strategy" 323. The old page was a 2,000-word essay.
import json, os, re

SLUG = "branding-brand-identity"
P = f"public/content/blog/{SLUG}.json"
I = f"/images/blog/{SLUG}"
O = "/case-study/orbio"
DATE = "Dec 1, 2026"
title = "Brand vs Branding vs Brand Identity"
desc = ("Brand is what people feel, branding is the work you do, and brand identity is what people see. "
        "Clear definitions, how they differ from brand image and brand strategy, and a real example.")
seo_title = "Branding and Brand Identity: The Difference, With Examples"


def fig(src, alt, w=1920, h=1080):
    if src.startswith(I) and not os.path.exists("public" + src):
        return ""
    return f'<figure><img src="{src}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async" /></figure>'


body = f'''<p><strong>A brand is what people feel about a company. Branding is the work you do to shape that feeling. Brand identity is what people see: the name, logo, colours, type, imagery and voice.</strong></p>
<p>The three words get used as if they mean the same thing, and that confusion costs founders money.</p>
<p>They hire a designer for "a brand" and get a logo, or they hire a strategist for "branding" and get a deck with no visuals.</p>
{fig(f"{I}/brand-vs-branding-vs-brand-identity.webp", "Brand vs branding vs brand identity: brand is what people feel, branding is the work you do, identity is what people see")}
<p>I'm Arek Dvornechuck, a brand designer in New York. This is how I explain the difference to clients.</p>
<p><strong>Key takeaways</strong></p>
<ul>
<li><strong>Brand</strong> is the perception in people's heads. You can influence it, but you don't own it.</li>
<li><strong>Branding</strong> is the process: strategy, identity design and using the identity everywhere, again and again.</li>
<li><strong>Brand identity</strong> is the set of assets you control: name, logo, colour, typography, imagery and voice.</li>
<li><strong>Brand image</strong> is what people actually think of you today. The gap between identity and image is what branding works on.</li>
<li><strong>Brand strategy</strong> comes first. It decides what the identity has to say.</li>
</ul>
<h2 id="the-difference">The difference at a glance</h2>
<p>Five terms cover the whole subject. Here is each one in a single line.</p>
<table>
<thead><tr><th>Term</th><th>What it is</th><th>Who controls it</th><th>Example</th></tr></thead>
<tbody>
<tr><td><strong>Brand</strong></td><td>The feeling and reputation people hold about a company</td><td>The audience</td><td>"Apple is simple and premium"</td></tr>
<tr><td><strong>Branding</strong></td><td>The work of shaping that feeling</td><td>The company</td><td>A rebrand, a launch, a consistent website and sales deck</td></tr>
<tr><td><strong>Brand identity</strong></td><td>The assets people see and hear</td><td>The company</td><td>Logo, colours, typefaces, imagery, tone of voice</td></tr>
<tr><td><strong>Brand image</strong></td><td>What people think of the brand right now</td><td>The audience</td><td>Reviews, word of mouth, what ChatGPT says about you</td></tr>
<tr><td><strong>Brand strategy</strong></td><td>The plan for who you serve and why you are different</td><td>The company</td><td>Positioning, audience, message, personality</td></tr>
</tbody>
</table>
<h2 id="what-is-a-brand">What is a brand?</h2>
<p>A brand is a person's gut feeling about a company, product or person.</p>
<p>It is built from everything they have seen, heard and experienced: the product, the price, the service, the website, what friends said and what the company stands for.</p>
<p>That is why a brand is not a logo. <strong>You can change the logo in a week, but the feeling takes years to build and can change overnight.</strong></p>
<p>In practice a strong brand does three things for a business:</p>
<ul>
<li><strong>It makes choosing easy.</strong> Buyers short-list the names they already trust.</li>
<li><strong>It supports a higher price.</strong> People pay more for the brand they believe is better.</li>
<li><strong>It makes everything else cheaper.</strong> Ads, sales and hiring work better when people already know who you are.</li>
</ul>
<p><a href="/blog/what-is-branding">What is branding</a> goes deeper into how brands are built.</p>
<h2 id="what-is-branding">What is branding?</h2>
<p>Branding is the work a company does to shape how people see it.</p>
<p>It is a verb. It covers deciding what you want to be known for, designing the identity that expresses it and then using that identity everywhere, consistently, for years.</p>
<p>For a startup, branding usually happens in three stages:</p>
<ol>
<li><strong>Strategy:</strong> who you serve, what you offer and why you are different. See <a href="/blog/brand-strategy">brand strategy</a>.</li>
<li><strong>Identity design:</strong> the name, logo, colour, type, imagery and voice. See the <a href="/blog/logo-design-process">logo design process</a>.</li>
<li><strong>Rollout:</strong> the website, pitch deck, product, social posts, packaging and signage, all built from one set of rules.</li>
</ol>
<p>Branding never really ends. The rollout continues every time someone designs a slide, writes a post or ships a screen.</p>
<p>It is also not new: people branded cattle, pottery and bread long before logos existed. The <a href="/blog/history-of-branding">history of branding</a> covers that story.</p>
<h2 id="what-is-brand-identity">What is brand identity?</h2>
<p>Brand identity is the set of tangible assets a company uses to express its brand.</p>
<p>It is the part of the brand you can see, hear and hold, and the only part you control completely.</p>
{fig(f"{I}/brand-identity-elements.webp", "What brand identity includes: name and logo, colour palette, typography, imagery and voice, working as one system")}
<p>A complete brand identity usually includes:</p>
<ul>
<li><strong>Name and logo:</strong> the primary logo, a symbol or monogram, and lockups for different spaces.</li>
<li><strong>Colour palette:</strong> one or two main colours, an accent and the neutrals around them.</li>
<li><strong>Typography:</strong> a headline typeface, a body typeface and the rules for sizes and spacing.</li>
<li><strong>Imagery:</strong> the style of photography, illustration, icons and graphic elements.</li>
<li><strong>Voice:</strong> how the brand writes, from the tagline to error messages. See <a href="/blog/brand-voice">brand voice</a>.</li>
<li><strong>Guidelines:</strong> the rules that keep everyone using it the same way. See <a href="/blog/brand-guidelines">brand guidelines</a>.</li>
</ul>
<p>The key word is <strong>system</strong>. A logo on its own is not an identity; it is one part of it.</p>
<p>The identity works when every piece looks like it came from the same company, so people recognise you even when the logo is not on the page.</p>
<h3>Brand identity vs visual identity</h3>
<p>Visual identity is the part of brand identity you can see: logo, colour, type and imagery.</p>
<p>Brand identity is a little wider and also includes the name and the voice.</p>
<p>Most people, and most design studios, use the two terms for the same thing.</p>
<h2 id="brand-identity-vs-brand-image">Brand identity vs brand image</h2>
<p><strong>Brand identity is what you send. Brand image is what people receive.</strong></p>
<p>Identity is how you want to be seen, expressed through the assets you design.</p>
<p>Image is how people actually see you, shaped by the identity but also by the product, the price, the service, reviews and the news.</p>
<p>When the two match, the brand is working. When they don't, you have a gap to close:</p>
<ul>
<li><strong>The identity promises more than the product delivers.</strong> People feel misled, and the image drops.</li>
<li><strong>The product is better than the identity looks.</strong> This is the common startup problem: a strong team and product behind a logo made in an afternoon. Buyers and investors judge the company as smaller than it is.</li>
</ul>
<p>To see your current image, ask ten customers to describe you in three words, read your reviews and ask ChatGPT and Google's AI Mode what they know about you. A <a href="/blog/brand-audit">brand audit</a> does this properly.</p>
<h2 id="brand-identity-vs-brand-strategy">Brand identity vs brand strategy</h2>
<p><strong>Brand strategy is the thinking. Brand identity is the strategy made visible.</strong></p>
<p>Strategy decides who you serve, what you promise, how you are different and what personality you have. The <a href="/blog/brand-strategy-elements">elements of brand strategy</a> lists the full set.</p>
<p>Identity turns those decisions into a logo, colours, type and words people can recognise.</p>
<p>Strategy should come first. Without it, the identity is a matter of taste, and every review meeting turns into an argument about which colour people like.</p>
<p>With it, each design choice can be checked against a decision you have already made: does this look like the <a href="/blog/brand-positioning">positioning</a> we agreed on?</p>
<h2 id="how-they-work-together">How they work together</h2>
<p>The four parts run in a loop: strategy shapes the identity, branding puts the identity in front of people, and over time that builds the brand image.</p>
{fig(f"{I}/how-brand-strategy-identity-and-branding-work-together.webp", "How they work together: brand strategy, then brand identity, then branding, then brand image")}
<p>What people think then feeds back into the next round of strategy. That is why brands evolve instead of starting over every few years.</p>
<h2 id="example">A real example: Orbio</h2>
<p><a href="/work/orbio">Orbio</a> is an AI startup that sells AI usage as credits, each worth $1, that can be spent across the major models with one API key.</p>
<p>It already had a 3D marble orb as its logo when it came to me for a one-week <a href="/brand-sprint">Brand Sprint</a>.</p>
{fig(f"{O}/01-logos.webp", "Orbio logo lockups in 3D and flat versions on light and dark backgrounds, from the Orbio brand identity", 1920, 1080)}
<p>Here is how the five terms played out:</p>
<ul>
<li><strong>Brand strategy:</strong> one master brand, Orbio, with each product named by a plain descriptor: Orbio Launchpad, Orbio Marketplace and Orbio Incognito.</li>
<li><strong>Brand identity:</strong> we kept the marble orb and built one system around it: an all-caps serif wordmark, a marble-and-brass palette with a single orange accent, and three typefaces, each with one job.</li>
<li><strong>Branding:</strong> the system was rolled out to the website, social templates, a billboard and merchandise, all from the same rules.</li>
<li><strong>Brand image:</strong> what investors, developers and token holders think when they see Orbio, which every one of those touchpoints now shapes the same way.</li>
</ul>
{fig(f"{O}/24-type-scale.webp", "Orbio type scale on black with headline, subhead, body and label samples, part of the Orbio visual identity", 1920, 1080)}
<p>Keeping the orb was a deliberate choice. An evolution keeps what people already recognise and fixes everything around it, which is often better than a full rebrand. The <a href="/blog/brand-refresh">brand refresh</a> guide explains when to choose which.</p>
<h2 id="what-founders-should-invest-in">What founders should invest in first</h2>
<p>You can't buy a brand. You can buy strategy and identity, and then do the branding work every day.</p>
<ul>
<li><strong>Pre-seed:</strong> a clear positioning line and a simple, solid identity: logo, colours, type and a homepage. See <a href="/blog/branding-before-fundraising">branding before fundraising</a>.</li>
<li><strong>Seed to Series A:</strong> a full identity system with guidelines, so the growing team stops inventing its own slides.</li>
<li><strong>Later:</strong> brand architecture for more products, and a refresh when the company has outgrown the first identity.</li>
</ul>
<p>A complete identity from a senior designer starts at about $3,000, and agencies charge from $15,000 to well over $100,000. <a href="/blog/brand-identity-cost">How much a brand identity costs</a> lists published prices from more than 150 studios.</p>
<h2 id="conclusion">The short version</h2>
<p>Brand is what people feel. Branding is the work you do. Brand identity is what people see.</p>
<p>Start with strategy, design an identity that expresses it, use it the same way everywhere, and the brand image follows.</p>
<p>See my <a href="/services/brand-design"><strong>brand identity design</strong></a> service and <a href="/work"><strong>past work</strong></a>, and <a href="/start"><strong>schedule a call</strong></a> if you want help with yours.</p>'''

faq = [
    {"question": "What is the difference between branding and brand identity?",
     "answer": "Branding is the process of shaping how people see a company: strategy, design and consistent use over time. Brand identity is the result you can see: the name, logo, colours, typography, imagery and voice. Branding is the work; identity is one of its main outputs."},
    {"question": "What is the difference between a brand and a brand identity?",
     "answer": "A brand is the feeling and reputation people hold about a company, and the audience owns it. A brand identity is the set of assets the company designs to influence that feeling, and the company owns it."},
    {"question": "Is a logo a brand identity?",
     "answer": "No. A logo is one part of a brand identity. A full identity also includes the colour palette, typography, imagery, voice and the guidelines for using them together."},
    {"question": "What is the difference between brand identity and brand image?",
     "answer": "Brand identity is how a company wants to be seen, expressed through the assets it designs. Brand image is how people actually see it, shaped by the identity but also by the product, the service, reviews and word of mouth."},
    {"question": "Which comes first, brand strategy or brand identity?",
     "answer": "Brand strategy. It decides who you serve, what you promise and how you are different. The identity then expresses those decisions visually, so design choices can be judged against the strategy instead of personal taste."},
    {"question": "What is the difference between brand identity and visual identity?",
     "answer": "Visual identity is the part you can see: logo, colour, type and imagery. Brand identity is slightly wider and also includes the name and tone of voice. Most designers use the two terms interchangeably."},
]

text = re.sub(r"<[^>]+>", " ", body)
words = len(text.split()) + sum(len((f["question"] + " " + f["answer"]).split()) for f in faq)
read = f"{max(1, round(words / 230))} min read"

cover = f"{I}/cover-collage.webp"
if os.path.exists("public" + cover):
    image = {"src": cover, "alt": open(f"tools/article-graphics/{SLUG}/cover_alt.txt").read().strip(),
             "thumbnail": f"{I}/cover-collage-768w.webp"}
    og = f"{I}/cover-collage-og.webp"
else:
    image = {"src": f"{I}/brand-vs-branding-vs-brand-identity.webp",
             "alt": "Brand vs branding vs brand identity: what people feel, the work you do and what people see"}
    og = image["src"]

art = {
    "slug": SLUG, "url": f"/blog/{SLUG}", "title": title,
    "category": "Brand Strategy", "categorySlug": "brand-strategy", "author": "arek-dvornechuck-ebaqdesign",
    "date": DATE, "readTime": read, "description": desc, "image": image,
    "seo": {"title": seo_title, "description": desc, "image": og},
    "body": body, "faq": faq,
    "tags": ["branding and brand identity", "brand vs branding", "brand identity", "brand image", "brand strategy"],
}
json.dump(art, open(P, "w"), indent=2, ensure_ascii=False)
open(P, "a").write("\n")

IX = "public/content/blog/index.json"
idx = json.load(open(IX))
entry = {k: art[k] for k in ["slug", "url", "title", "description", "category", "categorySlug", "readTime", "date", "image"]}
idx = [p for p in idx if p["slug"] != SLUG]
idx.insert(0, entry)
json.dump(idx, open(IX, "w"), indent=2, ensure_ascii=False)  # working copy has no trailing newline
print("built", P, read, words, "words")
