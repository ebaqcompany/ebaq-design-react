# Builds public/content/blog/competitive-brand-analysis.json and its index.json entry. Run from the repo root.
# Worked examples reuse the startup-brand-teardowns research (homepages captured Nov 25, 2026).
import json, os, re

SLUG = "competitive-brand-analysis"
P = f"public/content/blog/{SLUG}.json"
I = f"/images/blog/{SLUG}"
T = "/images/blog/startup-brand-teardowns"
DATE = "Dec 1, 2026"
title = "How to Do a Competitive Brand Analysis"
desc = ("How to do a competitive brand analysis in eight steps: pick rivals, compare positioning, message, "
        "look and proof, check AI search, and find the position nobody owns. With a template and real examples.")
seo_title = "Competitive Brand Analysis: 8 Steps, Template and Examples"


def fig(src, alt, w=1920, h=1080):
    if src.startswith(I) and not os.path.exists("public" + src):
        return ""
    return f'<figure><img src="{src}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async" /></figure>'


body = f'''<p><strong>A competitive brand analysis compares how your brand and your closest rivals position themselves, what they say, how they look and what proof they show.</strong></p>
<p>The goal is not a long report about other companies.</p>
<p>The goal is to <strong>find a position, a message and a look that nobody in your market owns yet</strong>, so buyers can tell you apart in seconds.</p>
{fig(f"{T}/startup-teardown-01-ramp-vs-brex.webp", "Ramp and Brex homepages side by side, captured on November 25, 2026, as an example of a competitive brand analysis")}
<p>I'm Arek Dvornechuck, a brand designer in New York, and this is the analysis I run at the start of every brand strategy project.</p>
<p><strong>Key takeaways</strong></p>
<ul>
<li>Compare <strong>three to six rivals</strong>: the leader, your closest direct competitor, a challenger and the alternative buyers use instead, such as a spreadsheet or an agency.</li>
<li>For each one, compare <strong>positioning</strong> and the three layers buyers see: <strong>message, look and proof</strong>.</li>
<li>Run the <strong>headline swap test</strong>: if your headline could sit on a rival's homepage, it isn't doing its job.</li>
<li>Ask ChatGPT, Perplexity and Google's AI Mode the questions your buyers ask, and note who gets recommended.</li>
<li>End with a decision: <strong>one idea, one colour and one kind of proof you will own</strong>.</li>
</ul>
<h2 id="what-is-competitive-brand-analysis">What is a competitive brand analysis?</h2>
<p>It is a structured look at how buyers see you next to the alternatives.</p>
<p>A general competitive analysis covers products, pricing, features and search traffic.</p>
<p><strong>A competitive brand analysis covers perception</strong>: who each brand is for, what it promises, how it sounds and looks, and why anyone should believe it.</p>
<p>It is usually the first step of a <a href="/blog/brand-strategy">brand strategy</a> and sits next to a <a href="/blog/brand-audit">brand audit</a>, which looks at your own brand in depth.</p>
<h2 id="when-to-do-one">When to do a competitive brand analysis</h2>
<ul>
<li><strong>Before positioning, naming or a rebrand:</strong> you can't choose a different position until you know which ones are taken.</li>
<li><strong>Before a fundraise:</strong> investors will compare you with the companies in their portfolio and on their shortlist. See <a href="/blog/branding-before-fundraising">branding before fundraising</a>.</li>
<li><strong>When a new rival appears or an old one rebrands:</strong> your difference may have shrunk overnight.</li>
<li><strong>Once or twice a year anyway:</strong> homepages change often, so a six-month-old analysis is already out of date.</li>
</ul>
<h2 id="what-to-compare">What to compare</h2>
<p><strong>Positioning sits underneath everything</strong>: who the brand is for, what it offers and why it is different.</p>
<p>Buyers see that positioning through three layers you can compare directly.</p>
{fig(f"{I}/what-to-compare-in-a-competitive-brand-analysis.webp", "What to compare in a competitive brand analysis: the message they say, the look they show and the proof that makes buyers believe")}
<ul>
<li><strong>Message:</strong> the headline, the tagline, the words it repeats and its tone of voice.</li>
<li><strong>Look:</strong> the logo, colour, typography, photography and layout.</li>
<li><strong>Proof:</strong> numbers, customer logos, reviews, awards and how much of the product it shows.</li>
</ul>
<h2 id="how-to-do-it">How to do a competitive brand analysis in 8 steps</h2>
<p>The whole process takes a day or two for a startup, and longer for a company with many markets.</p>
{fig(f"{I}/competitive-brand-analysis-process.webp", "Competitive brand analysis process: collect the evidence, compare the brands, ask AI search and find the gaps")}
<h3>1. Pick three to six rivals</h3>
<p>Start with the question you need answered, such as "how do we look premium next to cheaper tools?"</p>
<p>Then pick the rivals that matter for that question:</p>
<ul>
<li><strong>The leader</strong> everyone in the category is measured against.</li>
<li><strong>Your closest direct competitor</strong>, the one that shows up in the same deals.</li>
<li><strong>A fast-growing challenger</strong>, because that is where the category is heading.</li>
<li><strong>The alternative</strong> buyers use instead of any product: a spreadsheet, an agency or doing nothing.</li>
</ul>
<p>Ask your sales team or your last ten customers who else they looked at; their list is better than yours.</p>
<h3>2. Collect the evidence</h3>
<p>Save the same set of things for every brand, on the same day, so the comparison is fair.</p>
<ul>
<li>A screenshot of the homepage above the fold, with the date.</li>
<li>The logo, the main colours and the typefaces.</li>
<li>The About page, the pricing page and one sales or product page.</li>
<li>Recent social posts and ads, and a few customer reviews.</li>
</ul>
<p>Put everything on one board, in Figma or on a wall, so you can see the whole market at once.</p>
<h3>3. Compare positioning</h3>
<p>Write one line for each brand: <strong>"For [who], [brand] is the [category] that [difference]."</strong></p>
<p>If you can't write that line from what the brand shows, the brand is not clear, and that is a gap you can take.</p>
<p>See <a href="/blog/positioning-statement">how to write a positioning statement</a> for the full format.</p>
<h3>4. Compare the message</h3>
<p>Copy every headline into one list and read them together.</p>
<p>You will find the words the whole category uses, such as "all-in-one", "seamless" or "powerful".</p>
<p><strong>Those words are free to use but impossible to own</strong>, so they can't be the heart of your message.</p>
<p>Then run the <strong>headline swap test</strong>: put your headline on each rival's homepage and see whether it still makes sense.</p>
<h3>5. Compare the look</h3>
<p>Line up the logos and colours in one row.</p>
<p>In most categories one or two colours dominate, and the leader owns the most common one.</p>
<p>A challenger usually wins attention by <strong>looking unlike the leader</strong>, not by looking like a cheaper copy of it.</p>
<p>For more on choosing colour, see <a href="/blog/color-meanings">colour meanings</a> and <a href="/blog/logo-color">logo colour</a>.</p>
<h3>6. Compare the proof</h3>
<p>Note what each brand uses to make you believe it: live numbers, customer logos, reviews, analyst awards or the product itself.</p>
<p>Brands that show proof beat brands that use adjectives, because buyers have heard every adjective before.</p>
<h3>7. Check AI search</h3>
<p>Buyers now ask ChatGPT, Perplexity and Google's AI Mode which company to choose, so this belongs in the analysis.</p>
<p>Type in the questions your buyers ask, in a private or signed-out window, and record who gets named and which sources are cited.</p>
<p>When I ran 23 buyer questions across those three tools for my own studio in November 2026, I was recommended in only 3 of 69 answers, while third-party lists and review sites were cited again and again.</p>
<p><strong>That told me more about where to compete than any homepage did.</strong></p>
<h3>8. Find the gaps and decide</h3>
<p>Look across your board for what nobody owns: a buyer nobody speaks to, a promise nobody makes, a colour nobody uses or proof nobody shows.</p>
<p>Then decide <strong>one idea, one colour and one kind of proof</strong> you will own, and write them down.</p>
<p>An analysis without that decision is just research.</p>
<h2 id="worked-example">A worked example: Ramp vs Brex</h2>
<p>Here is the method applied to two corporate card companies that sell to the same finance teams, from my <a href="/blog/startup-brand-teardowns">startup brand teardowns</a>.</p>
<div style="overflow-x:auto"><table>
<thead><tr><th></th><th>Brex</th><th>Ramp</th></tr></thead>
<tbody>
<tr><td><strong>Headline</strong></td><td>"Finance built for speed and control"</td><td>"Time is money. Save both."</td></tr>
<tr><td><strong>Main idea</strong></td><td>Speed and control</td><td>Saving time and money</td></tr>
<tr><td><strong>Look</strong></td><td>Large product photo of a card and a phone</td><td>One solar yellow button on a calm page</td></tr>
<tr><td><strong>Proof</strong></td><td>The product shown in use</td><td>Live counters of work done on Ramp today</td></tr>
<tr><td><strong>Swap test</strong></td><td>Could describe almost any finance tool</td><td>One idea in four words, hard to copy</td></tr>
</tbody>
</table></div>
<p>The analysis points to a clear lesson: <strong>own one idea and one colour, and prove it with numbers</strong>.</p>
<p>The same method on Linear and Jira shows the other big pattern.</p>
{fig(f"{T}/startup-teardown-02-linear-vs-jira.webp", "Linear and Jira homepages side by side, captured on November 25, 2026: the challenger looks unlike the leader")}
<p>Jira sells reassurance to the people who buy software, with a Gartner banner and a blue sign-up form.</p>
<p>Linear sells taste to the people who use it, with a dark, quiet page and the product as the hero.</p>
<p>The challenger chose to look like the opposite of the leader, and that became its brand.</p>
<h2 id="template">Competitive brand analysis template</h2>
<p>Copy this grid into a spreadsheet and fill one column per brand, starting with your own.</p>
<div style="overflow-x:auto"><table>
<thead><tr><th></th><th>You</th><th>Leader</th><th>Direct rival</th><th>Challenger</th></tr></thead>
<tbody>
<tr><td><strong>Who it's for</strong></td><td></td><td></td><td></td><td></td></tr>
<tr><td><strong>Homepage headline</strong></td><td></td><td></td><td></td><td></td></tr>
<tr><td><strong>Main promise</strong></td><td></td><td></td><td></td><td></td></tr>
<tr><td><strong>Words it repeats</strong></td><td></td><td></td><td></td><td></td></tr>
<tr><td><strong>Tone of voice</strong></td><td></td><td></td><td></td><td></td></tr>
<tr><td><strong>Logo and colour</strong></td><td></td><td></td><td></td><td></td></tr>
<tr><td><strong>Photography and layout</strong></td><td></td><td></td><td></td><td></td></tr>
<tr><td><strong>Proof it shows</strong></td><td></td><td></td><td></td><td></td></tr>
<tr><td><strong>Named in AI search?</strong></td><td></td><td></td><td></td><td></td></tr>
<tr><td><strong>What it owns</strong></td><td></td><td></td><td></td><td></td></tr>
</tbody>
</table></div>
<p>Finish with three lines under the grid: the idea you will own, the colour you will own and the proof you will show.</p>
<h2 id="questions-to-ask">Four quick tests for every rival</h2>
{fig(f"{I}/competitive-brand-analysis-tests.webp", "Four quick tests for every rival: swap the headlines, check the colour against the leader, look for proof instead of adjectives and see who AI search names")}
<ul>
<li><strong>Swap test:</strong> does the headline still work on a rival's site?</li>
<li><strong>Colour test:</strong> is it the same colour as the leader?</li>
<li><strong>Proof test:</strong> does it show numbers and customers, or only adjectives?</li>
<li><strong>AI test:</strong> does ChatGPT or Perplexity name it when buyers ask for a recommendation?</li>
</ul>
<h2 id="mistakes">Common mistakes</h2>
<ul>
<li><strong>Copying the leader:</strong> you end up looking like a cheaper version of it.</li>
<li><strong>Comparing features instead of perception:</strong> buyers choose the brand they understand, not the longest feature list.</li>
<li><strong>Too many competitors:</strong> twenty brands blur together; four or five give you clear patterns.</li>
<li><strong>Only direct rivals:</strong> the real alternative is often a spreadsheet, an agency or doing nothing.</li>
<li><strong>No decision at the end:</strong> the analysis only pays off when it changes your position, message or design.</li>
</ul>
<h2 id="how-i-use-it">How I use it with clients</h2>
<p>I run this analysis in the first days of every <a href="/services/brand-strategy"><strong>brand strategy</strong></a> week and every <a href="/brand-sprint"><strong>Brand Sprint</strong></a>.</p>
<p>The board of rival homepages goes into the first workshop, and the gaps we find become the brief for the identity.</p>
<p>If you'd rather have an outside expert run it, see <a href="/blog/brand-consultant">what a brand consultant does</a>.</p>
<h2 id="conclusion">The short version</h2>
<p>Put your brand next to three to six rivals, compare positioning, message, look and proof, and check who AI search recommends.</p>
<p>Then pick the one idea, colour and proof nobody owns, and build your brand around them.</p>
<p>Browse my <a href="/work"><strong>past work</strong></a> and <a href="/start"><strong>schedule a call</strong></a> if you want help turning the analysis into a brand.</p>'''

faq = [
    {"question": "What is a competitive brand analysis?",
     "answer": "It is a comparison of how your brand and your closest rivals position themselves, what they say, how they look and what proof they show. The goal is to find a position, message and look that nobody in your market owns yet."},
    {"question": "How is it different from a competitive analysis?",
     "answer": "A general competitive analysis covers products, pricing, features and marketing channels. A competitive brand analysis covers perception: who each brand is for, what it promises, how it sounds and looks, and why buyers believe it."},
    {"question": "How many competitors should I compare?",
     "answer": "Three to six: the category leader, your closest direct competitor, a fast-growing challenger and the alternative buyers use instead of any product, such as a spreadsheet or an agency. More than that and the patterns blur."},
    {"question": "How long does a competitive brand analysis take?",
     "answer": "For a startup, a day or two is enough to collect the evidence, compare the brands and decide what to own. Large companies with many markets and sub-brands need several weeks."},
    {"question": "What should I do with the results?",
     "answer": "Decide one idea, one colour and one kind of proof that no rival owns, and use them as the brief for your positioning, messaging and visual identity. An analysis without that decision is just research."},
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
    image = {"src": f"{T}/startup-teardown-01-ramp-vs-brex.webp",
             "alt": "Ramp and Brex homepages side by side, captured on November 25, 2026"}
    og = image["src"]

art = {
    "slug": SLUG, "url": f"/blog/{SLUG}", "title": title,
    "category": "Brand Strategy", "categorySlug": "brand-strategy", "author": "arek-dvornechuck-ebaqdesign",
    "date": DATE, "readTime": read, "description": desc, "image": image,
    "seo": {"title": seo_title, "description": desc, "image": og},
    "body": body, "faq": faq,
    "tags": ["competitive brand analysis", "competitor brand analysis", "competitive brand audit", "brand strategy"],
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
