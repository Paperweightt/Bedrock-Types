// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior/trading/trading.json
/**
 * UNDOCUMENTED.
 * Title: Trading
 */
export interface BehaviorTradingDocument {
	format_version?: FormatVersion
	/**
	 * A collection of tiers.
	 */
	tiers?: readonly {
		trades?: Trades
		/**
		 * Title: Total Experience Required
		 */
		total_exp_required: number
		/**
		 * A collection of groups.
		 * Title: Groups
		 */
		groups: readonly {
			/**
			 * Title: Number To Select
			 */
			num_to_select?: number
			trades?: Trades
		}[]
	}[]
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

export type Trades = readonly {
	/**
	 * Title: Gives
	 */
	gives: readonly (
		| string
		| {
				/**
				 * Title: Item Identifier
				 */
				item?: string
				/**
				 * Title: Quantity
				 */
				quantity?:
					| number
					| {
							/**
							 * Title: Minimum
							 */
							min: number
							/**
							 * Title: Maximum
							 */
							max: number
					  }
				functions?: Functions
				/**
				 * UNDOCUMENTED.
				 * Title: Choice
				 */
				choice?: readonly Item[]
		  }
	)[]
	/**
	 * Title: Wants
	 */
	wants: readonly (
		| string
		| {
				/**
				 * Title: Item Identifier
				 */
				item?: string
				/**
				 * Title: Quantity
				 */
				quantity?:
					| number
					| {
							/**
							 * Title: Minimum
							 */
							min: number
							/**
							 * Title: Maximum
							 */
							max: number
					  }
				/**
				 * UNDOCUMENTED.
				 * Title: Price Multiplier
				 */
				price_multiplier?: number
				functions?: Functions
				/**
				 * UNDOCUMENTED.
				 * Title: Choice
				 */
				choice?: readonly Item[]
		  }
	)[]
	/**
	 * Title: Trader Experience
	 */
	trader_exp?: number
	/**
	 * Title: Maximum Uses
	 */
	max_uses?: number
	/**
	 * Title: Weight
	 */
	weight?: number
	/**
	 * Title: Reward Experience
	 */
	reward_exp?: boolean
}[]

export type Functions = readonly Functions2[]

export type Item =
	| string
	| {
			/**
			 * Title: Item Identifier
			 */
			item?: string
			/**
			 * Title: Price Multiplier
			 */
			price_multiplier?: number
			functions?: Functions
			/**
			 * UNDOCUMENTED.
			 * Title: Biomes
			 */
			biomes?: readonly string[]
			/**
			 * Title: Quantity
			 */
			quantity?:
				| number
				| {
						/**
						 * Title: Minimum
						 */
						min: number
						/**
						 * Title: Maximum
						 */
						max: number
				  }
	  }

/**
 * A minecraft loot table condition.
 * Title: Functions
 */
export interface Functions2 {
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
