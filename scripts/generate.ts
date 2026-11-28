// Generates TypeScript document types from the Blockception JSON schemas (vendored in vendor/blockception-schemas).
//
// Usage:
//   tsx scripts/generate.ts              # generate all schemas (one module per schema file) + a barrel
//   tsx scripts/generate.ts --entry behavior/entities/entities.json [--out src/generated/x.ts] [--name X]
//
// The generator intentionally fixes the failure modes found in Mojang's auto-generated types:
// - oneOf/anyOf stay unions (Mojang's generator collapsed them to a single branch)
// - minItems === maxItems arrays become tuples (Mojang emitted number[])
// - additionalProperties schemas become index signatures
// - namespaced keys stay as quoted properties (no "minecraft:client_entityattachable" mangling)
import {
	existsSync,
	mkdirSync,
	readdirSync,
	readFileSync,
	statSync,
	unlinkSync,
	writeFileSync,
} from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const vendorRoot = path.join(root, 'vendor', 'blockception-schemas')
const schemaSource: { repo: string; ref: string } = JSON.parse(
	readFileSync(path.join(root, 'scripts/schema-source.json'), 'utf8'),
)

function arg(name: string, fallback: string): string {
	const i = process.argv.indexOf(`--${name}`)
	return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback
}

const entry = arg('entry', '')

// biome-ignore lint/suspicious/noExplicitAny: JSON schema nodes are dynamic by nature
type Schema = Record<string, any>

const fileCache = new Map<string, Schema>()
const loadFile = (relPath: string): Schema => {
	const norm = path.normalize(relPath)
	const cached = fileCache.get(norm)
	if (cached) return cached
	const loaded = JSON.parse(readFileSync(path.join(vendorRoot, norm), 'utf8'))
	fileCache.set(norm, loaded)
	return loaded
}

// ---------------------------------------------------------------------------
// Naming
// ---------------------------------------------------------------------------
let usedNames = new Set<string>()
const defNames = new Map<string, string>() // def key -> exported name (per file)
const externalRootNames = new Map<string, string>() // file path -> exported name

const pascal = (s: string) => {
	const result = s
		.replace(/[^a-zA-Z0-9]+/g, ' ')
		.split(' ')
		.filter(Boolean)
		.map((w) => w[0].toUpperCase() + w.slice(1))
		.join('')
	// identifiers cannot start with a digit (e.g. "9Slice Texture File")
	return /^[0-9]/.test(result) ? `_${result}` : result
}

const uniqueName = (base: string): string => {
	let name = base
	let i = 2
	while (usedNames.has(name)) name = `${base}${i++}`
	usedNames.add(name)
	return name
}

/** Assign the exported type name for a definition (prefers its human `title`). */
const defName = (file: string, key: string, def: Schema): string => {
	const cacheKey = `${file}#${key}`
	const cached = defNames.get(cacheKey)
	if (cached) return cached
	const base = pascal(def.title ?? '') || key
	const name = uniqueName(base)
	defNames.set(cacheKey, name)
	return name
}

/** Assign an exported name for the root schema of a referenced file. */
const externalRootName = (file: string): string => {
	const cached = externalRootNames.get(file)
	if (cached) return cached
	const base = pascal(path.basename(file, '.json'))
	const name = uniqueName(base)
	externalRootNames.set(file, name)
	return name
}

// ---------------------------------------------------------------------------
// Emission
// ---------------------------------------------------------------------------
const out: string[] = []
const pending: (() => void)[] = []
const emittedDefs = new Set<string>()
const emittedExternal = new Set<string>()

const isIdentifier = (s: string) => /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(s)
const quoteKey = (k: string) => (isIdentifier(k) ? k : JSON.stringify(k))

const jsdoc = (lines: (string | undefined)[], indent: string): string => {
	const content = lines.filter((l): l is string => !!l)
	if (content.length === 0) return ''
	return `${indent}/**\n${content.map((l) => `${indent} * ${l.replaceAll('\n', ' ')}`).join('\n')}\n${indent} */\n`
}

interface Ctx {
	file: string
	indent: string
}

/** Resolve a $ref to { file, schema, typeName? } — typeName set when it should be emitted as a named type. */
function resolveRef(ctx: Ctx, node: Schema): { file: string; schema: Schema; typeName?: string } {
	const ref: string = node.$ref
	if (ref.startsWith('#/definitions/')) {
		const key = ref.slice('#/definitions/'.length)
		const defs = ctx.file ? loadFile(ctx.file).definitions : {}
		const target = defs?.[key]
		if (target === undefined) throw new Error(`Unknown local $ref ${ref} in ${ctx.file}`)
		return { file: ctx.file, schema: target, typeName: defName(ctx.file, key, target) }
	}
	// relative file reference
	const target = path.normalize(path.join(path.dirname(ctx.file), ref))
	const schema = loadFile(target)
	return { file: target, schema, typeName: externalRootName(target) }
}

/** Emit a named type for `schema` (if not already emitted) and return its name. */
function emitNamed(file: string, name: string, schema: Schema): string {
	const defKey = `${file}#${name}`
	if (emittedDefs.has(defKey)) return name
	emittedDefs.add(defKey)

	const ctx: Ctx = { file, indent: '' }
	if (schema.type === 'object' && schema.properties) {
		pending.push(() => {
			out.push(emitInterface(name, schema, { file, indent: '' }))
		})
	} else {
		pending.push(() => {
			const expr = typeExpr(schema, ctx)
			out.push(`${jsdoc([schema.description], '')}export type ${name} = ${expr}\n`)
		})
	}
	return name
}

/** Emit an inline (anonymous) type expression for a schema node. */
function typeExpr(node: Schema, ctx: Ctx): string {
	if (!node || typeof node !== 'object' || Object.keys(node).length === 0) return 'unknown'

	// $ref
	if (node.$ref) {
		const resolved = resolveRef(ctx, node)
		const typeName = resolved.typeName ?? 'unknown'
		emitNamed(resolved.file, typeName, resolved.schema)
		if (resolved.file !== ctx.file && !emittedExternal.has(resolved.file)) {
			emittedExternal.add(resolved.file)
		}
		return typeName
	}

	// union / intersection — when the schema also declares `type`, the oneOf/anyOf is a
	// refinement (pattern/const branches of the same primitive); the primitive is the
	// sound, non-lossy emit (TS cannot express pattern refinements).
	if (node.oneOf || node.anyOf) {
		const branches = [...new Set((node.oneOf ?? node.anyOf).map((b: Schema) => typeExpr(b, ctx)))]
		if (node.type === 'string') {
			// an unrepresentable branch (pattern-only) or a plain-string branch widens to `string`
			if (branches.includes('unknown') || branches.includes('string')) return 'string'
			return branches.join(' | ') || 'string'
		}
		if (node.type === 'number' || node.type === 'integer') return 'number'
		if (node.type === 'boolean') return 'boolean'
		return branches.filter((b) => b !== 'unknown').join(' | ') || 'unknown'
	}
	if (node.allOf) return node.allOf.map((b: Schema) => `(${typeExpr(b, ctx)})`).join(' & ')

	// if/then/else version dispatchers (e.g. client entity 1.8.0 vs 1.10.0) — emit as a union
	if (node.if) {
		const then = node.then ? typeExpr(node.then, ctx) : 'unknown'
		const otherwise = node.else ? typeExpr(node.else, ctx) : 'unknown'
		return [then, otherwise].filter((b) => b !== 'unknown').join(' | ') || 'unknown'
	}

	// enum / const
	if (node.const !== undefined) return JSON.stringify(node.const)

	// object by shape (some schemas omit "type": "object" but have "properties")
	if (node.properties) return emitInlineObject(node, ctx)

	// enum (string-only enums become literal unions; anything else falls through to the type keyword)
	if (Array.isArray(node.enum) && node.enum.every((v: unknown) => typeof v === 'string')) {
		return [...new Set(node.enum.map((v: string) => JSON.stringify(v)))].join(' | ')
	}

	switch (node.type) {
		case 'string':
			return 'string'
		case 'number':
		case 'integer':
			return 'number'
		case 'boolean':
			return 'boolean'
		case 'null':
			return 'null'
		case 'array': {
			const item = node.items ? typeExpr(node.items, ctx) : 'unknown'
			if (node.minItems !== undefined && node.minItems === node.maxItems && node.minItems <= 4) {
				return `[${Array(node.minItems).fill(item).join(', ')}]`
			}
			// parenthesize union/object items so `readonly` binds to the array, not the union members
			const needsParens = /[|\s]/.test(item)
			return `readonly ${needsParens ? `(${item})` : item}[]`
		}
		case 'object': {
			if (node.properties) return emitInlineObject(node, ctx)
			if (node.additionalProperties && typeof node.additionalProperties === 'object') {
				return `{ readonly [key: string]: ${typeExpr(node.additionalProperties, ctx)} }`
			}
			return 'Record<string, unknown>'
		}
		default:
			return 'unknown'
	}
}

/** Inline object literal type with fields. */
function emitInlineObject(node: Schema, ctx: Ctx): string {
	const props = Object.entries(node.properties as Record<string, Schema>)
	if (props.length === 0) return 'Record<string, never>'
	const inner = ctx.indent + '\t'
	const required: string[] = node.required ?? []
	const lines = props.map(([key, prop]) => {
		const opt = required.includes(key) ? '' : '?'
		const doc = jsdoc([prop?.description, prop?.title && `Title: ${prop.title}`], inner)
		return `${doc}${inner}${quoteKey(key)}${opt}: ${typeExpr(prop, { ...ctx, indent: inner })}`
	})
	return `{\n${lines.join('\n')}\n${ctx.indent}}`
}

/** Top-level interface emission with index-signature support. */
function emitInterface(name: string, node: Schema, ctx: Ctx): string {
	if (!node.properties) {
		// non-object root (union of shapes, primitives, ...)
		return `${jsdoc([node.description], '')}export type ${name} = ${typeExpr(node, ctx)}\n`
	}
	const props = Object.entries(node.properties as Record<string, Schema>)
	if (props.length === 0) {
		return `${jsdoc([node.description], '')}export type ${name} = Record<string, never>\n`
	}
	const inner = ctx.indent + '\t'
	const required: string[] = node.required ?? []
	const lines = props.map(([key, prop]) => {
		const opt = required.includes(key) ? '' : '?'
		const doc = jsdoc([prop?.description], inner)
		return `${doc}${inner}${quoteKey(key)}${opt}: ${typeExpr(prop, { ...ctx, indent: inner })}`
	})
	// additionalProperties: an index signature is only safe alongside concrete properties
	// when their types are compatible; emit it for fully open objects, note the rest.
	if (node.additionalProperties === true) {
		lines.push(`${inner}[key: string]: unknown`)
	} else if (node.additionalProperties && typeof node.additionalProperties === 'object') {
		lines.push(
			`${inner}// additionalProperties: ${JSON.stringify(node.additionalProperties).slice(0, 120)}`,
		)
	}
	return `${jsdoc([node.description, node.title && `Title: ${node.title}`], '')}export interface ${name} {\n${lines.join('\n')}\n}\n`
}

// ---------------------------------------------------------------------------
// Module generation
// ---------------------------------------------------------------------------

/** Generate one self-contained output module for a schema file. */
function generateModule(entryRel: string, rootName: string): string {
	out.length = 0
	pending.length = 0
	emittedDefs.clear()
	usedNames = new Set([rootName])

	const schema = loadFile(entryRel)

	// assign names for all definitions up-front so forward/self references resolve
	const defs: Record<string, Schema> = schema.definitions ?? {}
	for (const [key, def] of Object.entries(defs)) defName(entryRel, key, def)
	// keep names for this file's already-assigned defs unique within the module
	for (const [cacheKey, name] of defNames)
		if (cacheKey.startsWith(`${entryRel}#`)) usedNames.add(name)

	// root document
	out.push(emitInterface(rootName, schema, { file: entryRel, indent: '' }))

	// emit referenced definitions (order-independent: pending callbacks run until fixpoint)
	let pass = 0
	while (pending.length > 0 && pass < 20) {
		const batch = pending.splice(0)
		for (const emit of batch) emit()
		pass++
	}
	if (pending.length > 0)
		throw new Error(`Reference fixpoint not reached for ${entryRel} after 20 passes`)

	return `// AUTO-GENERATED from ${schemaSource.repo} — do not edit by hand.
// Source entry: ${entryRel}
${out.join('\n')}`
}

if (!existsSync(vendorRoot)) {
	console.error('Schemas not fetched yet. Run: pnpm fetch:schemas')
	process.exit(1)
}

const modules: { entry: string; outFile: string; namespace: string }[] = []

if (entry) {
	// single-file mode (debugging)
	const outFile = arg(
		'out',
		`src/generated/${entry.replaceAll('\\', '/').replaceAll('.json', '.ts')}`,
	)
	const rootName = arg('name', `${pascal(entry.replace(/\.json$/, ''))}Document`)
	writeFileSync(path.join(root, outFile), generateModule(entry, rootName))
	console.log(`Generated ${outFile}`)
} else {
	// all mode: one module per schema file, mirroring the vendor tree
	const files: string[] = []
	;(function walk(dir: string) {
		for (const e of readdirSync(dir)) {
			const p = path.join(dir, e)
			if (statSync(p).isDirectory()) walk(p)
			else if (e.endsWith('.json')) files.push(path.relative(vendorRoot, p))
		}
	})(vendorRoot)

	const seenNamespaces = new Set<string>()
	for (const rel of files.sort()) {
		const segs = rel
			.replaceAll('\\', '/')
			.replace(/\.json$/, '')
			.split('/')
		// drop redundant repetition (entities/entities -> entities)
		while (segs.length > 1 && segs.at(-1) === segs.at(-2)) segs.pop()
		const namespace = uniqueName(segs.map((s) => pascal(s)).join(''))
		seenNamespaces.add(namespace)
		modules.push({
			entry: rel,
			outFile: `src/generated/${segs.join('/')}.ts`,
			namespace,
		})
	}

	const generatedRoot = path.join(root, 'src/generated')
	for (const m of modules) {
		const absOut = path.join(root, m.outFile)
		mkdirSync(path.dirname(absOut), { recursive: true })
		writeFileSync(absOut, generateModule(m.entry, `${m.namespace}Document`))
	}

	// stale-file cleanup: remove generated modules whose schema no longer exists
	const known = new Set(modules.map((m) => path.join(root, m.outFile)))
	for (const stale of readdirSync(generatedRoot, { recursive: true, encoding: 'utf8' })) {
		const abs = path.join(generatedRoot, stale)
		if (!stale.endsWith('.ts') || abs === path.join(generatedRoot, 'index.ts')) continue
		if (!known.has(abs)) {
			unlinkSync(abs)
			console.log(`Removed stale module ${stale}`)
		}
	}

	// barrel: namespaces keep same-named types across domains collision-free
	const barrel = `// AUTO-GENERATED from ${schemaSource.repo} — do not edit by hand.
${modules
	.map(
		(m) =>
			`export * as ${m.namespace} from './${m.outFile.replace('src/generated/', '').replace(/\.ts$/, '')}'`,
	)
	.join('\n')}
`
	writeFileSync(path.join(generatedRoot, 'index.ts'), barrel)

	console.log(`Generated ${modules.length} modules + barrel`)
}
