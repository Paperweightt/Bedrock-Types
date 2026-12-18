// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior/worldgen/processors/processor_list.json
/**
 * Rules used by Jigsaw Structures to determine which blocks to modify or replace when placing a Structure Template in the world.
 * Title: Processor List
 */
export interface BehaviorWorldgenProcessorsProcessorListDocument {
	format_version: FormatVersion
	'minecraft:processor_list': ProcessorList
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * Title: Processor List
 */
export interface ProcessorList {
	/**
	 * The description of this jigsaw.
	 */
	description: {
		/**
		 * Identifier of the Processor List. This is referenced by Template Pools when pairing processors with Structure Templates.
		 * Title: Identifier
		 */
		identifier?: string
	}
	/**
	 * A list of processors.
	 */
	processors: readonly Processors[]
}

/**
 * Title: Processors
 */
export interface Processors {
	processor_type?:
		| 'minecraft:rule'
		| 'minecraft:capped'
		| 'minecraft:block_ignore'
		| 'minecraft:protected_blocks'
}
