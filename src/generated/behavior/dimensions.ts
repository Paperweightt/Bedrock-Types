// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior\dimensions\dimensions.json
/**
 * The minecraft dimension behavior specification.
 * Title: Dimension Behavior
 */
export interface BehaviorDimensionsDocument {
	format_version: FormatVersion
	'minecraft:dimension': DimensionDefinitions
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * A custom dimension definition.
 * Title: Dimension Definitions
 */
export interface DimensionDefinitions {
	/**
	 * The description for this dimension.
	 */
	description: {
		/**
		 * The identifier for this dimension. The name must include a namespace and must not use the Minecraft namespace unless overriding a Vanilla dimension.
		 * Title: Identifier
		 */
		identifier: string
	}
	components: Component
}

/**
 * The components of this dimension.
 * Title: Component
 */
export interface Component {
	'minecraft:clouds'?: Clouds
	'minecraft:default_biome'?: DefaultBiome
	'minecraft:dimension_height'?: DimensionHeight
	'minecraft:generation'?: Generation
	[key: string]: unknown
}

/**
 * Defines the cloud height in the custom dimension.
 * Title: Clouds
 */
export interface Clouds {
	/**
	 * The Y coordinate at which clouds are rendered in the custom dimension. Defaults to 128 if this component is omitted.
	 */
	height: number
}

/**
 * The biome that fills the dimension.
 * Title: Default Biome
 */
export interface DefaultBiome {
	/**
	 * The biome Identifier
	 */
	biome: string
}

/**
 * Sets the vertical bounds of the dimension.
 * Title: Dimension Height
 */
export interface DimensionHeight {
	/**
	 * The number of blocks between the bottom and the top of the dimension.
	 */
	height_range: number
	/**
	 * The lowest Y level of the dimension.
	 */
	min_y: number
}

/**
 * Specifies the generator type used for world generation in the dimension.
 * Title: Generation
 */
export interface Generation {
	/**
	 * The generator to use.
	 */
	generator_type: 'void'
}
