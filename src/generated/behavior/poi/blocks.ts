// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior/poi/blocks.json
/**
 * Defines which blocks Minecraft treats as a point of interest and how entities can use them.
 * Title: Point Of Interest Block
 */
export interface BehaviorPoiBlocksDocument {
	format_version: FormatVersion
	'minecraft:poi_block': {
		/**
		 * Title: Description
		 */
		description: {
			identifier: Identifier
		}
		/**
		 * List of blocks that represent this point of interest in a world.
		 * Title: Blocks
		 */
		blocks: readonly Identifier[]
		/**
		 * Tags that classify this point of interest.
		 * Title: Tags
		 */
		tags?: readonly Identifier[]
		/**
		 * The number of entities that can reserve a POI of this type.
		 * Title: Tickets
		 */
		tickets?: number
		/**
		 * The distance in blocks at which an entity can use this point of interest.
		 * Title: Usable Distance
		 */
		usable_distance?: number
	}
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * A namespaced identifier for a point of interest, tag or block.
 */
export type Identifier = string
