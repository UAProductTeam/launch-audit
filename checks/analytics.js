const ANALYTICS_SIGNATURES = [
  { name: 'Google Analytics', pattern: /googletagmanager\.com|google-analytics\.com|gtag\(/ },
  { name: 'Plausible',        pattern: /plausible\.io/ },
  { name: 'PostHog',          pattern: /posthog\.com|posthog\.init/ },
  { name: 'Mixpanel',         pattern: /mixpanel\.com|mixpanel\.init/ },
  { name: 'Amplitude',        pattern: /amplitude\.com|amplitude\.init/ },
  { name: 'Fathom',           pattern: /usefathom\.com/ },
  { name: 'Umami',            pattern: /umami\.is/ },
]

const HEATMAP_SIGNATURES = [
  { name: 'Hotjar',            pattern: /hotjar\.com/ },
  { name: 'Microsoft Clarity', pattern: /clarity\.ms/ },
  { name: 'FullStory',         pattern: /fullstory\.com/ },
]

export async function checkAnalytics(html) {
  const results = []

  const detectedAnalytics = ANALYTICS_SIGNATURES.filter(({ pattern }) => pattern.test(html))
  results.push({
    pass: detectedAnalytics.length > 0,
    label: 'Analytics tool',
    detail: detectedAnalytics.length > 0
      ? `Detected: ${detectedAnalytics.map(a => a.name).join(', ')}`
      : 'None detected — you won\'t know where your traffic comes from',
  })

  const detectedHeatmaps = HEATMAP_SIGNATURES.filter(({ pattern }) => pattern.test(html))
  results.push({
    pass: detectedHeatmaps.length > 0,
    label: 'Heatmap / session recording',
    detail: detectedHeatmaps.length > 0
      ? `Detected: ${detectedHeatmaps.map(a => a.name).join(', ')}`
      : 'None detected — consider Hotjar or Microsoft Clarity (free) to see where users drop off',
    severity: 'warning',
  })

  return { name: 'Analytics', results }
}
