#!/usr/bin/env node
import { createWriteStream } from 'node:fs'
// Downloads the pinned Blockception schema snapshot into vendor/blockception-schemas/
import { mkdir, readFile, rm } from 'node:fs/promises'
import path from 'node:path'
import { pipeline } from 'node:stream/promises'
import { fileURLToPath } from 'node:url'
import { createGunzip } from 'node:zlib'
import tar from 'tar-stream'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const source = JSON.parse(await readFile(path.join(root, 'scripts/schema-source.json'), 'utf8'))
const vendorDir = path.join(root, 'vendor', 'blockception-schemas')

const INCLUDE = ['behavior', 'resource', 'general']

console.log(`Fetching ${source.repo}@${source.ref.slice(0, 7)}...`)

const url = `https://github.com/${source.repo}/archive/${source.ref}.tar.gz`
const res = await fetch(url)
if (!res.ok) throw new Error(`Download failed: ${res.status} ${res.statusText}`)

await rm(vendorDir, { recursive: true, force: true })
await mkdir(vendorDir, { recursive: true })

const prefix = `${source.repo.split('/')[1]}-${source.ref}`
const extract = tar.extract()
const files = []

extract.on('entry', (header, stream, next) => {
	const rel = header.name.slice(prefix.length + 1)
	const topDir = rel.split('/')[0]
	if (INCLUDE.includes(topDir) && header.type === 'file') {
		files.push(rel)
		const out = path.join(vendorDir, rel)
		mkdir(path.dirname(out), { recursive: true }).then(() => {
			const ws = createWriteStream(out)
			stream.pipe(ws)
			stream.on('end', next)
			ws.on('error', next)
		})
	} else {
		stream.resume()
		next()
	}
})

await pipeline(res.body, createGunzip(), extract)
console.log(`Extracted ${files.length} schema files to ${path.relative(root, vendorDir)}`)
