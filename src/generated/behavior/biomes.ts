// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior/biomes/biomes.json
/**
 * The minecraft biome behavior specification.
 * Title: Biome Behavior
 */
export interface BehaviorBiomesDocument {
	format_version: FormatVersion
	'minecraft:biome': BiomeDefinition
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * A custom biome definition.
 * Title: Biome Definition
 */
export interface BiomeDefinition {
	/**
	 * The description for this biome.
	 */
	description: {
		/**
		 * The identifier for this biome. The name must include a namespace and must not use the Minecraft namespace unless overriding a Vanilla biome.
		 * Title: Identifier
		 */
		identifier: Identifier
	}
	components: Components
}

/**
 * A minecraft identifier.
 */
export type Identifier = string

/**
 * Title: Components
 */
export interface Components {
	'minecraft:climate'?: Climate
	'minecraft:creature_spawn_probability'?: CreatureSpawnProbability
	'minecraft:humidity'?: Humidity
	'minecraft:map_tints'?: MapTints
	'minecraft:mountain_parameters'?: MountainParameters
	'minecraft:multinoise_generation_rules'?: NetherGenerationRules
	'minecraft:overworld_generation_rules'?: OverworldGenerationRules
	'minecraft:overworld_height'?: OverworldHeight
	'minecraft:partially_frozen'?: PartiallyFrozen
	'minecraft:replace_biomes'?: ReplaceBiomes
	'minecraft:subsurface_builder'?: SurfaceBuilder
	'minecraft:surface_material_adjustments'?: SurfaceMaterialAdjustments
	'minecraft:surface_builder'?: SurfaceBuilder2
	'minecraft:tags'?: Tags
	'minecraft:village_type'?: VillageType
}

/**
 * Describes temperature, humidity, precipitation, etc.  Biomes without this component will have default values.
 * Title: Climate
 */
export interface Climate {
	/**
	 * Amount that precipitation affects colors and block changes.
	 */
	downfall?: number
	/**
	 * Minimum and maximum snow level, each multiple of 0.125 is another snow layer.
	 */
	snow_accumulation?: readonly unknown[]
	/**
	 * Temperature affects a variety of visual and behavioral things, including snow and ice placement, sponge drying, and sky color.
	 */
	temperature?: number
}

/**
 * Probability that creatures will spawn within the biome when a chunk is generated.
 * Title: Creature Spawn Probability
 */
export interface CreatureSpawnProbability {
	/**
	 * Probabiltity between [0.0, 0.75] of creatures spawning within the biome on chunk generation.
	 */
	probability?: number
}

/**
 * Forces a biome to ether always be humid or never humid. Humidity effects the spread chance, and spread rate of fire in the biome
 * Title: Humidity
 */
export interface Humidity {
	/**
	 * Whether or not the biome is humid.
	 */
	is_humid: boolean
}

/**
 * Sets the color grass and foliage will be tinted by in this biome on the map.
 * Title: Map Tints
 */
export interface MapTints {
	/**
	 * Controls whether the grass will use a custom tint color or a noise based tint color.
	 */
	grass: F_tint | F_noise
	/**
	 * Sets the color foliage will be tinted by in this biome on the map.
	 */
	foliage?: F_color
}

/**
 * Noise parameters used to drive mountain terrain generation in Overworld.
 * Title: Mountain Parameters
 */
export interface MountainParameters {
	/**
	 * Defines surface material for steep slopes.
	 */
	steep_material_adjustment?: {
		/**
		 * Block type use as steep material.
		 * Title: Material
		 */
		material?: BlockReference
		/**
		 * Enable for north-facing slopes.
		 * Title: North Slopes
		 */
		north_slopes?: boolean
		/**
		 * Enable for south-facing slopes.
		 * Title: South Slopes
		 */
		south_slopes?: boolean
		/**
		 * Enable for west-facing slopes.
		 * Title: West Slopes
		 */
		west_slopes?: boolean
		/**
		 * Enable for east-facing slopes.
		 * Title: East Slopes
		 */
		east_slopes?: boolean
	}
	/**
	 * Controls the density tapering that happens at the top of the world to prevent terrain from reaching too high.
	 */
	top_slide?: {
		/**
		 * If false, top slide will be disabled. If true, other parameters will be taken into account
		 * Title: Enabled
		 */
		enabled: unknown
	}
}

/**
 * Controls how this biome is instantiated (and then potentially modified) during world generation of the nether.
 * Title: Nether Generation Rules
 */
export interface NetherGenerationRules {
	/**
	 * Temperature with which this biome should selected, relative to other biomes.
	 */
	target_temperature?: number
	/**
	 * Humidity with which this biome should selected, relative to other biomes.
	 */
	target_humidity?: number
	/**
	 * Altitude with which this biome should selected, relative to other biomes.
	 */
	target_altitude?: number
	/**
	 * Weirdness with which this biome should selected, relative to other biomes.
	 */
	target_weirdness?: number
	/**
	 * Weight with which this biome should selected, relative to other biomes.
	 */
	weight?: number
}

/**
 * Control how this biome is instantiated (and then potentially modified) during world generation of the overworld.
 * Title: Overworld Generation Rules
 */
export interface OverworldGenerationRules {
	/**
	 * What biome to switch to when converting to a hilly biome.
	 */
	hills_transformation?: BB_transformation
	/**
	 * What biome to switch to when converting to a mutated biome.
	 */
	mutate_transformation?: BB_transformation
	/**
	 * What biome to switch to when converting to a river biome (if not the Vanilla 'river' biome).
	 */
	river_transformation?: BB_transformation
	/**
	 * What biome to switch to when adjacent to an ocean biome.
	 */
	shore_transformation?: BB_transformation
	/**
	 * Controls the world generation climate categories that this biome can spawn for. A single biome can be associated with multiple categories with different weightings.
	 */
	generate_for_climates?: readonly (readonly unknown[])[]
}

/**
 * Noise parameters used to drive terrain height in the Overworld.
 * Title: Overworld Height
 */
export interface OverworldHeight {
	/**
	 * Array of 2 Floats.
	 */
	noise_params?: readonly unknown[]
	/**
	 * Specifies a preset based on a built-in setting rather than manually using noise_params.
	 */
	noise_type?:
		| 'default'
		| 'default_mutated'
		| 'river'
		| 'ocean'
		| 'deep_ocean'
		| 'lowlands'
		| 'taiga'
		| 'mountains'
		| 'highlands'
		| 'extreme'
		| 'less_extreme'
		| 'beach'
		| 'stone_beach'
		| 'mushroom'
		| 'swamp'
}

/**
 * Component will impact the temperature in a frozen biome, causing some areas to not be frozen. Ex: patchy ice, patchy snow
 */
export type PartiallyFrozen = Record<string, never>

/**
 * Replaces a specified portion of one or more Minecraft biomes.
 * Title: Replace Biomes
 */
export interface ReplaceBiomes {
	/**
	 * List of biome replacement configurations. Retroactively adding a new replacement to the front of this list will cause the world generation to change. Please add any new replacements to the end of the list.
	 */
	replacements: readonly {
		/**
		 * Dimension in which this replacement can happen.
		 */
		dimension: 'minecraft:overworld' | 'minecraft:nether'
		/**
		 * Noise value used to determine whether or not the replacement is attempted, similar to a percentage. Must be in the range (0.0, 1.0].
		 */
		amount: number
		/**
		 * Biomes that are going to be replaced by the overriding biome.
		 */
		targets: readonly string[]
		/**
		 * Scaling value used to alter the frequency of replacement attempts. A lower frequency will mean a bigger contiguous biome area that occurs less often. A higher frequency will mean smaller contiguous biome areas that occur more often. Must be in the range (0.0, 100.0].
		 */
		noise_frequency_scale: number
	}[]
}

/**
 * Allows specifying a `minecraft:surface_builder` to be applied to biomes located underneath the Overworld's terrain surface
 * Title: Surface Builder
 */
export interface SurfaceBuilder {
	/**
	 * Controls the block types used for terrain generation.
	 */
	builder: {
		/**
		 * The specification for the noise used by the surface builder.
		 * Title: Noise Descriptor
		 */
		noise_descriptor: {
			/**
			 * Governs the attenuation of the first n octaves in the generated noise.
			 * Title: Amplitudes
			 */
			amplitudes: readonly number[]
			/**
			 * Governs the general frequency characteristics of the generated noise. Lower value results in noise with lower frequency content.
			 * Title: First Octave
			 */
			first_octave: number
			/**
			 * The string used to initialize the noise. Has no impact on the qualitative aspects of the generated values.
			 * Title: Name
			 */
			name: string
		}
		/**
		 * The noise block specifiers defining which ranges of noise are associated with which blocks. The ranges provided are valid on the interval [-1, 1], and may overlap at their endpoints.
		 * Title: Noise Block Specifiers
		 */
		noise_block_specifiers: readonly {
			/**
			 * The block to place if the noise sample satisfies the provided threshold/range
			 */
			block?: BlockReference
			/**
			 * The string identifier of the noise associated with this NoiseBlockSpecifier.
			 */
			noise?: string
			/**
			 * The range of sampled noise value associated with the provided Block.
			 * Title: Range
			 */
			range?: {
				/**
				 * Minimum value.
				 */
				min: number
				/**
				 * Maximum value.
				 */
				max: number
			}
			/**
			 * The minimum sampled noise value associated with the provided Block.
			 * Title: Threshold
			 */
			threshold?: number
		}[]
		/**
		 * A list of blocks that the surface builder is not allowed to replace. Leaving this list empty or unspecified will allow the replacement of any (non-air) block type.
		 */
		non_replaceable_blocks?: readonly BlockReference[]
	}
}

/**
 * Specify fine-detail changes to blocks used in terrain generation (based on a noise function).
 * Title: Surface Material Adjustments
 */
export interface SurfaceMaterialAdjustments {
	/**
	 * All adjustments that match the column's noise values will be applied in the order listed.
	 */
	adjustments?: unknown
}

/**
 * Controls the materials used for terrain generation.
 * Title: Surface Builder
 */
export interface SurfaceBuilder2 {
	/**
	 * Controls the block types used for terrain generation.
	 */
	builder: {
		/**
		 * Controls the block type used for the surface of this biome.
		 * Title: Top Material
		 */
		top_material: BlockReference
		/**
		 * Controls the block type used in a layer below the surface of this biome.
		 * Title: Mid Material
		 */
		mid_material: BlockReference
		/**
		 * Controls the block type used as a floor for bodies of water in this biome.
		 * Title: Sea Floor Material
		 */
		sea_floor_material: BlockReference
		/**
		 * Controls the block type used deep underground in this biome.
		 * Title: Foundation Material
		 */
		foundation_material: BlockReference
		/**
		 * Controls the block type used for the bodies of water in this biome.
		 * Title: Sea Material
		 */
		sea_material: BlockReference
		/**
		 * Controls how deep below the world water level the floor should occur.
		 * Title: Sea Floor Depth
		 */
		sea_floor_depth: number
	} & {
		/**
		 * Controls the block type used for the surface of this biome.
		 * Title: Top Material
		 */
		top_material: BlockReference
		/**
		 * Controls the block type used in a layer below the surface of this biome.
		 * Title: Mid Material
		 */
		mid_material: BlockReference
		/**
		 * Controls the block type used as a floor for bodies of water in this biome.
		 * Title: Sea Floor Material
		 */
		sea_floor_material: BlockReference
		/**
		 * Controls the block type used deep underground in this biome.
		 * Title: Foundation Material
		 */
		foundation_material: BlockReference
		/**
		 * Controls the block type used for the bodies of water in this biome.
		 * Title: Sea Material
		 */
		sea_material: BlockReference
		/**
		 * Controls how deep below the world water level the floor should occur.
		 * Title: Sea Floor Depth
		 */
		sea_floor_depth: number
		/**
		 * Controls the depth at which surface level blocks can be replaced with water for puddles. The number represents the number of blocks below sea level that we will go down to look for a surface block.
		 * Title: Max Puddle Depth Below Sea Level
		 */
		max_puddle_depth_below_sea_level: number
	} & {
		/**
		 * Controls the block type used for the surface of this biome.
		 * Title: Top Material
		 */
		top_material: BlockReference
		/**
		 * Controls the block type used in a layer below the surface of this biome.
		 * Title: Mid Material
		 */
		mid_material: BlockReference
		/**
		 * Controls the block type used as a floor for bodies of water in this biome.
		 * Title: Sea Floor Material
		 */
		sea_floor_material: BlockReference
		/**
		 * Controls the block type used deep underground in this biome.
		 * Title: Foundation Material
		 */
		foundation_material: BlockReference
		/**
		 * Controls the block type used for the bodies of water in this biome.
		 * Title: Sea Material
		 */
		sea_material: BlockReference
		/**
		 * Controls how deep below the world water level the floor should occur.
		 * Title: Sea Floor Depth
		 */
		sea_floor_depth: number
		/**
		 * Base clay block to use.
		 * Title: Clay Material
		 */
		clay_material: BlockReference
		/**
		 * Hardened clay block to use.
		 * Title: Hard Clay Material
		 */
		hard_clay_material: BlockReference
		/**
		 * Whether the mesa generates with pillars.
		 * Title: Bryce Pillars
		 */
		bryce_pillars: boolean
		/**
		 * Places coarse dirt and grass at high altitudes.
		 * Title: Has Forest
		 */
		has_forest: boolean
	} & {
		/**
		 * Materials used for the surface ceiling.
		 * Title: Ceiling Materials
		 */
		ceiling_materials: unknown
		/**
		 * Materials used for the surface floor.
		 * Title: Floor Materials
		 */
		floor_materials: unknown
		/**
		 * Material used to replace air blocks below sea level.
		 * Title: Sea Material
		 */
		sea_material: BlockReference
		/**
		 * Material used to repalce solid blocks that are not surface blocks.
		 * Title: Foundation Material
		 */
		foundation_material: BlockReference
		/**
		 * Material used to decorate surface near sea level.
		 * Title: Beach Material
		 */
		beach_material?: BlockReference
	}
}

/**
 * Attach arbitrary string tags to this biome.
 * Title: Tags
 */
export interface Tags {
	/**
	 * Array of string tags used by other systems such as entity spawning
	 */
	tags: readonly string[]
}

/**
 * Determines the type of village for the biome.
 * Title: Village Type
 */
export interface VillageType {
	/**
	 * Village type
	 */
	type: 'desert' | 'ice' | 'savanna' | 'taiga' | 'default'
}

export interface F_tint {
	/**
	 * Tint color used in this biome on the map.
	 */
	tint: F_color
	/**
	 * Controls the type of grass tint to use.
	 */
	type: 'tint'
}

export interface F_noise {
	/**
	 * Controls the type of grass tint to use.
	 */
	type: 'noise'
}

export type F_color = string | [number, number, number]

/**
 * A minecraft block reference.
 */
export type BlockReference =
	| BlockIdentifier
	| {
			name?: BlockIdentifier
			/**
			 * Title: States
			 */
			states?: { readonly [key: string]: unknown }
			/**
			 * A condition using Molang queries that results to true/false that can be used to query for blocks with certain tags.
			 */
			tags?: Molang
	  }

export type BB_transformation = string | readonly (string | readonly unknown[])[]

/**
 * A minecraft block identifier.
 */
export type BlockIdentifier = string

/**
 * Molang definition.
 */
export type Molang = string
