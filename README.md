# launch-audit

A CLI tool that audits your product before launch — so you don't ship blind.

```
$ npx launch-audit https://yourproduct.com

  SEO
  ✅  Title tag
  ✅  Meta description
  ❌  No OG image — social shares will look broken

  Analytics
  ✅  PostHog detected
  ⚠️   No heatmap tool detected

  Landing Page
  ✅  Clear headline found
  ❌  No email capture — you're losing every visitor who isn't ready to buy today
  ⚠️   No pricing information detected

  Performance
  ✅  Response time: 340ms
  ✅  HTTPS
  ⚠️   No cache headers

  Score: 8 / 12

  2 critical issues to fix before launch
```

---

## Who this is for

You spent a week building something. It works. You're ready to ship.

But you've never launched a product before, and you're not sure if your landing page is actually ready — or if you're missing something obvious that will tank your conversion.

This tool is for **engineers who can build but are new to marketing**. It won't make you a marketer. It will tell you the basic things that need to be in place before you hit publish.

---

## What it checks

| Category | Checks |
|---|---|
| **SEO** | Title tag, meta description, OG title, OG image, favicon |
| **Analytics** | GA, PostHog, Plausible, Mixpanel, Amplitude, Fathom, Umami |
| **Landing Page** | Headline, call to action, email capture, pricing, social proof |
| **Performance** | Response time, HTTPS, compression, cache headers |

---

## Installation

No install needed — just run:

```bash
npx launch-audit https://yourproduct.com
```

Or install globally:

```bash
npm install -g launch-audit
launch-audit https://yourproduct.com
```

---

## Contributing

PRs welcome. If you've launched products and know what engineers miss most — open an issue or submit a check.

---

## Built by

[UA Product Team](https://uaproduct.team) — we help engineers turn working products into ones people actually find and use.
