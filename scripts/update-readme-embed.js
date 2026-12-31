#!/usr/bin/env node
/*
 * Keeps the copy-paste snippet in the README's "Embed" section in sync with
 * attribution.min.js.
 *
 *   node scripts/update-readme-embed.js          rewrite the snippet
 *   node scripts/update-readme-embed.js --check  exit 1 if the snippet is stale
 */
const fs = require('fs')
const path = require('path')

const root = path.resolve(__dirname, '..')
const readmePath = path.join(root, 'README.md')
const bundlePath = path.join(root, 'attribution.min.js')

const HEADING = /^## Embed[ \t]*$/m
const FENCE_OPEN = '```javascript\n'
const FENCE_CLOSE = '\n```'
const TRAILER = 'attribution.save();'

const fail = (message) => {
  console.error(`[update-readme-embed] ${message}`)
  process.exit(1)
}

const readme = fs.readFileSync(readmePath, 'utf8')
const bundle = fs.readFileSync(bundlePath, 'utf8').trim()

if (bundle.includes('```')) {
  fail('attribution.min.js contains a code fence and cannot be embedded in markdown.')
}

const heading = HEADING.exec(readme)
if (!heading) {
  fail('No "## Embed" heading found in README.md.')
}

const open = readme.indexOf(FENCE_OPEN, heading.index)
const start = open + FENCE_OPEN.length
const end = open < 0 ? -1 : readme.indexOf(FENCE_CLOSE, start)

// Refuse to overwrite a block that isn't the embed snippet.
if (end < 0 || !readme.slice(start, end).trimEnd().endsWith(`\n${TRAILER}`)) {
  fail(`The first javascript block under "## Embed" must end with "${TRAILER}".`)
}

// Spliced rather than String.replace()d: "$&" and friends in the bundle would
// be treated as replacement patterns.
const updated = `${readme.slice(0, start)}${bundle}\n\n${TRAILER}${readme.slice(end)}`

if (updated === readme) {
  console.log('[update-readme-embed] README.md is up to date.')
} else if (process.argv.includes('--check')) {
  fail('The README.md embed is stale. Run `yarn build` and commit the result.')
} else {
  fs.writeFileSync(readmePath, updated)
  console.log('[update-readme-embed] README.md updated.')
}
