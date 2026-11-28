// Primitives (filters, format versions, coordinates, selectors) — sourced from
// Blockception's maintained library instead of reimplementing them here.
export * from 'bc-minecraft-bedrock-types'

// Document types generated from the Blockception JSON schemas, grouped by domain
// to keep same-named types (FormatVersion, Identifier, ...) collision-free.
export * from './generated/index'
