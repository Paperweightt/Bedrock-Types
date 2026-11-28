// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior\recipes\recipes.json
/**
 * A recipe is a set of ingredients and a result that can be crafted using a crafting table, furnace, brewing stand, or stonecutter.
 * Title: Recipe
 */
export interface BehaviorRecipesDocument {
	/**
	 * A version that tells minecraft what type of data format can be expected when reading this file.
	 */
	format_version: string
	'minecraft:recipe_furnace'?: FurnaceRecipe
	'minecraft:recipe_brewing_container'?: BrewingRecipe1120
	'minecraft:recipe_brewing_mix'?: BrewingRecipe11202
	'minecraft:recipe_shaped'?: ShapedRecipe
	'minecraft:recipe_shapeless'?: ShapelessRecipe1120
	'minecraft:recipe_smithing_transform'?: SmithingTransformRecipe1120
}

/**
 * Represents a furnace recipe for a furnace.'Input` items will burn and transform into items specified in `output`..
 * Title: Furnace Recipe
 */
export interface FurnaceRecipe {
	description: Definition
	tags?: Tags
	/**
	 * Items used as input for the furnace recipe.
	 */
	input?: string
	/**
	 * Items used as output for the furnace recipe.
	 */
	output?: string
	unlock?: Unlock
}

/**
 * Represents a Potion Brewing Container Recipe..
 * Title: Brewing Recipe 1.12.0
 */
export interface BrewingRecipe1120 {
	description: Definition
	tags?: Tags
	unlock?: Unlock
	/**
	 * Input potion used on the brewing stand.
	 */
	input?: string
	/**
	 * Output potion from mixing the input potion with the reagent on the brewing stand.
	 */
	output?: string
	/**
	 * Item used to mix with the input potion.
	 */
	reagent?: string
}

/**
 * Represents a Potion Brewing Container Recipe..
 * Title: Brewing Recipe 1.12.0
 */
export interface BrewingRecipe11202 {
	description: Definition
	tags?: Tags
	unlock?: Unlock
	/**
	 * Input potion used on the brewing stand.
	 */
	input?: string
	/**
	 * Output potion from mixing the input potion with the reagent on the brewing stand.
	 */
	output?: string
	/**
	 * Item used to mix with the input potion.
	 */
	reagent?: string
}

/**
 * Represents a shaped crafting recipe for a crafting table. The key used in the pattern may be any single character except the `space` character, which is reserved for empty slots in a recipe..
 * Title: Shaped Recipe
 */
export interface ShapedRecipe {
	description: Definition
	tags: Tags
	unlock?: Unlock
	/**
	 * Patten key character mapped to item names.
	 */
	key?: { readonly [key: string]: Item }
	/**
	 * UNDOCUMENTED.
	 */
	group?: string
	/**
	 * Characters that represent a pattern to be defined by keys.
	 */
	pattern?: readonly string[]
	/**
	 * Item used as output for the furnace recipe.
	 */
	priority?: number
	/**
	 * When input items match the pattern then these items are the result.
	 */
	result?: Item | readonly Item[]
	/**
	 * Used to automatically assume a symmetrical recipe should return the same resultUsed to automatically assume a symmetrical recipe should return the same result
	 */
	assume_symmetry?: boolean
}

/**
 * Represents a shapeless crafting recipe..
 * Title: Shapeless Recipe 1.12.0
 */
export interface ShapelessRecipe1120 {
	description: Definition
	tags?: Tags
	unlock?: Unlock
	/**
	 * Items used as input (without a shape) for the recipe.
	 */
	ingredients?: readonly Item[]
	/**
	 * UNDOCUMENTED.
	 */
	group?: string
	/**
	 * Item used as output for the furnace recipe.
	 */
	priority?: number
	/**
	 * When input items match the pattern then these items are the result.
	 */
	result?: Item | readonly Item[]
}

/**
 * Represents a smithing table crafting recipe..
 * Title: Smithing Transform Recipe 1.12.0
 */
export interface SmithingTransformRecipe1120 {
	description: Definition
	tags?: Tags
	unlock?: Unlock
	/**
	 * Item used as base for the smithing recipe.
	 */
	base?: Item | readonly Item[]
	/**
	 * Item used as addition for the smithing recipe.
	 */
	addition?: Item | readonly Item[]
	/**
	 * When input items match the pattern then these items are the result.
	 */
	result?: Item | readonly Item[]
}

/**
 * Recipe definition 1.12.0
 * Title: Definition
 */
export interface Definition {
	/**
	 * UNDOCUMENTED.
	 */
	identifier?: string
}

/**
 * Recipe Tags
 */
export type Tags = readonly string[]

/**
 * Unlock achievement
 */
export type Unlock =
	| {
			/**
			 * The context of the achievement to unlock
			 * Title: Context
			 */
			context: string
	  }
	| readonly D_item[]

/**
 * Recipe item 1.12.0
 */
export type Item =
	| string
	| {
			/**
			 * Title: Item Identifier
			 */
			item: string
			/**
			 * Title: Item Data Value
			 */
			data?: number
			/**
			 * Title: Count
			 */
			count?: number
	  }
	| {
			/**
			 * The item to unlock
			 * Title: Item Tag
			 */
			tag: string
	  }

export type D_item =
	| {
			/**
			 * The item to unlock
			 * Title: Item
			 */
			item: string
			/**
			 * The data of the item to unlock
			 * Title: Data
			 */
			data?: number
	  }
	| {
			/**
			 * The item to unlock
			 * Title: Item Tag
			 */
			tag: string
	  }
