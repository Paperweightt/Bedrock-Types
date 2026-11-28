// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior\worldgen\structure_sets\structure_set.json
/**
 * A Jigsaw Structure Set is a collection of Jigsaw Structures that are placed according to a set of rules.
 * Title: Structure Set
 */
export interface BehaviorWorldgenStructureSetsStructureSetDocument {
	format_version: FormatVersion
	'minecraft:structure_set': StructureSet
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * Title: Structure Set
 */
export interface StructureSet {
	/**
	 * The description of this structure set.
	 */
	description: {
		/**
		 * The name of this structure set.
		 * Title: Identifier
		 */
		identifier: string
	}
	/**
	 * Describes where structures in the set spawn relative to one another. Currently, the only placement type supported is random_spread, which scatters structures randomly with a given separation and spacing.
	 */
	placement: {
		/**
		 * Seed used for the random generator to provide a unique scatter pattern. This is used to prevent overlap in the case where multiple structure sets use the same placement values.
		 * Title: Salt
		 */
		salt: number
		/**
		 * Padding (in chunks) within each grid cell. Structures will not generate within the padded area.
		 * Title: Separation
		 */
		separation: number
		/**
		 * Grid cell size (in chunks) to use when generating the structure. Structures will attempt to generate at a random position within each cell.
		 * Title: Spacing
		 */
		spacing: number
		/**
		 * Randomness algorithm used when placing structures.
		 * Title: Spread Type
		 */
		spread_type?: 'linear' | 'triangular'
		/**
		 * Title: Type
		 */
		type: 'minecraft:random_spread'
	}
	/**
	 * A weighted list of Jigsaw Structure identifiers. Structures will be randomly chosen from this set during world generation.
	 */
	structures: readonly {
		/**
		 * Identifier of the Jigsaw Structure.
		 * Title: Structure
		 */
		structure: string
		/**
		 * Weight of the Jigsaw Structure in the set. Higher weights are more likely to be selected.
		 * Title: Weight
		 */
		weight: number
	}[]
}
