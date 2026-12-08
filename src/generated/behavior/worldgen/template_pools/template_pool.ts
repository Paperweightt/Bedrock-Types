// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior/worldgen/template_pools/template_pool.json
/**
 * Used to pair block rules with Structure Templates and to randomly place Structure Templates using a weighted list.
 * Title: Template Pool
 */
export interface BehaviorWorldgenTemplatePoolsTemplatePoolDocument {
	format_version: FormatVersion
	'minecraft:template_pool': TemplatePool
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * Title: Template Pool
 */
export interface TemplatePool {
	/**
	 * The description of this template pool.
	 */
	description: {
		/**
		 * Identifier of the template pool. This is used by both the start_pool property of the Jigsaw Structure JSON and the Jigsaw Block's Target Pool field.
		 * Title: Identifier
		 */
		identifier: string
	}
	/**
	 * An array of pool elements.
	 */
	elements: readonly TemplatePoolElement[]
	/**
	 * Fallback template pool to use if no element in the pool can be placed successfully.
	 */
	fallback?: string
}

/**
 * A template pool item used to define the element and its weight.
 * Title: Template Pool Element
 */
export interface TemplatePoolElement {
	/**
	 * A grouping of a Structure Template, the Processor List to use when placing the structure, and its weight that determines the likelihood of the element being chosen.
	 */
	element: B_empty_element & B_single_element & B_feature_pool_element
	/**
	 * The weighted probability of choosing the element from the pool. For example, a template pool containing 2 structures with weights of 1 and 3 will have a 25% and 75% chance of being chosen respectively.
	 */
	weight?: number
}

export interface B_empty_element {
	/**
	 *  The type of element.
	 */
	element_type: 'minecraft:empty_pool_element'
}

export interface B_single_element {
	/**
	 *  The type of element.
	 */
	element_type: 'minecraft:single_pool_element'
	/**
	 * The path of the structure file. This path is relative to the behavior pack's "structures" folder.
	 */
	location: string
	/**
	 * The identifier of the processor list to use when placing the structure.
	 */
	processors?: string
	/**
	 * Specifies how structures should be placed relative to the terrain.
	 */
	projection?: 'rigid' | 'terrain_matching'
}

export interface B_feature_pool_element {
	element_type: 'minecraft:feature_pool_element'
	/**
	 * The identifier of the feature to place.
	 */
	feature: string
}
