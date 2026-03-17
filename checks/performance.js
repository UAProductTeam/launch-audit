import fetch from 'node-fetch'

export async function checkPerformance(url) {
  const results = []

  // Response time
  const start = Date.now()
  const res = await fetch(url)
  const responseTime = Date.now() - start

  results.push({
    pass: responseTime < 1000,
    label: 'Response time',
    detail: `${responseTime}ms${responseTime >= 1000 ? ' — slow initial load hurts conversion and SEO' : ''}`,
    severity: responseTime > 2000 ? 'critical' : responseTime > 1000 ? 'warning' : 'pass',
  })

  // Caching headers
  const cacheControl = res.headers.get('cache-control')
  results.push({
    pass: !!cacheControl,
    label: 'Cache headers',
    detail: cacheControl ? `cache-control: ${cacheControl}` : 'No cache-control header — static assets will re-download on every visit',
    severity: 'warning',
  })

  // HTTPS
  results.push({
    pass: url.startsWith('https://'),
    label: 'HTTPS',
    detail: url.startsWith('https://') ? 'Secure' : 'Not using HTTPS — browsers will warn users and Google penalises ranking',
  })

  // Compression
  const contentEncoding = res.headers.get('content-encoding')
  results.push({
    pass: !!contentEncoding,
    label: 'Compression (gzip/brotli)',
    detail: contentEncoding ? `Encoding: ${contentEncoding}` : 'No compression detected — page will load larger than necessary',
    severity: 'warning',
  })

  return { name: 'Performance', results }
}
