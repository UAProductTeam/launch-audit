export async function checkSEO($) {
  const results = []

  const title = $('title').text().trim()
  results.push({
    pass: !!title,
    label: 'Title tag',
    detail: title ? `"${title.slice(0, 60)}${title.length > 60 ? '…' : ''}"` : 'Missing — search engines won\'t know what your page is about',
  })

  const description = $('meta[name="description"]').attr('content')
  results.push({
    pass: !!description,
    label: 'Meta description',
    detail: description
      ? `"${description.slice(0, 80)}${description.length > 80 ? '…' : ''}"`
      : 'Missing — Google will auto-generate one, usually badly',
  })

  const ogTitle = $('meta[property="og:title"]').attr('content')
  results.push({
    pass: !!ogTitle,
    label: 'OG title (social sharing)',
    detail: ogTitle ? 'Found' : 'Missing — your Twitter/LinkedIn link previews will look broken',
  })

  const ogImage = $('meta[property="og:image"]').attr('content')
  results.push({
    pass: !!ogImage,
    label: 'OG image (social sharing)',
    detail: ogImage ? 'Found' : 'Missing — no image when someone shares your link',
  })

  const favicon = $('link[rel="icon"], link[rel="shortcut icon"]').attr('href')
  results.push({
    pass: !!favicon,
    label: 'Favicon',
    detail: favicon ? 'Found' : 'Missing — looks unfinished in browser tabs',
  })

  return { name: 'SEO', results }
}
