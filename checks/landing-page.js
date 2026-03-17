const EMAIL_PATTERNS = [
  /input[^>]+type=["']email["']/i,
  /subscribe/i,
  /waitlist/i,
  /notify me/i,
  /get early access/i,
  /join the list/i,
]

const PRICING_PATTERNS = [
  /href=["'][^"']*pricing[^"']*["']/i,
  /\$\d+/,
  /per month/i,
  /\/mo/i,
  /free plan/i,
  /free tier/i,
  /pricing/i,
]

const CTA_PATTERNS = [
  /get started/i,
  /sign up/i,
  /try for free/i,
  /start free/i,
  /get access/i,
  /request access/i,
  /book a demo/i,
  /get a demo/i,
]

const SOCIAL_PROOF_PATTERNS = [
  /testimonial/i,
  /review/i,
  /customers/i,
  /users trust/i,
  /\d+\s*(users|customers|teams|companies|startups)/i,
  /as seen in/i,
  /featured in/i,
]

export async function checkLandingPage($, html) {
  const results = []

  const h1 = $('h1').first().text().trim()
  results.push({
    pass: h1.length > 10,
    label: 'Clear headline (H1)',
    detail: h1.length > 10
      ? `"${h1.slice(0, 80)}${h1.length > 80 ? '…' : ''}"`
      : 'No meaningful H1 found — visitors won\'t know what you do in 3 seconds',
  })

  const hasCTA = CTA_PATTERNS.some(p => p.test(html))
  results.push({
    pass: hasCTA,
    label: 'Call to action',
    detail: hasCTA ? 'Found' : 'No clear CTA detected — what should visitors do?',
  })

  const hasEmailCapture = EMAIL_PATTERNS.some(p => p.test(html))
  results.push({
    pass: hasEmailCapture,
    label: 'Email capture / waitlist',
    detail: hasEmailCapture ? 'Found' : 'No email capture — you\'re losing every visitor who isn\'t ready to buy today',
  })

  const hasPricing = PRICING_PATTERNS.some(p => p.test(html))
  results.push({
    pass: hasPricing,
    label: 'Pricing information',
    detail: hasPricing ? 'Found' : 'No pricing detected — consider at least a pricing page link',
    severity: 'warning',
  })

  const hasSocialProof = SOCIAL_PROOF_PATTERNS.some(p => p.test(html))
  results.push({
    pass: hasSocialProof,
    label: 'Social proof',
    detail: hasSocialProof ? 'Found' : 'No testimonials or user counts — even one quote helps conversion',
    severity: 'warning',
  })

  return { name: 'Landing Page', results }
}
