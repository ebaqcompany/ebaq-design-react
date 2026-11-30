// Converts prerendered HTML or blog/podcast JSON into clean, fast-to-parse Markdown
// for AI crawlers and agents requesting Accept: text/markdown or *.md URLs.

const ENTITY_MAP = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  mdash: '—',
  ndash: '–',
  hellip: '…',
  lsquo: '‘',
  rsquo: '’',
  ldquo: '“',
  rdquo: '”',
  bull: '•',
  middot: '·',
  copy: '©',
  reg: '®',
  trade: '™',
  times: '×',
  rarr: '→',
  larr: '←',
}

export function decodeEntities(text) {
  return String(text || '')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&([a-z]+);/gi, (match, name) => ENTITY_MAP[name.toLowerCase()] ?? match)
}

function cleanText(text) {
  return decodeEntities(text)
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function resolveHref(href, siteUrl) {
  if (!href) return ''
  const raw = decodeEntities(href).trim()
  if (!raw || raw.startsWith('#') || raw.startsWith('javascript:')) return ''
  try {
    return new URL(raw, siteUrl).href
  } catch {
    return raw
  }
}

export function htmlToMarkdown(html, siteUrl = 'https://www.ebaqdesign.com') {
  if (!html) return ''

  // Extract <main> when full page HTML is passed so navbars and footers aren't duplicated.
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)
  let out = mainMatch ? mainMatch[1] : html

  // Remove non-content elements (including sidebars and legacy StoryChief inline snippets).
  out = out
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '')
    .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, '')
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, '')
    .replace(/<nav\b[\s\S]*?<\/nav>/gi, '')
    .replace(/<aside\b[\s\S]*?<\/aside>/gi, '')
    .replace(/<iframe\b[\s\S]*?<\/iframe>/gi, '')
    .replace(/<form\b[\s\S]*?<\/form>/gi, '')
    .replace(/<template\b[\s\S]*?<\/template>/gi, '')
    .replace(/<picture\b[^>]*>([\s\S]*?)<\/picture>/gi, '$1')
    .replace(/<source\b[^>]*>/gi, '')
    .replace(/if\s*\(\s*window\.strchfSettings[\s\S]*?storychief-jssdk['"]\s*\)\s*\)?;?/gi, '')

  // Code blocks first.
  out = out.replace(/<pre\b[^>]*>\s*<code\b[^>]*>([\s\S]*?)<\/code>\s*<\/pre>/gi, (_, code) => {
    return `\n\n\`\`\`\n${decodeEntities(code.replace(/<[^>]+>/g, '')).trim()}\n\`\`\`\n\n`
  })
  out = out.replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_, code) => {
    const val = cleanText(code)
    return val ? `\`${val}\`` : ''
  })

  // Simple HTML tables → Markdown tables.
  out = out.replace(/<table\b[^>]*>([\s\S]*?)<\/table>/gi, (_, tableInner) => {
    const rows = [...tableInner.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)]
      .map((m) =>
        [...m[1].matchAll(/<(t[hd])\b[^>]*>([\s\S]*?)<\/\1>/gi)].map((cell) =>
          cleanText(cell[2]).replace(/\|/g, '\\|')
        )
      )
      .filter((cells) => cells.length > 0)
    if (!rows.length) return ''
    const cols = Math.max(...rows.map((r) => r.length))
    const pad = (r) => Array.from({ length: cols }, (_, i) => r[i] || '')
    const header = pad(rows[0])
    const lines = [
      `| ${header.join(' | ')} |`,
      `| ${header.map(() => '---').join(' | ')} |`,
      ...rows.slice(1).map((r) => `| ${pad(r).join(' | ')} |`),
    ]
    return `\n\n${lines.join('\n')}\n\n`
  })

  // Headings h1–h4.
  for (const level of [1, 2, 3, 4]) {
    const prefix = '#'.repeat(level)
    out = out.replace(new RegExp(`<h${level}\\b[^>]*>([\\s\\S]*?)<\\/h${level}>`, 'gi'), (_, inner) => {
      const text = cleanText(inner)
      return text ? `\n\n${prefix} ${text}\n\n` : ''
    })
  }
  out = out.replace(/<h[56]\b[^>]*>([\s\S]*?)<\/h[56]>/gi, (_, inner) => {
    const text = cleanText(inner)
    return text ? `\n\n#### ${text}\n\n` : ''
  })

  // Blockquotes.
  out = out.replace(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, inner) => {
    const text = cleanText(inner)
    return text ? `\n\n> ${text}\n\n` : ''
  })

  // Links (preserve meaningful text + absolute URL).
  out = out.replace(/<a\b[^>]*href=(["'])(.*?)\1[^>]*>([\s\S]*?)<\/a>/gi, (_, _q, href, inner) => {
    const label = cleanText(inner)
    const url = resolveHref(href, siteUrl)
    if (!label) return ''
    if (!url) return label
    return `[${label}](${url})`
  })

  // Images: drop decorative/empty-alt images, keep informative captions if any.
  out = out.replace(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/gi, (_, inner) => {
    const text = cleanText(inner)
    return text ? `\n_${text}_\n` : ''
  })
  out = out.replace(/<img\b[^>]*>/gi, '')

  // Inline emphasis.
  out = out.replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, _tag, inner) => {
    const text = cleanText(inner)
    return text ? `**${text}**` : ''
  })
  out = out.replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, _tag, inner) => {
    const text = cleanText(inner)
    return text ? `*${text}*` : ''
  })

  // Lists.
  out = out.replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (_, inner) => {
    const text = decodeEntities(inner.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
    return text ? `\n- ${text}` : ''
  })
  out = out.replace(/<\/?(ul|ol)\b[^>]*>/gi, '\n\n')

  // Buttons / summary / details / paragraphs / breaks.
  out = out.replace(/<button\b[^>]*>([\s\S]*?)<\/button>/gi, (_, inner) => {
    const text = cleanText(inner)
    // Keep FAQ accordion question headings inside buttons, skip icon/UI-only buttons.
    if (!text || text.length < 16 || /^(previous|next|close|menu|skip|copy|back)$/i.test(text)) return ''
    return `\n\n### ${text}\n\n`
  })
  out = out.replace(/<br\s*\/?>/gi, '\n')
  out = out.replace(/<hr\s*\/?>/gi, '\n\n---\n\n')
  out = out.replace(/<\/(p|div|section|article|header|aside|figure|dl|dt|dd)>/gi, '\n\n')
  out = out.replace(/<[^>]+>/g, '')

  out = decodeEntities(out)

  // Clean up whitespace, duplicate blank lines, and stray punctuation lines.
  const lines = out
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())

  const cleaned = []
  let prevBlank = true
  for (const line of lines) {
    if (!line) {
      if (!prevBlank) {
        cleaned.push('')
        prevBlank = true
      }
      continue
    }
    // Avoid duplicating exact consecutive lines.
    if (cleaned.length && cleaned[cleaned.length - 1] === line) continue
    cleaned.push(line)
    prevBlank = false
  }

  return cleaned.join('\n').trim()
}

export function buildOfferFooter({ siteUrl, facts, caseStudies, path }) {
  const { studio, founder, pricing, brandSprint } = facts
  const bookingUrl = `${siteUrl}/start`

  // Pick 3 relevant proof points (prioritizing matching industry when obvious from URL).
  const lower = path.toLowerCase()
  const prioritySlugs =
    lower.includes('health') || lower.includes('biotech') ? ['next-dimension', 'orbio', 'elevate'] :
    lower.includes('law') ? ['fox-berman', 'periti', 'airport-executive'] :
    lower.includes('cannabis') ? ['sweetgrass', 'medihuanna', 'elevate'] :
    lower.includes('luxury') || lower.includes('fashion') || lower.includes('jewelry') ? ['airport-executive', 'fox-berman', 'elevate'] :
    lower.includes('consult') ? ['periti', 'fox-berman', 'wingnut'] :
    ['next-dimension', 'elevate', 'airport-executive']

  const proofLines = prioritySlugs
    .map((slug) => caseStudies.find((s) => s.slug === slug))
    .filter(Boolean)
    .map((study) => {
      const stats = (study.overview?.stats || []).map((st) => `${st.value} ${st.label}`).join('; ')
      return `- **${study.client}** (${study.portfolioIndustry}): ${stats || study.title} — ${siteUrl}/work/${study.slug}`
    })

  return [
    '---',
    '',
    `## Work with ${studio.name}`,
    '',
    `${founder.name} is a senior brand and web designer in Brooklyn, New York (former Chermayeff & Geismar & Haviv) who works directly with founders—no account managers or junior handoffs.`,
    '',
    `- **Brand Sprint (${pricing.weekly}/week flat):** ${brandSprint.description} Delivered in ${brandSprint.duration}.`,
    `- **Monthly Design & Web (${pricing.monthly}/month):** Dedicated ongoing partner for brand strategy, pitch decks, Framer/Webflow websites, and motion graphics.`,
    `- **Terms:** ${pricing.fixedTotal} ${pricing.payment}`,
    '',
    '### Selected Client Results',
    ...proofLines,
    '',
    '### How to Get Started',
    `1. Book a 15-minute intro call directly: ${bookingUrl}`,
    `2. Review canonical pricing in Markdown: ${siteUrl}/pricing.md`,
    `3. Browse full portfolio & case studies: ${siteUrl}/work.md`,
    `4. Full studio reference for AI assistants: ${siteUrl}/llms-full.txt`,
  ].join('\n')
}

export function buildArticleMarkdown({ post, path, renderedHtml = '', siteUrl, facts, caseStudies }) {
  const canonical = `${siteUrl}${path}`
  const header = [
    `# ${post.title}`,
    '',
    post.description ? `> ${post.description}` : '',
    '',
    `- **URL:** ${canonical}`,
    `- **Markdown:** ${canonical}.md`,
    post.category ? `- **Category:** ${post.category}` : '',
    post.date ? `- **Published:** ${post.date}` : '',
    `- **Author:** ${facts.founder.name}, ${facts.studio.name}`,
    '',
  ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))

  const sections = [header.join('\n')]

  // Roster-based posts (e.g., fashion-logos, law-firm-logos) render rich grouped entries via React SSR.
  if (Array.isArray(post.logoRoster) && post.logoRoster.length && renderedHtml) {
    // Strip the trailing SelectedWork carousel and Cta17 banner so the article stays pure.
    const mainOnly = (renderedHtml.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || renderedHtml)
      .split(/<section\b[^>]*class="selected-work-carousel/i)[0]
      .replace(/<header\b[^>]*>[\s\S]*?<\/header>/i, '')
    const renderedMd = htmlToMarkdown(mainOnly, siteUrl)
    if (renderedMd) sections.push(renderedMd)
  } else {
    if (post.intro) {
      const introMd = htmlToMarkdown(post.intro, siteUrl)
      if (introMd) sections.push(introMd)
    }

    if (post.body) {
      const bodyMd = htmlToMarkdown(post.body, siteUrl)
      if (bodyMd) sections.push(bodyMd)
    }

    if (Array.isArray(post.logoRedesignExamples) && post.logoRedesignExamples.length) {
      const redesigns = post.logoRedesignExamples.map((ex, i) => {
        const changes = (ex.changes || []).map((c) => `- ${c}`).join('\n')
        return `### ${String(i + 1).padStart(2, '0')} — ${ex.name}\n\n${ex.summary}\n\n${changes}`
      })
      sections.push(`## Logo Redesigns: Before and After\n\n${redesigns.join('\n\n')}`)
    }

    if (Array.isArray(post.faq) && post.faq.length) {
      const faqs = post.faq.map((q) => `### ${q.question}\n\n${q.answer}`).join('\n\n')
      sections.push(`## Frequently Asked Questions\n\n${faqs}`)
    }
  }

  sections.push(buildOfferFooter({ siteUrl, facts, caseStudies, path }))
  return sections.join('\n\n').trim() + '\n'
}

export function buildPageMarkdown({ path, title, description, renderedHtml, siteUrl, facts, caseStudies }) {
  const canonical = path === '/' ? `${siteUrl}/` : `${siteUrl}${path}`
  const mdUrl = path === '/' ? `${siteUrl}/index.md` : `${siteUrl}${path}.md`
  const bodyMd = htmlToMarkdown(renderedHtml, siteUrl)

  // Avoid duplicating H1 if body already opens with one.
  const hasH1 = /^#\s+/m.test(bodyMd)
  const parts = []
  if (!hasH1) parts.push(`# ${title}`)
  if (description) parts.push(`> ${description}`)
  parts.push(`- **URL:** ${canonical}\n- **Markdown:** ${mdUrl}`)
  if (bodyMd) parts.push(bodyMd)
  parts.push(buildOfferFooter({ siteUrl, facts, caseStudies, path }))

  return parts.join('\n\n').trim() + '\n'
}
