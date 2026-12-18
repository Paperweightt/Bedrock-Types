// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior/loot_tables/loot_tables.json
/**
 * A minecraft loot table.
 * Title: Loot Table
 */
export interface BehaviorLootTablesDocument {
	format_version?: FormatVersion
	/**
	 * UNDOCUMENTED.
	 */
	pools?: Pools
	/**
	 * UNDOCUMENTED.
	 */
	type?: 'minecraft:chest'
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * A collection of items where the system will choice one or more from.
 */
export type Pools = readonly {
	/**
	 * Determines how many items, will be selected.
	 * Title: Rolls
	 */
	rolls: A
	/**
	 * Whenever this pool item is an item or another table.
	 * Title: Type
	 */
	type?: 'loot_table' | 'item' | 'empty'
	/**
	 * Possible conditions that need to have been met before selecting this item.
	 * Title: Conditions
	 */
	conditions?: readonly Condition[]
	/**
	 * The items specifiation of this pool.
	 * Title: Entries
	 */
	entries?: readonly {
		/**
		 * UNDOCUMENTED.
		 * Title: Type
		 */
		type: 'item' | 'empty' | 'loot_table'
		/**
		 * The amount of the item.
		 * Title: Count
		 */
		count?: number
		/**
		 * An item or loottable.
		 * Title: Name
		 */
		name?: string
		/**
		 * UNDOCUMENTED.
		 * Title: Weight
		 */
		weight?: number
		/**
		 * UNDOCUMENTED.
		 * Title: Functions
		 */
		functions?: readonly Functions[]
		pools?: Pools
		/**
		 * UNDOCUMENTED.
		 * Title: Quality
		 */
		quality?: number
	}[]
	/**
	 * UNDOCUMENTED.
	 * Title: Tiers
	 */
	tiers?: {
		/**
		 * UNDOCUMENTED.
		 * Title: Bonus Chance
		 */
		bonus_chance?: number
		/**
		 * UNDOCUMENTED.
		 * Title: Bonus Rolls
		 */
		bonus_rolls?: number
		/**
		 * UNDOCUMENTED.
		 * Title: Initial Range
		 */
		initial_range?: number
	}
	/**
	 * UNDOCUMENTED.
	 * Title: Bonus Rolls
	 */
	bonus_rolls?: number
}[]

/**
 * An integer value or inclusive range.
 */
export type A =
	| number
	| {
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
 * A minecraft loot table condition.
 * Title: Condition
 */
export interface Condition {
	/**
	 * Allows control of whether the condition's result is used directly or negated
	 */
	operator?: '==' | '!=' | 'not'
}

/**
 * A minecraft loot table condition.
 * Title: Functions
 */
export interface Functions {
	function?:
		| 'carry_over_block_entity_data'
		| 'enchant_book_for_trading'
		| 'enchant_random_gear'
		| 'enchant_randomly'
		| 'enchant_with_levels'
		| 'exploration_map'
		| 'explosion_decay'
		| 'fill_container'
		| 'furnace_smelt'
		| 'looting_enchant'
		| 'random_aux_value'
		| 'random_block_state'
		| 'random_dye'
		| 'set_actor_id'
		| 'set_armor_trim'
		| 'set_banner_details'
		| 'set_book_contents'
		| 'set_count'
		| 'set_damage'
		| 'set_data_from_color_index'
		| 'set_data'
		| 'set_ominous_bottle_amplifier'
		| 'set_lore'
		| 'set_name'
		| 'set_potion'
		| 'set_stew_effect'
		| 'specific_enchants'
		| 'trader_material_type'
		| 'minecraft:carry_over_block_entity_data'
		| 'minecraft:enchant_book_for_trading'
		| 'minecraft:enchant_random_gear'
		| 'minecraft:enchant_randomly'
		| 'minecraft:enchant_with_levels'
		| 'minecraft:exploration_map'
		| 'minecraft:explosion_decay'
		| 'minecraft:fill_container'
		| 'minecraft:furnace_smelt'
		| 'minecraft:looting_enchant'
		| 'minecraft:random_aux_value'
		| 'minecraft:random_block_state'
		| 'minecraft:random_dye'
		| 'minecraft:set_actor_id'
		| 'minecraft:set_armor_trim'
		| 'minecraft:set_banner_details'
		| 'minecraft:set_book_contents'
		| 'minecraft:set_count'
		| 'minecraft:set_damage'
		| 'minecraft:set_data_from_color_index'
		| 'minecraft:set_data'
		| 'minecraft:set_ominous_bottle_amplifier'
		| 'minecraft:set_lore'
		| 'minecraft:set_name'
		| 'minecraft:set_potion'
		| 'minecraft:set_stew_effect'
		| 'minecraft:specific_enchants'
		| 'minecraft:trader_material_type'
	/**
	 * UNDOCUMENTED.
	 */
	add?: boolean
}
