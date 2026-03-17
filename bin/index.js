#!/usr/bin/env node

import { Command } from 'commander'
import fetch from 'node-fetch'
import * as cheerio from 'cheerio'
import ora from 'ora'
import chalk from 'chalk'

import { checkSEO } from '../checks/seo.js'
import { checkAnalytics } from '../checks/analytics.js'
import { checkLandingPage } from '../checks/landing-page.js'
import { checkPerformance } from '../checks/performance.js'
import { report } from '../reporter.js'

const program = new Command()

program
  .name('launch-audit')
  .description('Audit your product before launch — for engineers who build but don\'t market')
  .version('0.1.0')
  .argument('<url>', 'URL to audit (e.g. https://yourproduct.com)')
  .action(async (url) => {
    // Normalize URL
    if (!url.startsWith('http')) url = 'https://' + url

    console.log('')
    console.log(chalk.bold(`  launch-audit`) + chalk.gray(` v0.1.0`))
    console.log(chalk.gray(`  Auditing ${url}...`))
    console.log('')

    const spinner = ora({ text: 'Fetching page...', indent: 2 }).start()

    let html, $

    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'launch-audit/0.1.0 (https://github.com/ua-product-team/launch-audit)' },
        timeout: 10000,
      })
      html = await res.text()
      $ = cheerio.load(html)
      spinner.succeed('Page fetched')
    } catch (err) {
      spinner.fail(`Could not fetch ${url}`)
      console.error(chalk.red(`\n  ${err.message}`))
      process.exit(1)
    }

    console.log('')

    const sections = await Promise.all([
      checkSEO($),
      checkAnalytics(html),
      checkLandingPage($, html),
      checkPerformance(url),
    ])

    report(sections)
  })

program.parse()
