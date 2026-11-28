// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior\features\features.json
/**
 * Features are decorations scattered throughout the world. Things such as trees, plants, flowers, springs, ore, and coral are all features. Basically, if it isn't the terrain or a mob, it's probably a feature!
 * Title: Features
 */
export interface BehaviorFeaturesDocument {
	format_version: FormatVersion
	'minecraft:aggregate_feature'?: AggregateFeature
	'minecraft:cave_carver_feature'?: CaveCarverFeature
	'minecraft:conditional_list'?: ConditionalListFeature
	'minecraft:fossil_feature'?: FossilFeature
	'minecraft:geode_feature'?: GeodeFeature
	'minecraft:growing_plant_feature'?: GrowingPlantFeature
	'minecraft:height_difference_filter_feature'?: HeightDifferenceFilterFeature
	'minecraft:multiface_feature'?: MultifaceFeature
	'minecraft:multipart_block_column_feature'?: MultipartBlockColumnFeature
	'minecraft:nether_cave_carver_feature'?: NetherCaveCarverFeature
	'minecraft:ore_feature'?: OreFeature
	'minecraft:partially_exposed_blob_feature'?: PartiallyExposedBlobFeature
	'minecraft:scatter_feature'?: ScatterFeature
	'minecraft:search_feature'?: SearchFeature
	'minecraft:sequence_feature'?: SequenceFeature
	'minecraft:single_block_feature'?: SingleBlockFeature
	'minecraft:snap_to_surface_feature'?: SnapToSurfaceFeature
	'minecraft:structure_template_feature'?: StructureTemplateFeature
	'minecraft:surface_relative_threshold_feature'?: SurfaceRelativeThresholdFeature
	'minecraft:tree_feature'?: TreeFeature
	'minecraft:underwater_cave_carver_feature'?: UnderwaterCaveCarverFeature
	'minecraft:vegetation_patch_feature'?: VegetationPatchFeature
	'minecraft:weighted_random_feature'?: WeightedRandomFeature
	'minecraft:multi_block_feature'?: MultiBlockFeature
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * 'minecraft:aggregate_feature` places a collection of features in an arbitary order. All features in the collection use the same input position. Features should not depend on each other, as there is no guarantee on the order the features will be placed.  Succeeds if: At lease one feature is placed successfully.  Fails if: All features fail to be placed.
 * Title: Aggregate Feature
 */
export interface AggregateFeature {
	description: Description
	/**
	 * Collection of features to be placed one by one. No guarantee of order. All features use the same input position.
	 */
	features: readonly string[]
	/**
	 * Do not continue placing features once either the first success or first failure has occurred.
	 */
	early_out?: 'none' | 'first_failure' | 'first_success'
}

/**
 * `minecraft:cave_carver_feature` carves a cave through the world in the current chunk, and in every chunk around the current chunk in an 8 radial pattern. This feature will also only work when placed specifically in the pass `pregeneration_pass`.
 * Title: Cave Carver Feature
 */
export interface CaveCarverFeature {
	description: Description
	/**
	 * Reference to the block to fill the cave with.
	 */
	fill_with?: BlockReference
	/**
	 * How many blocks to increase the cave radius by, from the center point of the cave.
	 */
	width_modifier?: MolangNumber
	/**
	 * The chance to skip doing the carve (1 / value).
	 */
	skip_carve_chance?: number
	/**
	 * The height limit where we attempt to carve
	 */
	height_limit?: number
	/**
	 * The scaling in y
	 */
	y_scale?: Range
	horizontal_radius_multiplier?: Range
	vertical_radius_multiplier?: Range
	floor_level?: Range
}

/**
 * 'minecraft:conditional_list' places the first suitable feature within a collection. These conditional features will be evaluated in order.
 * Title: Conditional List Feature
 */
export interface ConditionalListFeature {
	description: Description
	/**
	 * Array of features, and their associated conditions, for attempted placement. These features will be evaluated as ordered.
	 */
	conditional_features?: readonly {
		/**
		 * Feature to be placed.
		 * Title: Feature
		 */
		feature?: string
		/**
		 * Condition for placing associated Feature. If omitted, always places.
		 * Title: Condition
		 */
		condition?: Molang
	}[]
	/**
	 * Denote whether placement should end on first successful placement ('placement_success'), first passed condition ('condition_success'), or evaluate all features ('none'). Defaults to 'none'.
	 */
	early_out_scheme?: 'condition_success' | 'placement_success' | 'none'
}

/**
 * 'minecraft:fossil_feature' generates a skeletal structure composed of bone blocks and parametric ore blocks.
 * Title: Fossil Feature
 */
export interface FossilFeature {
	description: Description
	/**
	 * Reference to the block placed as the ore within the skeletal structure.
	 */
	ore_block: BlockReference
	/**
	 * UNDOCUMENTED
	 */
	max_empty_corners: number
}

/**
 * `minecraft:geode_feature` generates a rock formation to simulate a geode. Each layer of, and block within, the geode can be replaced. Succeeds if: At least one block within the geode is placed. Fails if: All blocks within the geode fail to be placed.
 * Title: Geode Feature
 */
export interface GeodeFeature {
	description: Description
	/**
	 * The block to fill the inside of the geode.
	 */
	filler: BlockReference
	/**
	 * The block that forms the inside layer of the geode shell.
	 */
	inner_layer: BlockReference
	/**
	 * The block that has a chance of generating instead of inner_layer.
	 */
	alternate_inner_layer: BlockReference
	/**
	 * The block that forms the middle layer of the geode shell.
	 */
	middle_layer: BlockReference
	/**
	 * The block that forms the outer shell of the geode.
	 */
	outer_layer: BlockReference
	/**
	 * A list of blocks that may be replaced during placement. Omit this field to allow any block to be replaced.
	 */
	inner_placements?: readonly BlockReference[]
	/**
	 * The minimum distance each distribution point must be from the outer wall. [0,10]
	 */
	min_outer_wall_distance: number
	/**
	 * The maximum distance each distribution point can be from the outer wall. [0,20]
	 */
	max_outer_wall_distance: number
	/**
	 * The minimum number of points inside the distance field that can get generated. The distance field is the area consisting of all points with a minimum distance to all destribution points. [0,10]
	 */
	min_distribution_points: number
	/**
	 * The maximum number of points inside the distance field that can get generated. The distance field is the area consisting of all points with a minimum distance to all destribution points. [0,20]
	 */
	max_distribution_points: number
	/**
	 * The lowest possible value of random offset applied to the position of each distribution point. [0,10]
	 */
	min_point_offset: number
	/**
	 * The highest possible value of random offset applied to the position of each distribution point. [0,10]
	 */
	max_point_offset: number
	/**
	 * The maximum possible radius of the geode generated.
	 */
	max_radius: number
	/**
	 * An offset applied to each distribution point that forms the geode crack opening. [0,10]
	 */
	crack_point_offset: number
	/**
	 * The likelihood of a geode generating with a crack in its shell. [0,1]
	 */
	generate_crack_chance: number
	/**
	 * How large the crack opening of the geode should be when generated. [0,5]
	 */
	base_crack_size: number
	/**
	 * A multiplier applied to the noise that is applied to the distribution points within the geode. Higher = more noisy.
	 */
	noise_multiplier: number
	/**
	 * The likelihood that a special block will be placed on the inside of the geode. [0,1]
	 */
	use_potential_placements_chance: number
	/**
	 * The likelihood that a block in the innermost layer of the geode will be replaced with an alternate option. [0,1]
	 */
	use_alternate_layer0_chance: number
	/**
	 *  If true, the potential placement block will only be placed on the alternate layer0 blocks that get placed. Potential placement blocks are blocks that depend on the existance of another block to be placed. The latter are the layer0 alternate blocks.
	 */
	placements_require_layer0_alternate: boolean
	/**
	 * The threshold of invalid blocks for a geode to have a distribution point in before it aborts generation entirely.
	 */
	invalid_blocks_threshold: number
}

/**
 * `minecraft:growing_plant_feature` places a growing plant in the world. A growing plant is a column that is anchored either to the ceiling or the floor, based on its growth direction. The growing plant has a body and a head, where the head is the tip of the plant, and the body consists of the remainder blocks. This feature can be used to define growing plants with variable body and head blocks, e.g. Cave Vines.
 * Title: Growing Plant Feature
 */
export interface GrowingPlantFeature {
	description: Description
	/**
	 * Age of the head of the plant.
	 */
	age?: IntegerRange
	/**
	 * Collection of weighted heights that placement will select from.
	 */
	height_distribution: readonly [unknown, unknown][]
	/**
	 * Direction that the plant grows towards. Valid values: UP and DOWN
	 */
	growth_direction: 'UP' | 'DOWN' | 'up' | 'down'
	/**
	 * Collection of weighted block descriptor that placement will select from for the body of the plant.
	 */
	body_blocks: BD_blocks_array
	/**
	 * Collection of weighted block descriptor that placement will select from for the body of the plant.
	 */
	head_blocks: BD_blocks_array
	/**
	 * Plant blocks can be placed in water.
	 */
	allow_water?: boolean
}

/**
 * 'minecraft:height_difference_filter_feature' filters away positions based on the heightmap around the placement position. The filter will check for surface blocks in each cardinal direction within the `search_radius`. Each block will be checked against all given conditions.
 * Title: Height Difference Filter Feature
 */
export interface HeightDifferenceFilterFeature {
	description: Description
	/**
	 * Named reference of feature to be placed.
	 */
	places_feature: FeatureIdentifier
	/**
	 * Specifies the minimum height difference required upwards.
	 */
	min_required_upward_height_diff?: number
	/**
	 * Specifies the minimum height difference required downwards.
	 */
	min_required_downward_height_diff?: number
	/**
	 * Specifies the maximum height difference allowed upwards.
	 */
	max_allowed_upward_height_diff?: number
	/**
	 * Specifies the maximum height difference allowed downwards.
	 */
	max_allowed_downward_height_diff?: number
	/**
	 * Specifies the the length in each cardinal direction the filter will check for blocks against the given differences.
	 */
	search_radius: number
}

/**
 * `minecraft:multiface_feature` places one or a few multiface blocks on floors/walls/ceilings. Despite the name, any block can be placed by this feature. During placement, existing world blocks are checked to see if this feature can be placed on them based on the list provided in the `can_place_on` field. If no `can_replace_on` field is specified, the `place_block` block can be placed on any existing block. This feature will also try to spread the `place_block` block around the location in world the feature is placed. Succeeds if: At least one block is successfully placed. Fails if: All block placements fail.
 * Title: Multiface Feature
 */
export interface MultifaceFeature {
	description: Description
	/**
	 * Reference to the block to be placed.
	 */
	places_block: BlockReference
	/**
	 * How far, in blocks, this feature can search for a valid position to place.
	 */
	search_range: number
	/**
	 * Can this feature be placed on the ground (top face of a block)?.
	 */
	can_place_on_floor: boolean
	/**
	 * Can this feature be placed on the ceiling (bottom face of a block)?.
	 */
	can_place_on_ceiling: boolean
	/**
	 * Can this feature be placed on the wall (side faces of a block)?.
	 */
	can_place_on_wall: boolean
	/**
	 * For each block placed by this feature, how likely will that block spread to another?.
	 */
	chance_of_spreading: number
	/**
	 *  How far, in blocks, this feature can search for a valid position to place.
	 */
	can_place_on?: readonly BlockReference[]
}

/**
 * `minecraft:multipart_block_column_feature` places blocks in an ordered column consisting of 1-4 parts. When the column consists of one block, only the 'tip_block' is placed. When the column consists of two blocks, a 'frustum_block' is placed with a 'tip_block' above it. For a three block column, a 'base_block' is placed at the bottom, and followed by a 'frustum_block' and a 'tip_block'. For columns larger than three blocks, the 'middle_block' is used as padding between the 'base_block' and the 'frustum_block'. 'height_range' specifies the range of blocks the column can be in any direction. 'weighted_heights' specifies a list of possible weighted lengths the column can be in any direction. Exactly one of 'height_range' or 'weighted_heights' has to be specified. 'direction' specifies the direction of the column. This can be any direction. 'may_place_on' can be used to limit what blocks a column can be placed upon. If omitted a column can be placed anywhere
 * Title: Multipart Block Column Feature
 */
export interface MultipartBlockColumnFeature {
	description: Description
	/**
	 * The topmost block of the column.
	 */
	tip_block: BlockReference
	/**
	 * The second topmost block below the tip if the column is at least two blocks
	 */
	frustum_block: BlockReference
	/**
	 * The block that is placed between the base and frustum blocks when the column is at least four blocks
	 */
	middle_block: BlockReference
	/**
	 * The bottom-most block when the column is at least three blocks
	 */
	base_block: BlockReference
	/**
	 * The range of blocks the column can be high
	 */
	height_range?: {
		/**
		 * The lower bound of the range.
		 * Title: Range Min
		 */
		range_min: number
		/**
		 * The upper bound of the range.
		 * Title: Range Max
		 */
		range_max: number
	}
	/**
	 * Collection of weighted heights that placement will select from.
	 */
	weighted_heights?: readonly (readonly unknown[])[]
	/**
	 * The direction of the column.
	 */
	direction?: 'UP' | 'DOWN'
	/**
	 * A list of blocks that may be replaced during placement. Omit this field to allow any block to be replaced.
	 */
	may_place_on?: readonly BlockReference[]
	/**
	 * A list of blocks that may be replaced during placement. Omit this field to allow any block to be replaced.
	 */
	may_replace?: readonly BlockReference[]
}

/**
 * `minecraft:nether_cave_carver_feature` carves a cave through the Nether in the current chunk, and in every chunk around the current chunk in an 8 radial pattern.This feature will also only work when placed specifically in the pass `pregeneration_pass`.
 * Title: Nether Cave Carver Feature
 */
export interface NetherCaveCarverFeature {
	description: Description
	/**
	 * Reference to the block to fill the cave with.
	 */
	fill_with?: BlockReference
	/**
	 * How many blocks to increase the cave radius by, from the center point of the cave.
	 */
	width_modifier?: MolangNumber
	/**
	 * The chance to skip doing the carve (1 / value).
	 */
	skip_carve_chance?: number
	/**
	 * The height limit where we attempt to carve
	 */
	height_limit?: number
	/**
	 * The scaling in y
	 */
	y_scale?: Range
	horizontal_radius_multiplier?: Range
	vertical_radius_multiplier?: Range
	floor_level?: Range
}

/**
 * `minecraft:ore_feature` places a vein of blocks to simulate ore deposits. Despite the name, any block can be placed by this feature. During placement, existing world blocks are checked to see if they can be replaced by the new ore block based on the list provided in the `may_replace` field of a `replace_rules` entry. If no `may_replace` field is specified in a `replace_rule` entry, the ore block can replace any existing block. Succeeds if: At least one ore block is successfully placed. Fails if: All ore block placements fail.
 * Title: Ore Feature
 */
export interface OreFeature {
	description: Description
	/**
	 * The number of blocks to be placed.
	 */
	count: number
	/**
	 * Collection of replace rules that will be checked in order of definition. If a rule is resolved, the rest will not be resolved for that block position.
	 */
	replace_rules?: readonly {
		/**
		 * Reference to the block to be placed.
		 * Title: Places Block
		 */
		places_block: BlockReference
		/**
		 * A list of blocks that may be replaced during placement. Omit this field to allow any block to be replaced.
		 * Title: May Replace
		 */
		may_replace?: readonly BlockReference[]
	}[]
	/**
	 * Chance of discarding placement if neighboring block is Air.
	 */
	discard_chance_on_air_exposure?: number
}

/**
 * 'minecraft:partially_exposed_blob_feature' generates a blob of the specified block with the specified dimensions For the most part the blob is embedded in the specified surface, however a single side is allowed to be exposed.
 * Title: Partially Exposed Blob Feature
 */
export interface PartiallyExposedBlobFeature {
	description: Description
	/**
	 * Reference to the block to be placed.
	 */
	places_block: BlockReference
	/**
	 * Defines the cubic radius of the blob.
	 */
	placement_radius_around_floor: number
	/**
	 * The probability of trying to place a block at each position within the placement bounds.
	 */
	placement_probability_per_valid_position: number
	/**
	 * Defines a block face that is allowed to be exposed to air and/or water. Other faces need to be embedded for blocks to be placed by this feature. Defaults to upwards face
	 */
	exposed_face?: 'up' | 'down' | 'side' | 'north' | 'east' | 'west' | 'south'
}

/**
 * `minecraft:scatter_feature` scatters a feature throughout a chunk. The `x`, `y`, and `z` fields are per-coordinate parameters. Note that coordinates represent an offset from the input position, not an absolute position. Coordinates may be a single value, a random distribution, or molang expression that resolves to a numeric value. The `coordinate_eval_order` field is provided for finer control of coordinate resolution (particularly when using the `grid` distribution). `iterations` controls how many individual placements should occur if the `scatter_chance` check succeeds. The `scatter_chance` check happens once, so either all placements will run or none will. Succeeds if: At least one feature placement succeeds. Fails if: All feature placements fail.
 * Title: Scatter Feature
 */
export interface ScatterFeature {
	description: Description
	/**
	 * Named reference of feature to be placed.
	 */
	places_feature: FeatureIdentifier
	/**
	 * If true, snaps the y-value of the scattered position to the terrain heightmap. If false or unset, y-value is unmodified.
	 */
	project_input_to_floor?: boolean
	/**
	 * The scatter parameters: `iterations`, `scatter_chance`, `coordinate_eval_order`, `x`, `y` and `z`.
	 */
	distribution?: Distribution
	/**
	 * Number of scattered positions to generate.
	 */
	iterations?: MolangNumber
	/**
	 * The chance that the scatter runs at all.
	 */
	scatter_chance?: ScatterChance
	/**
	 * The order in which coordinates will be evaluated.
	 */
	coordinate_eval_order?: CoordinateEvalOrder
	x?: Coordinate
	y?: Coordinate
	z?: Coordinate
}

/**
 * `minecraft:search_feature` sweeps a volume searching for a valid placement location for its referenced feature. The `search_volume` field specifies the axis-aligned bounding box that defines the boundaries of the search. The search sweeps along the axis defined by the `search_axis` field, layer by layer. For example, if `search_axis` = '-x', blocks with greater x values will be checked before blocks with lower x values. Each layer is searched from the bottom-left to the top-right before moving to the next layer along the axis. By default, only one valid position must be found, but this can be altered by specifying the `required_successes` field. If fewer than the required successes are found, no placement will occur. Succeeds if: The number of valid positions is equal to the value specified by `required_successes`. Fails if: The number of valid positions is less than the value specified by `required_successes`.
 * Title: Search Feature
 */
export interface SearchFeature {
	description: Description
	/**
	 * Named reference of feature to be placed.
	 */
	places_feature: FeatureIdentifier
	/**
	 * Axis-aligned bounding box that will be searched for valid placement positions. Expressed as offsets from the input position.
	 */
	search_volume: {
		/**
		 * Maximum extent of the bounding volume expressed as [ x, y, z ].
		 * Title: Max
		 */
		max: readonly unknown[]
		/**
		 * Maxium extent of the bounding volume expressed as [ x, y, z ].
		 * Title: Min
		 */
		min: readonly unknown[]
	}
	/**
	 * Axis that the search will sweep along through the `search_volume`.
	 */
	search_axis: '-x' | '+x' | '-y' | '+y' | '-z' | '+z'
	/**
	 * Number of valid positions the search must find in order to place the referenced feature.
	 */
	required_successes?: number
}

/**
 * `minecraft:sequence_feature` places a collection of features sequentially, in the order they appear in data. The output position of the previous feature is used as the input position for the next. For example, a tree feature is placed at (0, 0, 0) and places blocks up to (0, 10, 0). The next feature in the sequence begins at (0, 10, 0). Succeeds if: All features in the sequence are successfully placed. Fails if: Any feature in the sequence fails to be placed. Features that have not yet been placed at the time of failure are skipped.
 * Title: Sequence Feature
 */
export interface SequenceFeature {
	description: Description
	/**
	 * List of features to be placed in sequence. The output position of the previous feature is used as the input position to the next.
	 */
	features: readonly FeatureIdentifier[]
}

/**
 * `minecraft:single_block_feature` places a single block in the world. The `may_place_on` and `may_replace` fields are allowlists which specify where the block can be placed. If these fields are omitted, the block can be placed anywhere. The block's internal survivability and placement rules can optionally be enforced with the `enforce_survivability_rules` and `enforce_placement_rules` fields. These rules are specified per-block and are typically designed to produce high quality gameplay or natural behavior. However, enabling this enforcement may make it harder to debug placement failures.  Succeeds if: The block is successfully placed in the world.  Fails if: The block fails to be placed.
 * Title: Single Block Feature
 */
export interface SingleBlockFeature {
	description: Description
	places_block: BlockReference | readonly WeightedBlockReference[]
	/**
	 * If true, enforce the block's canPlace check.
	 */
	enforce_placement_rules: boolean
	/**
	 * If true, enforce the block's canSurvive check.
	 */
	enforce_survivability_rules: boolean
	/**
	 * If true, randomizes the block's cardinal orientation.
	 */
	randomize_rotation?: boolean
	/**
	 * The list of valid block and block faces the given block may attach to when being placed.
	 */
	may_attach_to?: {
		/**
		 * Minimum number of sides that must be attached when being placed.
		 * Title: Minimum Sides Must Attach
		 */
		min_sides_must_attach?: unknown
		/**
		 * Automatically rotate the block to attach sensibly.
		 * Title: Auto Rotate
		 */
		auto_rotate?: boolean
		/**
		 * UNDOCUMENTED.
		 * Title: Top
		 */
		top?: CI_block_side
		/**
		 * UNDOCUMENTED.
		 * Title: Bottom
		 */
		bottom?: CI_block_side
		/**
		 * UNDOCUMENTED.
		 * Title: North
		 */
		north?: CI_block_side
		/**
		 * UNDOCUMENTED.
		 * Title: South
		 */
		south?: CI_block_side
		/**
		 * UNDOCUMENTED.
		 * Title: East
		 */
		east?: CI_block_side
		/**
		 * UNDOCUMENTED.
		 * Title: West
		 */
		west?: CI_block_side
		/**
		 * UNDOCUMENTED.
		 * Title: All
		 */
		all?: CI_block_side
		/**
		 * UNDOCUMENTED.
		 * Title: Sides
		 */
		sides?: CI_block_side
		/**
		 * UNDOCUMENTED.
		 * Title: Diagonal
		 */
		diagonal?: CI_block_side
	}
	/**
	 * Denylist which specifies where the block can't be placed.
	 */
	may_not_attach_to?: {
		/**
		 * UNDOCUMENTED.
		 * Title: Top
		 */
		top?: CI_block_side
		/**
		 * UNDOCUMENTED.
		 * Title: Bottom
		 */
		bottom?: CI_block_side
		/**
		 * UNDOCUMENTED.
		 * Title: North
		 */
		north?: CI_block_side
		/**
		 * UNDOCUMENTED.
		 * Title: South
		 */
		south?: CI_block_side
		/**
		 * UNDOCUMENTED.
		 * Title: East
		 */
		east?: CI_block_side
		/**
		 * UNDOCUMENTED.
		 * Title: West
		 */
		west?: CI_block_side
		/**
		 * UNDOCUMENTED.
		 * Title: All
		 */
		all?: CI_block_side
		/**
		 * UNDOCUMENTED.
		 * Title: Sides
		 */
		sides?: CI_block_side
		/**
		 * UNDOCUMENTED.
		 * Title: Diagonal
		 */
		diagonal?: CI_block_side
	}
	/**
	 * A list of blocks that may be replaced during placement. Omit this field to allow any block to be replaced.
	 */
	may_replace?: readonly BlockReference[]
}

/**
 * `minecraft:snap_to_surface_feature` snaps the y-value of a feature placement pos to the floor or the ceiling within the provided search range. The placement biome is preserved.  If the snap position goes outside of the placement biome, placement will fail.
 * Title: Snap To Surface Feature
 */
export interface SnapToSurfaceFeature {
	description: Description
	/**
	 * Named reference of feature to be snapped.
	 */
	feature_to_snap: FeatureIdentifier
	/**
	 * Range to search for a surface for snapping the feature.
	 */
	search_range?: number
	/**
	 * Defines the surface that the y-value of the placement position will be snapped to. Valid values: `ceiling` and `floor'
	 */
	surface?: 'ceiling' | 'floor' | 'wall' | 'random_horizontal'
	/**
	 * Determines whether the feature can snap through air blocks
	 */
	allow_air_placement?: boolean
	/**
	 * Determines whether the feature can snap through water blocks
	 */
	allow_underwater_placement?: boolean
	/**
	 * Determines whether a placement position that starts inside a non-air block may be moved outwards to the nearest open position instead of failing.
	 */
	allow_non_air_placement?: boolean
	/**
	 * A list of blocks that the feature is permitted to snap to. Leaving this empty results in the feature snapping to blocks that can provide support for the given face (up/down/horizontal)
	 */
	allowed_surface_blocks?: readonly BlockReference[]
	/**
	 * Determines whether the placed feature should be embedded in the found surface.
	 */
	embed_in_surface?: boolean
}

/**
 * `minecraft:structure_template_feature` places a structure in the world. The structure must be stored as a .mcstructure file in the `structures` subdirectory of a behavior pack. It is possible to reference structures that are part of other behavior packs, they do not need to come from the same behavior pack as this feature. Constraints can be defined to specify where the structure is allowed to be placed. During placement, the feature will search for a position within the 'adjustment_radius' that satisfies all constraints. If none are found, the structure will not be placed. Succeeds if: The structure is placed in the world. Fails if: The structure fails to be placed within the world.
 * Title: Structure Template Feature
 */
export interface StructureTemplateFeature {
	description: Description
	/**
	 * Reference to the structure to be placed.
	 */
	structure_name: string
	/**
	 * How far the structure is allowed to move when searching for a valid placement position. Search is radial, stopping when the nearest valid position is found. Defaults to 0 if omitted.
	 */
	adjustment_radius?: number
	/**
	 * Direction the structure will face when placed in the world. Defaults to `random` if omitted.
	 */
	facing_direction?: 'north' | 'south' | 'east' | 'west' | 'random'
	/**
	 * If true, tries to rotate the structure around its center when placed in the world.
	 */
	rotate_around_center?: boolean
	/**
	 * Specifies which Y coordinate of the structure is considered its ground level. This value determines which layer of the structure is checked by the "grounded" and "leveled" constraints and is used as a downward vertical offset during placement. If the value exceeds the structure's height, it is clamped to the maximum valid value and a content warning is emitted.
	 */
	ground_level?: number
	/**
	 * Specific constraints that must be satisfied when placing this structure.
	 */
	constraints: {
		/**
		 * When specified, ensures the structure is on the ground.
		 * Title: Grounded
		 */
		grounded?: Record<string, never>
		/**
		 * When specified, ensures the structure's ground level is placed on mostly flat terrain.
		 * Title: Leveled
		 */
		leveled?: {
			/**
			 * Maximum allowed height difference between the placement position and terrain samples taken halfway along each side of the structure. A valid terrain sample consists of a solid block with a non‑solid block above it.
			 * Title: Max Steepness
			 */
			max_steepness?: number
		}
		/**
		 * When specified, ensures the structure has air above it.
		 * Title: Unburied
		 */
		unburied?: Record<string, never>
		/**
		 * When specified, ensures the structure only intersects with allowlisted blocks. One of `block_allowlist` or `block_whitelist` is required.
		 * Title: Block Intersection
		 */
		block_intersection?: unknown
	}
}

/**
 * 'minecraft:surface_relative_threshold_feature' determines whether the provided position is below the estimated surface level of the world, and places a feature if so.If the provided position is above configured surface or the surface is not available, placement will fail.
 * Title: Surface Relative Threshold Feature
 */
export interface SurfaceRelativeThresholdFeature {
	description: Description
	/**
	 * Named reference of feature to be placed.
	 */
	feature_to_place: FeatureIdentifier
	/**
	 * The minimum number of blocks required to be between the estimated surface level and a valid place for this feature.
	 */
	minimum_distance_below_surface?: number
}

/**
 * 'minecraft:tree_feature' will place a tree in the world. A tree consists of a column that is anchored to a base block with set parameters for what it can be placed on and canopy that extends from the column. Trees support multiple types of canopies, trunks, and roots.
 * Title: Tree Feature
 */
export interface TreeFeature {
	description: Description
	base_block?: BlockReference | readonly BlockReference[]
	/**
	 * Allows you to define a number of clusters for the base of the tree. Used to generate mega tree variants.
	 */
	base_cluster?: {
		/**
		 * List of blocks that the base cluster of a tree can replace.
		 * Title: May Replace
		 */
		may_replace: readonly BlockReference[]
		/**
		 * Number of clusters that can be generated.
		 * Title: Num Clusters
		 */
		num_clusters: number
		/**
		 * Radius where the clusters that can be generated.
		 * Title: Clusters Radius
		 */
		cluster_radius: number
	}
	/**
	 * List of blocks where a tree can grow on.
	 */
	may_grow_on?: readonly BlockReference[]
	/**
	 * List of blocks that a tree can replace.
	 */
	may_replace?: readonly BlockReference[]
	/**
	 * List of blocks that a tree can grow through.
	 */
	may_grow_through?: readonly BlockReference[]
	/**
	 * Configutarion for the acacia trunk.
	 */
	acacia_trunk?: {
		trunk_width?: TrunkWidth
		/**
		 * Configuration object for the trunk height.
		 * Title: Trunk Height
		 */
		trunk_height?: {
			/**
			 * Min height for the trunk.
			 * Title: Base
			 */
			base?: number
			/**
			 * Intervals used to randomize the trunk height, the value of each interval will create a random number where (0 <= rand < interval)), and will be added to the height.
			 * Title: Intervals
			 */
			intervals?: readonly number[]
			/**
			 * Min height where the canopy can be placed.
			 * Title: Minimum Height For Canopy
			 */
			min_height_for_canopy?: number
		}
		/**
		 * Configuration object for diagonal branches.
		 * Title: Trunk Lean
		 */
		trunk_lean?: {
			/**
			 * If true, diagonal branches will be created.
			 * Title: Allow Diagonal Growth
			 */
			allow_diagonal_growth?: boolean
			/**
			 * Number of blocks below the tree height at which diagonal branches can be created.
			 * Title: Lean Height
			 */
			lean_height?: IntegerRange
			/**
			 * Number of steps taken in X/Z direction while creating a diagonal branch.
			 * Title: Lean Steps
			 */
			lean_steps?: IntegerRange
			/**
			 * Length for the diagonal branch in the Y axis.
			 * Title: Lean Length
			 */
			lean_length?: IntegerRange
		}
		trunk_block?: TrunkBlock
		/**
		 * Configuration object for branches.
		 * Title: Branches
		 */
		branches?: {
			/**
			 * Length for the branch in the Y axis.
			 * Title: Branch Length
			 */
			branch_length?: IntegerRange
			/**
			 * Starting Y position for the branch.
			 * Title: Branch Position
			 */
			branch_position?: IntegerRange
			/**
			 * Probability of creating a branch.
			 * Title: Branch Chance
			 */
			branch_chance?: ChanceInformation
			branch_canopy?: BranchCanopy
		}
		trunk_decoration?: Decoration
	}
	/**
	 * Configutarion for the cherry trunk.
	 */
	cherry_trunk?: {
		trunk_block?: TrunkBlock
		/**
		 * Configuration object for the trunk height.
		 * Title: Trunk Height
		 */
		trunk_height?: {
			/**
			 * Min height for the trunk.
			 * Title: Base
			 */
			base?: number
			/**
			 * Intervals used to randomize the trunk height, the value of each interval will create a random number where (0 <= rand < interval)), and will be added to the height.
			 * Title: Intervals
			 */
			intervals?: readonly number[]
		}
		/**
		 * Configuration object for branches.
		 * Title: Branches
		 */
		branches?: {
			/**
			 * Configuration object to pick a tree variant based on a weighted random number
			 * Title: Tree Type Weights
			 */
			tree_type_weights?: {
				/**
				 * Tree variant with one branch.
				 * Title: One Branch
				 */
				one_branch?: number
				/**
				 * Tree variant with two branches.
				 * Title: Two Branches
				 */
				two_branches?: number
				/**
				 * Tree variant with three branch.
				 * Title: Two Branches And Trunk
				 */
				two_branches_and_trunk?: number
			}
			/**
			 * Branch length in X/Z axis.
			 * Title: Branch Horizontal Length
			 */
			branch_horizontal_length?: IntegerRange
			/**
			 * Branch starting position relative to the top of the tree
			 * Title: Branch Start Offset From Top
			 */
			branch_start_offset_from_top?: IntegerRange
			/**
			 * Branch end position relative to the top of the tree
			 * Title: Branch End Offset From Top
			 */
			branch_end_offset_from_top?: IntegerRange
			/**
			 * Probability of creating a branch.
			 * Title: Branch Chance
			 */
			branch_chance?: ChanceInformation
			branch_canopy?: BranchCanopy
		}
	}
	/**
	 * Configutarion for the fallen trunk.
	 */
	fallen_trunk?: {
		/**
		 * Length of the fallen log.
		 * Title: Log Length
		 */
		log_length?: IntegerRange
		/**
		 * height of the stump.
		 * Title: Stump Height
		 */
		stump_height?: IntegerRange
		/**
		 * Modifier for the length of the fallen log.
		 * Title: Height Modifier
		 */
		height_modifier?: IntegerRange
		trunk_block?: TrunkBlock
		/**
		 * Feature that can be used to decorate the fallen log.
		 * Title: Log Decoration Feature
		 */
		log_decoration_feature?: FeatureIdentifier
		trunk_decoration?: Decoration
	}
	/**
	 * Configutarion for the fancy trunk.
	 */
	fancy_trunk?: {
		/**
		 * Configuration object for the trunk height.
		 * Title: Trunk Height
		 */
		trunk_height?: {
			/**
			 * Min height for the trunk.
			 * Title: Base
			 */
			base?: number
			/**
			 * Modifier for the trunk height.
			 * Title: Variance
			 */
			variance?: number
			/**
			 * Final tree height is multiplied by this scale.
			 * Title: Scale
			 */
			scale?: number
		}
		trunk_width?: TrunkWidth
		/**
		 * Configuration object for branches.
		 * Title: Branches
		 */
		branches?: {
			/**
			 * Slope for the branch, where 0 is horizontal and 1 is vertical.
			 * Title: Slope
			 */
			slope?: number
			/**
			 * Density of foliage.
			 * Title: Density
			 */
			density?: number
			/**
			 * Min height for branches. Represented by a percentage of the tree height.
			 * Title: Min Altitude Factor
			 */
			min_altitude_factor?: number
		}
		trunk_block?: TrunkBlock
		/**
		 * Scale modifier for the tree radius.
		 * Title: Width Scale
		 */
		width_scale?: number
		/**
		 * Min height for foliage. Represented by a percentage of the tree height.
		 * Title: Foliage Altitude Factor
		 */
		foliage_altitude_factor?: number
	}
	/**
	 * Configutarion for the mangrove trunk.
	 */
	mangrove_trunk?: {
		trunk_width?: TrunkWidth
		/**
		 * Configuration object for the trunk height.
		 * Title: Trunk Height
		 */
		trunk_height?: {
			/**
			 * Min height for the trunk.
			 * Title: Base
			 */
			base?: number
			/**
			 * Tree height modifier A.
			 * Title: Height Rand A
			 */
			height_rand_a?: number
			/**
			 * Tree height modifier B.
			 * Title: Height Rand B
			 */
			height_rand_b?: number
		}
		trunk_block?: TrunkBlock
		/**
		 * Configuration object for branches.
		 * Title: Branches
		 */
		branches?: {
			/**
			 * Length for the branch in the Y axis.
			 * Title: Branch Length
			 */
			branch_length?: IntegerRange
			/**
			 * Number of branches to place.
			 * Title: Branch Steps
			 */
			branch_steps?: IntegerRange
			/**
			 * Probability of creating a branch.
			 * Title: Branch Chance
			 */
			branch_chance?: ChanceInformation
		}
		trunk_decoration?: Decoration
	}
	/**
	 * Configutarion for the mega trunk.
	 */
	mega_trunk?: {
		trunk_width?: TrunkWidth
		/**
		 * Configuration object for the trunk height.
		 * Title: Trunk Height
		 */
		trunk_height?: {
			/**
			 * Min height for the trunk.
			 * Title: Base
			 */
			base?: number
			/**
			 * Intervals used to randomize the trunk height, the value of each interval will create a random number where (0 <= rand < interval)), and will be added to the height.
			 * Title: Intervals
			 */
			intervals?: readonly number[]
			/**
			 * Min height where the canopy can be placed.
			 * Title: Minimum Height For Canopy
			 */
			min_height_for_canopy?: number
		}
		trunk_block?: TrunkBlock
		trunk_decoration?: Decoration
		/**
		 * Configuration object for branches.
		 * Title: Branches
		 */
		branches?: {
			/**
			 * Length for the branch.
			 * Title: Branch Length
			 */
			branch_length?: number
			/**
			 * Slope for the branch, where 0 is horizontal and 1 is vertical.
			 * Title: Branch Slope
			 */
			branch_slope?: number
			/**
			 * Randomized distance between branches.
			 * Title: Branch Interval
			 */
			branch_interval?: IntegerRange
			/**
			 * Altitude at which branches can spawn, relative to the tree height.
			 * Title: Branch Altitude Factor
			 */
			branch_altitude_factor?: {
				/**
				 * Min altitude where branches can spawn.
				 * Title: Min
				 */
				min?: number
				/**
				 * Max altitude where branches can spawn.
				 * Title: Max
				 */
				max?: number
			}
			branch_canopy?: BranchCanopy
		}
	}
	/**
	 * Configutarion for the normal trunk.
	 */
	trunk?: {
		/**
		 * Defines the height of the trunk.
		 * Title: Trunk Height
		 */
		trunk_height?: IntegerRange
		/**
		 * Modifier for the height of the trunk.
		 * Title: Height Modifier
		 */
		height_modifier?: IntegerRange
		/**
		 * Specifies if the trunk can be submerged.
		 * Title: Can Be Submerged
		 */
		can_be_submerged?:
			| {
					/**
					 * Defines the max depth at which the trunk can be submerged.
					 * Title: Max Depth
					 */
					max_depth?: number
			  }
			| boolean
		trunk_block?: TrunkBlock
		trunk_decoration?: Decoration
	}
	/**
	 * Configuration for the poplar trunk.
	 */
	poplar_trunk?: {
		/**
		 * Defines the height of the trunk.
		 * Title: Trunk Height
		 */
		trunk_height?: IntegerRange
		/**
		 * Number of trunk blocks that remain above the branches.
		 * Title: Remaining Trunk Height Above Branches
		 */
		remaining_trunk_height_above_branches?: IntegerRange
		/**
		 * Number of branches placed to support the foliage.
		 * Title: Amount Of Foliage Support Branches
		 */
		amount_of_foliage_support_branches?: IntegerRange
		trunk_block?: TrunkBlock
		/**
		 * Feature that can be used to decorate the trunk.
		 * Title: Log Decoration Feature
		 */
		log_decoration_feature?: FeatureIdentifier
		trunk_decoration?: Decoration
	}
	acacia_canopy?: AcaciaCanopy
	canopy?: Canopy
	cherry_canopy?: CherryCanopy
	fancy_canopy?: FancyCanopy
	mangrove_canopy?: MangroveCanopy
	mega_canopy?: MegaCanopy
	mega_pine_canopy?: MegaPineCanopy
	pine_canopy?: PineCanopy
	roofed_canopy?: RoofedCanopy
	spruce_canopy?: SpruceCanopy
	poplar_canopy?: PoplarCanopy
	random_spread_canopy?: RandomSpreadCanopy
	/**
	 * Configuration for mangrove roots
	 */
	mangrove_roots?: {
		/**
		 * Max width that the roots can occupy. The width increases up to the max width while moving downwards. When a max width is reached, roots will grow vertically
		 * Title: Max Root Width
		 */
		max_root_width?: number
		/**
		 * Max length that the roots can occupy.
		 * Title: Max Root Length
		 */
		max_root_length?: number
		/**
		 * Block used for roots.
		 * Title: Root Block
		 */
		root_block?: BlockReference
		/**
		 * Configuration object for blocks decorating the top of the roots
		 * Title: Above Root
		 */
		above_root?: {
			/**
			 * Probability of creating a block above the root
			 * Title: Above Root Chance
			 */
			above_root_chance?: ChanceInformation
			/**
			 * The block placed on the top of the roots.
			 * Title: Above Root Block
			 */
			above_root_block?: BlockReference
		}
		/**
		 * The block used for muddy roots.
		 * Title: Muddy Root Block
		 */
		muddy_root_block?: BlockReference
		/**
		 * The block used to determine if a muddy root should be placed.
		 * Title: Mud Block
		 */
		mud_block?: BlockReference
		/**
		 * Root offset from the trunk
		 * Title: Y Offset
		 */
		y_offset?: IntegerRange
		/**
		 * List of blocks that a root can grow through.
		 * Title: Roots May Grow Through
		 */
		roots_may_grow_through?: readonly BlockReference[]
		root_decoration?: Decoration
	}
}

/**
 * 'minecraft:underwater_cave_carver_feature' carves a cave through the world in the current chunk, and in every chunk around the current chunk in an 8 radial pattern.This feature will specifically target creating caves only below sea level. This feature will also only work when placed specifically in the pass `pregeneration_pass`.
 * Title: Underwater Cave Carver Feature
 */
export interface UnderwaterCaveCarverFeature {
	description: Description
	/**
	 * Reference to the block to fill the cave with.
	 */
	fill_with?: BlockReference
	/**
	 * How many blocks to increase the cave radius by, from the center point of the cave.
	 */
	width_modifier?: MolangNumber
	/**
	 * The chance to skip doing the carve (1 / value).
	 */
	skip_carve_chance?: number
	/**
	 * The height limit where we attempt to carve
	 */
	height_limit?: number
	/**
	 * The scaling in y
	 */
	y_scale?: Range
	horizontal_radius_multiplier?: Range
	vertical_radius_multiplier?: Range
	floor_level?: Range
	/**
	 * Reference to the block to replace air blocks with.
	 */
	replace_air_with?: BlockReference
}

/**
 * Feature type `minecraft:vegetation_patch_feature` has not yet been documented.
 * Title: Vegetation Patch Feature
 */
export interface VegetationPatchFeature {
	description: Description
	/**
	 * Blocks that can be replaced by the ground blocks on the patch.
	 */
	replaceable_blocks: readonly BlockReference[]
	/**
	 * Block used to create a base for the vegetation patch.
	 */
	ground_block: BlockReference
	/**
	 * Feature that will be placed by the patch.
	 */
	vegetation_feature: FeatureIdentifier
	/**
	 * Determines if a vegetation patch will grow from the ceiling or the floor.
	 */
	surface?: 'floor' | 'ceiling'
	/**
	 * Depth of the base covered by the ground blocks.
	 */
	depth: IntegerRange
	/**
	 * Probability of putting the ground blocks one block deeper. Adds some randomness to the bottom of the patch.
	 */
	extra_deep_block_chance?: number
	/**
	 * Vertical range used to determine a suitable surface position for the patch.
	 */
	vertical_range: number
	/**
	 * Probability of spawning vegetation on the patch. Larger numbers create a denser vegetation patch.
	 */
	vegetation_chance?: number
	/**
	 * Horizontal area that the vegetation patch will cover.
	 */
	horizontal_radius: IntegerRange
	/**
	 * Probability of spawning vegetation on the edge of the patch radius.
	 */
	extra_edge_column_chance?: number
	/**
	 * If true, waterlogs the positions occupied by the ground blocks.
	 */
	waterlogged?: boolean
}

/**
 * 'minecraft:weighted_random_feature' randomly selects and places a feature based on a weight value. Weights are relative, with higher values making selection more likely. Succeeds if: The selected feature is placed. Fails if: The selected feature fails to be placed.
 * Title: Weighted Random Feature
 */
export interface WeightedRandomFeature {
	description: Description
	/**
	 * Collection of weighted features that placement will select from.
	 */
	features: readonly (readonly unknown[])[]
}

/**
 * `minecraft:multi_block_feature` places a multi-block in the world as a biome decoration feature. A multi-block must be defined with the 'minecraft:multi_block' trait.
 * Title: Multi Block Feature
 */
export interface MultiBlockFeature {
	description: Description
	/**
	 * Reference to the multi-block to be placed, must be the first part of a multi-block.
	 */
	places_block: BlockReference
	/**
	 * If true, enforce the block's mayPlace check.
	 */
	enforce_placement_rules?: boolean
	/**
	 * If true, randomizes the block's cardinal orientation.
	 */
	randomize_rotation?: boolean
	/**
	 * A list of blocks that may be replaced during placement. Omit this field to allow any block to be replaced, except other multi-blocks.
	 */
	may_replace?: readonly BlockReference[]
}

/**
 * Feature's description containing the identifier
 * Title: Description
 */
export interface Description {
	/**
	 * The name of this feature in the form `namespace_name:feature_name`. `feature_name` must match the filename.
	 */
	identifier: FeatureIdentifier
}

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

/**
 * The minecraft molang definition that results in a float.
 */
export type MolangNumber = string | number

/**
 * A range of values. May be written as a single number, as a two-element array of the lower and upper bound, or as an object with `range_min` and `range_max`.
 */
export type Range =
	| number
	| [unknown, unknown]
	| {
			/**
			 * The lower bound of the range.
			 * Title: Range Min
			 */
			range_min: number
			/**
			 * The upper bound of the range.
			 * Title: Range Max
			 */
			range_max: number
	  }

/**
 * Molang definition.
 */
export type Molang = string

/**
 * A range of whole numbers. May be written as a single number, as a two-element array of the lower and upper bound, or as an object with `range_min` and `range_max`.
 */
export type IntegerRange =
	| number
	| [unknown, unknown]
	| {
			/**
			 * The lower bound of the range.
			 * Title: Range Min
			 */
			range_min: number
			/**
			 * The upper bound of the range.
			 * Title: Range Max
			 */
			range_max: number
	  }

export type BD_blocks_array = readonly [unknown, unknown][]

/**
 * A minecraft feature identifier.
 */
export type FeatureIdentifier = string

/**
 * Parameters controlling the scatter of a feature: how many positions are generated, how likely the scatter is to run, and where each position lands relative to the input position.
 * Title: Distribution
 */
export interface Distribution {
	/**
	 * Number of scattered positions to generate.
	 */
	iterations: MolangNumber
	scatter_chance?: ScatterChance
	coordinate_eval_order?: CoordinateEvalOrder
	x?: Coordinate
	y?: Coordinate
	z?: Coordinate
}

export type ScatterChance =
	| MolangNumber
	| {
			/**
			 * UNDOCUMENTED.
			 * Title: Numerator
			 */
			numerator?: number
			/**
			 * UNDOCUMENTED.
			 * Title: Denominator
			 */
			denominator?: number
	  }

/**
 * The order in which coordinates will be evaluated. Should be used when a coordinate depends on another. If omitted, defaults to `xzy`.
 */
export type CoordinateEvalOrder = 'xyz' | 'xzy' | 'yxz' | 'yzx' | 'zxy' | 'zyx'

/**
 * A per-coordinate offset from the input position. May be a single value, a Molang expression that resolves to a number, or a random distribution.
 */
export type Coordinate =
	| MolangNumber
	| {
			/**
			 * Type of distribution - uniform random, gaussian (centered in the range), triangle (centered in the range), or grid (either fixed-step or jittered).
			 * Title: Distribution
			 */
			distribution:
				| 'uniform'
				| 'gaussian'
				| 'inverse_gaussian'
				| 'triangle'
				| 'fixed_grid'
				| 'jittered_grid'
			/**
			 * The lower and upper bound as an offset from the input position.
			 * Title: Extent
			 */
			extent: [unknown, unknown]
			/**
			 * When the distribution type is grid, defines the distance between steps along this axis.
			 * Title: Step Size
			 */
			step_size?: number
			/**
			 * When the distribution type is grid, defines the offset along this axis.
			 * Title: Grid Offset
			 */
			grid_offset?: number
	  }

/**
 * Reference to the block to be placed.
 * Title: Weighted Block Reference
 */
export interface WeightedBlockReference {
	/**
	 * Reference to the block to be placed.
	 */
	block: BlockReference
	/**
	 * Random weight of this block. A higher number will increase the probability of this block to be picked during placement.
	 */
	weight: number
}

export type CI_block_side = BlockReference | readonly BlockReference[]

/**
 * The width of the tree trunk.
 */
export type TrunkWidth = IntegerRange

/**
 * The block that forms the tree trunk.
 */
export type TrunkBlock = BlockReference

/**
 * Chance of something happening represented either as a fraction or a percentage.
 */
export type ChanceInformation =
	| {
			/**
			 * UNDOCUMENTED.
			 * Title: Numerator
			 */
			numerator: number
			/**
			 * UNDOCUMENTED.
			 * Title: Denominator
			 */
			denominator: number
	  }
	| number

/**
 * Configuration object for the canopy.
 * Title: Branch Canopy
 */
export interface BranchCanopy {
	acacia_canopy?: AcaciaCanopy
	canopy?: Canopy
	cherry_canopy?: CherryCanopy
	fancy_canopy?: FancyCanopy
	mangrove_canopy?: MangroveCanopy
	mega_canopy?: MegaCanopy
	mega_pine_canopy?: MegaPineCanopy
	pine_canopy?: PineCanopy
	poplar_canopy?: PoplarCanopy
	roofed_canopy?: RoofedCanopy
	spruce_canopy?: SpruceCanopy
	random_spread_canopy?: RandomSpreadCanopy
}

/**
 * Configuration object for the decoration.
 * Title: Decoration
 */
export interface Decoration {
	/**
	 * A list of blocks and a count per block to be placed. This aims to replace decoration_block and num_steps.
	 */
	decoration_blocks_sequence?: readonly {
		/**
		 * The block used for decorating.
		 * Title: Block
		 */
		block: BlockReference
		/**
		 * Number of blocks to place for this entry.
		 * Title: Count
		 */
		count?: IntegerRange
	}[]
	/**
	 * Probability of decorating the trunk.
	 */
	decoration_chance?: ChanceInformation
	/**
	 * The block used for decorating the trunk.
	 */
	decoration_block?: BlockReference
	/**
	 * Number of decoration blocks to place.
	 */
	num_steps?: number
	/**
	 * Directions to spread decoration blocks.
	 */
	step_direction?: 'down' | 'up' | 'out' | 'away'
}

/**
 * Configuration object for the acacia canopy.
 * Title: Acacia Canopy
 */
export interface AcaciaCanopy {
	/**
	 * The size of the canopy.
	 */
	canopy_size?: number
	leaf_block?: LeafBlock
	simplify_canopy?: SimplifyCanopy
}

/**
 * Configuration object for the normal canopy.
 * Title: Canopy
 */
export interface Canopy {
	/**
	 * Canopy position offset relative to the block above the trunk.
	 */
	canopy_offset?: {
		/**
		 * Min canopy position offset.
		 * Title: Min
		 */
		min?: number
		/**
		 * Max canopy position offset.
		 * Title: Max
		 */
		max?: number
	}
	/**
	 * Min width for the canopy.
	 */
	min_width?: number
	/**
	 * Configuration object for the canopy slope.
	 */
	canopy_slope?: {
		/**
		 * The numerator for the slope fraction.
		 * Title: Rise
		 */
		rise?: number
		/**
		 * The denominator for the slope fraction.
		 * Title: Run
		 */
		run?: number
	}
	/**
	 * Determines the chance of creating leaf blocks for every layer of the canopy. Larger numbers create a denser tree.
	 */
	variation_chance?: ChanceInformation | readonly ChanceInformation[]
	leaf_block?: LeafBlock
	/**
	 * Configuration object for the canopy decoration.
	 */
	canopy_decoration?: {
		/**
		 * Probability of decorating the trunk.
		 * Title: Decoration Chance
		 */
		decoration_chance?: ChanceInformation
		/**
		 * The block used for decorating the trunk.
		 * Title: Decoration Block
		 */
		decoration_block?: BlockReference
		/**
		 * Number of decoration blocks to place.
		 * Title: Num Steps
		 */
		num_steps?: IntegerRange
		/**
		 * Directions to spread decoration blocks.
		 * Title: Step Direction
		 */
		step_direction?: 'down' | 'up' | 'out' | 'away'
	}
}

/**
 * Configuration object for the cherry canopy.
 * Title: Cherry Canopy
 */
export interface CherryCanopy {
	leaf_block?: LeafBlock
	/**
	 * Number of layers for the canopy.
	 */
	height?: IntegerRange
	/**
	 * The radius of the canopy.
	 */
	radius?: IntegerRange
	trunk_width?: TrunkWidth
	/**
	 * Probability of the canopy having a hole in the bottom layer.
	 */
	wide_bottom_layer_hole_chance?: ChanceInformation
	/**
	 * Probability of the canopy having a hole in the corner.
	 */
	corner_hole_chance?: ChanceInformation
	/**
	 * Probability of the canopy having hanging leaves
	 */
	hanging_leaves_chance?: ChanceInformation
	/**
	 * Probability of hanging leaves extending further down
	 */
	hanging_leaves_extension_chance?: ChanceInformation
}

/**
 * Configuration object for the fancy canopy.
 * Title: Fancy Canopy
 */
export interface FancyCanopy {
	height?: Height
	radius?: Radius
	leaf_block?: LeafBlock
}

/**
 * Configuration object for the mangrove canopy.
 * Title: Mangrove Canopy
 */
export interface MangroveCanopy {
	/**
	 * Number of layers for the canopy.
	 */
	canopy_height?: IntegerRange
	/**
	 * The radius of the canopy.
	 */
	canopy_radius?: IntegerRange
	/**
	 * Max number of attempts to create leaf blocks.
	 */
	leaf_placement_attempts?: number
	leaf_blocks?: LeafBlocks
	canopy_decoration?: Decoration
	/**
	 * The block to be used as a hanging block.
	 */
	hanging_block?: BlockReference
	/**
	 * Probability of creating a hanging leaf block.
	 */
	hanging_block_placement_chance?: ChanceInformation
}

/**
 * Configuration object for the mega canopy.
 * Title: Mega Canopy
 */
export interface MegaCanopy {
	/**
	 * Number of layers for the canopy.
	 */
	canopy_height?: IntegerRange
	/**
	 * The radius of the canopy.
	 */
	base_radius?: number
	/**
	 * Width of the tree trunk.
	 */
	core_width?: number
	simplify_canopy?: SimplifyCanopy
	leaf_block?: LeafBlock
}

/**
 * Configuration object for the mega pine canopy.
 * Title: Mega Pine Canopy
 */
export interface MegaPineCanopy {
	/**
	 * Number of layers for the canopy.
	 */
	canopy_height?: IntegerRange
	/**
	 * The radius of the canopy.
	 */
	base_radius?: number
	/**
	 * Modifier for the base radius of the canopy.
	 */
	radius_step_modifier?: number
	/**
	 * Width of the tree trunk.
	 */
	core_width?: number
	leaf_block?: LeafBlock
}

/**
 * Configuration object for the pine canopy.
 * Title: Pine Canopy
 */
export interface PineCanopy {
	/**
	 * Number of layers for the canopy.
	 */
	canopy_height?: IntegerRange
	/**
	 * The radius of the canopy.
	 */
	base_radius?: number
	leaf_block?: LeafBlock
}

/**
 * Configuration object for the roofed canopy.
 * Title: Roofed Canopy
 */
export interface RoofedCanopy {
	/**
	 * Roofed canopies feature a base and a top layer, and an extra cap layer on some occasions, this value controls the number of layers in the middle.
	 */
	canopy_height?: number
	/**
	 * Width of the tree trunk.
	 */
	core_width?: number
	/**
	 * Radius used for the base and top layers.
	 */
	outer_radius?: number
	/**
	 * Radius used for the middle layers.
	 */
	inner_radius?: number
	leaf_block?: LeafBlock
}

/**
 * Configuration object for the spruce canopy.
 * Title: Spruce Canopy
 */
export interface SpruceCanopy {
	/**
	 * Min canopy position offset.
	 */
	lower_offset?: IntegerRange
	/**
	 * Max canopy position offset.
	 */
	upper_offset?: IntegerRange
	/**
	 * Max radius of the canopy.
	 */
	max_radius?: IntegerRange
	leaf_block?: LeafBlock
}

/**
 * Configuration object for the poplar canopy.
 * Title: Poplar Canopy
 */
export interface PoplarCanopy {
	leaf_block?: LeafBlock
	/**
	 * The block used for the branches placed within the canopy.
	 */
	branch_block?: BlockReference
	/**
	 * Collection of weighted canopy radii that placement will select from.
	 */
	radius?: readonly {
		/**
		 * The radius of the canopy.
		 * Title: Value
		 */
		value: number
		/**
		 * Weight used in random selection. Value is relative to other weights in the collection.
		 * Title: Weight
		 */
		weight?: number
	}[]
	/**
	 * Number of layers for the canopy.
	 */
	height?: IntegerRange
	/**
	 * Probability of leaving a hole in the side of the canopy.
	 */
	side_hole_chance?: number
	trunk_width?: TrunkWidth
}

/**
 * Configuration object for the random spread canopy.
 * Title: Random Spread Canopy
 */
export interface RandomSpreadCanopy {
	/**
	 * Number of layers for the canopy.
	 */
	canopy_height?: IntegerRange
	/**
	 * The radius of the canopy.
	 */
	canopy_radius?: IntegerRange
	/**
	 * Max number of attempts to create leaf blocks.
	 */
	leaf_placement_attempts?: number
	leaf_blocks?: LeafBlocks
}

/**
 * A minecraft block identifier.
 */
export type BlockIdentifier = string

/**
 * The block thata forms the canopy of the tree.
 */
export type LeafBlock = BlockReference

/**
 * If true the canopy uses a simple pattern.
 */
export type SimplifyCanopy = boolean

/**
 * Number of layers for the canopy.
 */
export type Height = number

/**
 * The radius of the canopy.
 */
export type Radius = number

/**
 * The blocks that form the canopy of the tree, as a collection of weighted block references.
 */
export type LeafBlocks = readonly [unknown, unknown][]
