#!/usr/bin/env node
// Compares the pinned schema ref against the upstream default branch.
// Prints the latest upstream commit SHA; exits 1 if the pin is already current.
import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const sourcePath = path.join(root, 'scripts/schema-source.json')
const source = JSON.parse(readFileSync(sourcePath, 'utf8'))

const res = await fetch(
	`https://api.github.com/repos/${source.repo}/commits/${process.env.UPSTREAM_BRANCH ?? 'main'}`,
)
if (!res.ok) throw new Error(`GitHub API failed: ${res.status} ${res.statusText}`)
const head = await res.json()
const latest = head.sha
const pinned = source.ref

console.log(`pinned:  ${pinned}`)
console.log(`upstream: ${latest}`)

if (pinned === latest) {
	console.log('UP_TO_DATE')
	process.exit(1)
}

if (process.env.UPDATE_PIN === 'true') {
	source.ref = latest
	writeFileSync(sourcePath, `${JSON.stringify(source, null, '\t')}\n`)
	console.log('PIN_UPDATED')
} else {
	console.log('OUTDATED')
}
