import chalk from 'chalk'

export function report(sections) {
  let total = 0
  let passed = 0
  let critical = []

  console.log('')

  for (const section of sections) {
    console.log(chalk.bold.white(`  ${section.name}`))

    for (const item of section.results) {
      total++
      if (item.pass) {
        passed++
        console.log(`  ${chalk.green('✅')}  ${chalk.white(item.label)}`)
        if (item.detail) console.log(`      ${chalk.gray(item.detail)}`)
      } else if (item.severity === 'warning') {
        console.log(`  ${chalk.yellow('⚠️ ')}  ${chalk.white(item.label)}`)
        if (item.detail) console.log(`      ${chalk.gray(item.detail)}`)
      } else {
        console.log(`  ${chalk.red('❌')}  ${chalk.white(item.label)}`)
        if (item.detail) console.log(`      ${chalk.gray(item.detail)}`)
        critical.push(item.label)
      }
    }

    console.log('')
  }

  // Score
  const score = Math.round((passed / total) * 100)
  const scoreColor = score >= 80 ? chalk.green : score >= 50 ? chalk.yellow : chalk.red

  console.log(chalk.bold(`  Score: ${scoreColor(`${passed} / ${total}`)}  (${scoreColor(score + '%')})`))

  if (critical.length > 0) {
    console.log('')
    console.log(chalk.red.bold(`  ${critical.length} critical issue${critical.length > 1 ? 's' : ''} to fix before launch:`))
    critical.forEach(c => console.log(chalk.red(`    • ${c}`)))
  } else {
    console.log('')
    console.log(chalk.green('  You\'re good to launch. Go ship it.'))
  }

  console.log('')
}
