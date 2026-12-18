// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource/block_culling/block_culling.json
/**
 * A resource pack file that helps the system determine how to change the appearance of this block.
 * Title: Block Culling
 */
export interface ResourceBlockCullingDocument {
	format_version?: FormatVersion
	/**
	 * JSON container used for descriptions, especially the identifier for the name of the culled version of the block.
	 */
	'minecraft:block_culling_rules'?: {
		/**
		 * Contains the identifier used by minecraft:geometry block components to refer to this culling data
		 * Title: Description
		 */
		description?: {
			/**
			 * Sets the identifier for this rule's description.
			 * Title: Identifier
			 */
			identifier?: BlockCullingRuleIdentifier
		}
		/**
		 * List of all components used to identify geometry parts used in culling.
		 * Title: Rules
		 */
		rules?: readonly Rule[]
	}
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * The minecraft block culling rule identifier.
 */
export type BlockCullingRuleIdentifier = string

/**
 * The rules that specifies a "geometry_part" and "direction"
 * Title: Rule
 */
export interface Rule {
	/**
	 * Specifies the bone, cube, and face that the block will be culled. The cube and face fields are optional to allow culling a specific face. Omitting these fields will cull the whole bone.
	 */
	geometry_part?: {
		/**
		 * The bone within the geometry part
		 * Title: Bone
		 */
		bone?: string
		/**
		 * The cube within the geometry part
		 * Title: Cube
		 */
		cube?: number
		/**
		 * The face within the geometry part
		 * Title: Face
		 */
		face?: 'up' | 'down' | 'north' | 'south' | 'east' | 'west'
	}
	/**
	 * Whether to cull against a full, opaque block.
	 */
	cull_against_full_and_opaque?: boolean
	/**
	 * It provides more control over which neighbor blocks will trigger a face or part to be culled. - "default" will pass the condition if the neighbor block is full and opaque. All conditions are an extension of "default", meaning a full and opaque neighbor will always be a passing condition, before the extended "same_*" condition is checked. - "same_culling_layer" will pass the condition if the neighbor block shares the same "culling_layer" as the block being occluded, defined in the geometry component. If either of the culling layers being compared is "minecraft:culling_layer.undefined", the condition will never pass. - "same_block" will pass the condition if the neighbor block has the same identifier. - "same_block_permutation" will pass the condition if the neighbor block has the same identifier and is the exact same permutation.
	 */
	condition?: 'same_culling_layer' | 'same_block' | 'same_block_permutation'
	/**
	 * Specifies the direction of the neighbor block to check for culling. This direction rotates with a block's Transform component.
	 */
	direction?: 'up' | 'down' | 'north' | 'south' | 'east' | 'west'
}
