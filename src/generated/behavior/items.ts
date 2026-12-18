// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior/items/items.json
/**
 * Minecraft items
 * Title: Item
 */
export interface BehaviorItemsDocument {
	format_version: FormatVersion
	'minecraft:item': Item
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * An item definition.
 * Title: Item
 */
export interface Item {
	/**
	 * The description for this item.
	 */
	description: {
		/**
		 * The identifier for this item. The name must include a namespace and must not use the Minecraft namespace unless overriding a Vanilla item.
		 * Title: Identifier
		 */
		identifier?: ItemIdentifier
		/**
		 * If this item is experimental, it will only be registered if the world is marked as experimental.
		 * Title: Is Experimental
		 */
		is_experimental?: boolean
		/**
		 * The Creative Category that includes the specified item.
		 * Title: Menu Category
		 */
		menu_category?: {
			/**
			 * A translation string of an existing group in minecraft to group this block/item under
			 * Title: Group
			 */
			group?: string
			category?: Category
			/**
			 * Determines whether or not this item can be used with commands. Commands can use items by default
			 * Title: Is Hidden In Commands
			 */
			is_hidden_in_commands?: boolean
		}
	}
	/**
	 * The components of this item.
	 */
	components?: {
		'minecraft:allow_off_hand'?: AllowOffHand
		'minecraft:block_placer'?: BlockPlacer
		'minecraft:bundle_interaction'?: BundleInteraction
		'minecraft:can_destroy_in_creative'?: CanDestroyInCreative
		'minecraft:compostable'?: Compostable
		'minecraft:cooldown'?: Cooldown
		'minecraft:custom_components'?: CustomComponents
		'minecraft:damage'?: Damage
		'minecraft:damage_absorption'?: DamageAbsorption
		'minecraft:digger'?: Digger
		'minecraft:display_name'?: DisplayName
		'minecraft:durability_sensor'?: DurabilitySensor
		'minecraft:durability'?: Durability
		'minecraft:dyeable'?: Dyeable
		'minecraft:enchantable'?: Enchantable
		'minecraft:entity_placer'?: EntityPlacer
		'minecraft:fire_resistant'?: FireResistant
		'minecraft:food'?: Food
		'minecraft:fuel'?: Fuel
		'minecraft:glint'?: Glint
		'minecraft:hand_equipped'?: HandEquipped
		'minecraft:icon'?: Icon
		'minecraft:interact_button'?: InteractButton
		'minecraft:kinetic_weapon'?: KineticWeapon
		'minecraft:liquid_clipped'?: LiquidClipped
		'minecraft:max_stack_size'?: MaxStackSize
		'minecraft:piercing_weapon'?: PiercingWeapon
		'minecraft:projectile'?: Projectile
		'minecraft:record'?: Record
		'minecraft:rarity'?: Rarity
		'minecraft:repairable'?: Repairable
		'minecraft:shooter'?: Shooter
		'minecraft:should_despawn'?: ShouldDespawn
		'minecraft:stacked_by_data'?: StackedByData
		'minecraft:storage_item'?: StorageItem
		'minecraft:storage_weight_limit'?: StorageWeightLimit
		'minecraft:storage_weight_modifier'?: StorageWeightModifier
		'minecraft:swing_duration'?: SwingDuration
		'minecraft:swing_sounds'?: SwingSounds
		'minecraft:tags'?: Tags
		'minecraft:throwable'?: Throwable
		'minecraft:use_animation'?: UseAnimation
		'minecraft:use_modifiers'?: UseModifiers
		'minecraft:wearable'?: Wearable
	}
}

/**
 * A minecraft item identifier.
 */
export type ItemIdentifier = string

/**
 * Determines which category this block/item will be placed under in the inventory and crafting table container screens.
 */
export type Category = 'construction' | 'equipment' | 'items' | 'nature' | 'none'

/**
 * The allow off hand component determines whether the item can be placed in the off hand slot of the inventory.
 */
export type AllowOffHand =
	| boolean
	| {
			/**
			 * Whether the item can be placed in the off hand slot
			 * Title: Value
			 */
			value: boolean
	  }

/**
 * Planter item component. planter items are items that can be planted.
 * Title: Block Placer
 */
export interface BlockPlacer {
	/**
	 * If true, block placement through this item will be aligned while holding the interaction button down. Defaults to false.
	 */
	aligned_placement?: boolean
	/**
	 * Set the placement block name for the planter item.
	 */
	block: string
	/**
	 * List of block descriptors that contain blocks that this item can be used on. If left empty, all blocks will be allowed.
	 */
	use_on?: readonly AllowedBlock[]
	/**
	 * Allows you to specify that this item should replace the default item created for the data-driven block it places.
	 */
	replace_block_item?: boolean
}

/**
 * Adds bundle-specific interactions and tooltip to the item.
 * Title: Bundle Interaction
 */
export interface BundleInteraction {
	/**
	 * The maximum number of slots in the bundle viewable by the plater. Can be from 1 to 64. Default is 12.
	 */
	num_viewable_slots?: number
}

/**
 * The can destroy in creative component determines if the item will break blocks in creative when swinging.
 */
export type CanDestroyInCreative =
	| boolean
	| {
			/**
			 * Whether the item can destroy blocks while in creative
			 * Title: Value
			 */
			value: boolean
	  }

/**
 * Allows items to be compostable in the composter block.
 * Title: Compostable
 */
export interface Compostable {
	/**
	 * The chance of this item generating a compost layer when supplied to the composter block.
	 */
	composting_chance?: number
}

/**
 * Cool down time for a component. After you use an item it becomes unusable for the duration specified by the `cool down time` setting in this component.
 * Title: Cooldown
 */
export interface Cooldown {
	/**
	 * The type of cool down for this item.
	 */
	category: string
	/**
	 * The duration of time this item will spend cooling down before becoming usable again.
	 */
	duration: number
	/**
	 * Defines the action the cooldown applies to, in a mutually exclusive way, so cooldowns for one action type do not affect the other
	 */
	type?: 'use' | 'attack'
}

/**
 * Used to register custom components.
 */
export type CustomComponents = readonly string[]

/**
 * The damage component determines how much extra damage the item does on attack.
 */
export type Damage =
	| number
	| {
			/**
			 * How much extra damage the item does, must be a positive number.
			 * Title: Value
			 */
			value: number
	  }

/**
 * It allows an item to absorb damage that would otherwise be dealt to its wearer. For this to happen, the item needs to be equipped in an armor slot. The absorbed damage reduces the item's durability, with any excess damage being ignored. Because of this, the item also needs a `minecraft:durability` component.
 * Title: Damage Absorption
 */
export interface DamageAbsorption {
	/**
	 * List of damage causes that can be absorbed by the item. By default, no damage cause is absorbed.
	 */
	absorbable_causes: readonly EntityDamageSource[]
}

/**
 * Digger item. Component put on items that dig.
 * Title: Digger
 */
export interface Digger {
	/**
	 * Toggles if the item will be used efficiently.
	 */
	use_efficiency?: boolean
	/**
	 * Destroy speed per block.
	 */
	destroy_speeds: readonly {
		/**
		 * Title: Speed
		 */
		speed?: number
		/**
		 * Title: Block
		 */
		block?:
			| string
			| {
					/**
					 * The block tags.
					 * Title: Block Tags
					 */
					tags?: string
			  }
	}[]
}

/**
 * Display Name item component. Display Names display the name of an item.
 * Title: Display Name
 */
export interface DisplayName {
	/**
	 * Set the display name for an item.
	 */
	value: string
}

/**
 * Defines both the durability threshold, and the effects emitted when that threshold is met.
 * Title: Durability Sensor
 */
export interface DurabilitySensor {
	/**
	 * The effects are emitted when the item durability value is less than or equal to this value.
	 */
	durability?: number
	/**
	 * Particle effect to emit when the threshold is met.
	 */
	particle_type?: string
	/**
	 * Sound effect to emit when the threshold is met.
	 */
	sound_event?: SoundEvent
}

/**
 * Durability item component: how much damage can this item take before breaking.
 * Title: Durability
 */
export interface Durability {
	/**
	 * Damage chance.
	 */
	damage_chance?: {
		/**
		 * The minimum.
		 * Title: Min
		 */
		min: number
		/**
		 * The maximum.
		 * Title: Max
		 */
		max: number
	}
	/**
	 * Maximum durability is the amount of damage that this item can take before breaking.
	 */
	max_durability: number
}

/**
 * Enables custom items to be dyed in cauldrons.
 * Title: Dyeable
 */
export interface Dyeable {
	/**
	 * Color to use by default. If you do not want a default color you can leave the "default_color" off and the texture will be the same as if you did not have the component until it is dyed.
	 */
	default_color?: string | readonly unknown[]
}

/**
 * The enchantable component determines what enchantments can be applied to the item.
 * Title: Enchantable
 */
export interface Enchantable {
	/**
	 * The slot type to be used to determine which enchantment types this item can be enchanted with.
	 */
	slot:
		| 'all'
		| 'armor_feet'
		| 'armor_head'
		| 'armor_legs'
		| 'armor_torso'
		| 'axe'
		| 'bow'
		| 'carrot_stick'
		| 'cosmetic_head'
		| 'crossbow'
		| 'elytra'
		| 'fishing_rod'
		| 'flintsteel'
		| 'g_armor'
		| 'g_digging'
		| 'g_tool'
		| 'hoe'
		| 'melee_spear'
		| 'none'
		| 'pickaxe'
		| 'shears'
		| 'shield'
		| 'shovel'
		| 'spear'
		| 'sword'
	/**
	 * The enchantability of the item.
	 */
	value?: number
}

/**
 * Entity placer item component. You can specifiy allowed blocks that the item is restricted to.
 * Title: Entity Placer
 */
export interface EntityPlacer {
	/**
	 * The entity to be placed in the world.
	 */
	entity: string
	/**
	 * List of block descriptors that contain blocks that this item can be dispensed on. If left empty, all blocks will be allowed.
	 */
	dispense_on?: readonly BlockReference[]
	/**
	 * List of block descriptors that contain blocks that this item can be used on. If left empty, all blocks will be allowed.
	 */
	use_on?: readonly BlockReference[]
}

/**
 * Determines whether an item is immune to burning when dropped in fire or lava
 * Title: Fire Resistant
 */
export interface FireResistant {
	value?: boolean
}

/**
 * When an item has a food component, it becomes edible to the player.
 * Title: Food
 */
export interface Food {
	/**
	 * If true you can always eat this item (even when not hungry), defaults to false.
	 */
	can_always_eat?: boolean
	/**
	 * How much nutrition does this food item give the player when eaten.
	 */
	nutrition?: number
	/**
	 * Saturation Modifier is used in this formula: (nutrition * saturation_modifier * 2) when appling the saturation buff. Which happens when you eat the item.
	 */
	saturation_modifier?: number
	/**
	 * When used, convert the *this* item to the one specified by `using_converts_to`.
	 */
	using_converts_to?: string
}

/**
 * Fuel component. Allows this item to be used as fuel in a furnace to `cook` other items.
 * Title: Fuel
 */
export interface Fuel {
	/**
	 * How long in seconds will this fuel cook items for.
	 */
	duration: number
}

/**
 * The glint component determines whether the item has the enchanted glint render effect on it
 */
export type Glint =
	| boolean
	| {
			/**
			 * Whether the item has the glint effect.
			 * Title: Value
			 */
			value: boolean
	  }

/**
 * This component determines if an item is rendered like a tool while in hand.
 */
export type HandEquipped =
	| boolean
	| {
			/**
			 * If the item is rendered like a tool while in hand.
			 * Title: Value
			 */
			value: boolean
	  }

/**
 * The icon item componenent determines the icon to represent the item in the UI and elsewhere.
 */
export type Icon =
	| string
	| {
			/**
			 * Contains key-value pairs of textures used by the item
			 * Title: Textures
			 */
			textures: {
				/**
				 * The key from the resource_pack/textures/item_texture.json `texture_data` object associated with the texture file Example: blaze_powder.
				 * Title: Default Texture
				 */
				default: string
			}
	  }

/**
 * A boolean or string that determines if the interact button is shown in touch controls, and what text is displayed on the button. When set to 'true', the default 'Use Item' text will be used.
 */
export type InteractButton = unknown

/**
 * Allows an item to deal kinetic damage and its effects. This happens every tick while in use, in a straight line along the user's view vector, with damage computed based on both the user's and the target's velocity projected onto the view vector (via a dot product). The more the user and target move toward each other, and the more this movement is aligned with the user's view vector, the higher the damage. After "damage_multiplier" and "damage_modifier" are applied, the resulting damage is floored to the nearest lower integer.
 * Title: Kinetic Weapon
 */
export interface KineticWeapon {
	/**
	 * Defines the reach used when the user is in Creative Mode. Defaults to "reach" if unspecified.
	 */
	creative_reach?: DC_range
	/**
	 * Conditions that need to be satisfied for damage to be applied. If not specified, damage is not applied.
	 */
	damage_conditions?: Conditions
	/**
	 * Value added to the the scaled dot product (after applying "damage_multiplier").
	 */
	damage_modifier?: number
	/**
	 * Value multiplied to sum of the dot products of the user and target's velocity vectors projected onto the view vector.
	 */
	damage_multiplier?: number
	/**
	 * Time, in ticks, after which kinetic damage and its effects start being applied.
	 */
	delay?: number
	/**
	 * Conditions that need to be satisfied for riders to be dismounted. If not specified, riders cannot be dismounted.
	 */
	dismount_conditions?: Conditions
	/**
	 * Added tolerance to the view vector raycast for detecting entity collisions.
	 */
	hitbox_margin?: number
	/**
	 * Conditions that need to be satisfied for knockback to be applied. If not specified, knockback is not applied.
	 */
	knockback_conditions?: Conditions
	/**
	 * Defines the range (in blocks) along the user's view vector where entities can be hit. Only targets within this distance are considered. Block collisions between the user and target block damage and its effects.
	 */
	reach?: DC_range
}

/**
 * The liquid clipped component determines whether the item interacts with liquid blocks on use.
 */
export type LiquidClipped =
	| boolean
	| {
			/**
			 * Whether the item interacts with liquid blocks on use.
			 * Title: Value
			 */
			value: boolean
	  }

/**
 * The max stack size component determines how many of the item can be stacked together.
 */
export type MaxStackSize =
	| number
	| {
			/**
			 * How many of the item that can be stacked.
			 * Title: Value
			 */
			value: number
	  }

/**
 * Allows an item to deal damage to all entities detected in a straight line along the user's view vector. Items with this component cannot destroy blocks, as the attack action always takes priority, regardless of what the user is looking at.
 * Title: Piercing Weapon
 */
export interface PiercingWeapon {
	/**
	 * Defines the reach used when the user is in Creative Mode. Defaults to "reach" if unspecified.
	 */
	creative_reach?: DF_range
	/**
	 * Added tolerance to the view vector raycast for detecting entity collisions.
	 */
	hitbox_margin?: number
	/**
	 * Defines the range (in blocks) along the user's view vector where entities can be hit. Only targets within this distance are considered. Block collisions between the user and target block damage and its effects.
	 */
	reach?: DF_range
}

/**
 * Compels the item shoot, like an arrow.  Pair with minecraft:shooter for dispensers or as ammunition.  Pair with minecraft:throwable to set the entity spawned.
 * Title: Projectile
 */
export interface Projectile {
	/**
	 * Specifies the minimum launch power a player must reach for the projectile to critically hit. Negative values disable critical hits.
	 */
	minimum_critical_power?: number
	/**
	 * The entity to be fired as a projectile.
	 */
	projectile_entity: string
}

/**
 * Used by record items to play music.
 * Title: Record
 */
export interface Record {
	/**
	 * Signal strength for comparator blocks to use, from 1 - 13
	 */
	comparator_signal?: number
	/**
	 * Duration of sound event in seconds, float value.
	 */
	duration?: number
	/**
	 * Sound event type: 13, cat, blocks, chirp, far, mall, mellohi, stal, strad, ward, 11, wait, pigstep, otherside, 5, relic.
	 */
	sound_event: string
}

/**
 * Specifies the base rarity and subsequently color of the item name when the player hovers the cursor over the item.
 */
export type Rarity =
	| DI_rarities
	| {
			/**
			 * Sets the base rarity of the item. The rarity of an item automatically increases when enchanted, either to Rare when the base rarity is Common or Uncommon, or Epic when the base rarity is Rare.
			 */
			value?: DI_rarities
	  }

/**
 * Repairable item component: how much damage can this item repair, what items can repair it.
 * Title: Repairable
 */
export interface Repairable {
	/**
	 * Repair item entries.
	 */
	repair_items?: readonly {
		/**
		 * Items that can be used to repeair it
		 * Title: Items
		 */
		items?: readonly EA[]
		/**
		 * Amount that can be repaired
		 * Title: Repair Amount
		 */
		repair_amount?: MolangNumber
	}[]
}

/**
 * Shooter Item Component.
 * Title: Shooter
 */
export interface Shooter {
	/**
	 * Ammunition.
	 */
	ammunition?: readonly {
		/**
		 * Item identifier
		 * Title: Item
		 */
		item?: string
		/**
		 * If ammo can be in offhand
		 * Title: Use Offhand
		 */
		use_offhand?: boolean
		/**
		 * If ammo can be stored in the inventory
		 * Title: Search Inventory
		 */
		search_inventory?: boolean
		/**
		 * If it needs ammo to be used in creative
		 * Title: Use In Creative
		 */
		use_in_creative?: boolean
	}[]
	/**
	 * Charge on draw? Default is set to false.
	 */
	charge_on_draw?: boolean
	/**
	 * Draw Duration. Default is set to 0.
	 */
	max_draw_duration?: number
	/**
	 * Scale power by draw duration? Default is set to false.
	 */
	scale_power_by_draw_duration?: boolean
}

/**
 * Should despawn component determines if the item should eventually despawn while floating in the world
 */
export type ShouldDespawn =
	| boolean
	| {
			/**
			 * Whether the item should eventually despawn while floating in the world
			 * Title: Value
			 */
			value: boolean
	  }

/**
 * The stacked by data component determines if the same item with different aux values can stack.
 */
export type StackedByData =
	| boolean
	| {
			/**
			 * Also defines whether the item actors can merge while floating in the world.
			 * Title: Value
			 */
			value: boolean
	  }

/**
 * Storage Items can be used by other components to store other items within this item.
 * Title: Storage Item
 */
export interface StorageItem {
	/**
	 * Determines whether another Storage Item is allowed inside of this item. Default is true.
	 */
	allow_nested_storage_items?: boolean
	/**
	 * List of items that are exclusively allowed in this Storage Item. If empty all items are allowed.
	 */
	allowed_items?: readonly string[]
	/**
	 * List of items that are not allowed in this Storage Item.
	 */
	banned_items?: readonly string[]
	/**
	 * The maximum number of different item stacks. Maximum is 64. Default is 64.
	 */
	max_slots?: number
}

/**
 * Specifies the maximum weight limit that a storage item can hold
 * Title: Storage Weight Limit
 */
export interface StorageWeightLimit {
	/**
	 * The maximum allowed weight of the sum of all contained items.
	 */
	max_weight_limit?: number
}

/**
 * Specifies the maximum weight limit that a storage item can hold.
 * Title: Storage Weight Modifier
 */
export interface StorageWeightModifier {
	/**
	 * The weight of this item when inside another Storage Item. 0 means item is not allowed in another Storage Item.
	 */
	weight_in_storage_item?: number
}

/**
 * Duration, in seconds, of the item's swing animation played when mining or attacking. Affects visuals only and does not impact attack frequency or other gameplay mechanics.
 * Title: Swing Duration
 */
export interface SwingDuration {
	/**
	 * Duration, in seconds, of the item's swing animation played when mining or attacking. Affects visuals only and does not impact attack frequency or other gameplay mechanics.
	 */
	value?: number
}

/**
 * Overrides the swing sounds emitted by the user.
 * Title: Swing Sounds
 */
export interface SwingSounds {
	/**
	 * Sound played when an attack hits and deals critical damage.
	 */
	attack_critical_hit?: string
	/**
	 * Sound played when an attack hits.
	 */
	attack_hit?: string
	/**
	 * Sound played when an attack misses or deals no damage due to invulnerability.
	 */
	attack_miss?: string
}

/**
 * The tags component determines which tags an item has on it.
 * Title: Tags
 */
export interface Tags {
	/**
	 * An array that can contain multiple item tags.
	 */
	tags: readonly (
		| 'minecraft:arrow'
		| 'minecraft:banner'
		| 'minecraft:boat'
		| 'minecraft:boats'
		| 'minecraft:bookshelf_books'
		| 'minecraft:chainmail_tier'
		| 'minecraft:coals'
		| 'minecraft:crimson_stems'
		| 'minecraft:decorated_pot_sherds'
		| 'minecraft:diamond_tier'
		| 'minecraft:digger'
		| 'minecraft:door'
		| 'minecraft:golden_tier'
		| 'minecraft:hanging_actor'
		| 'minecraft:hanging_sign'
		| 'minecraft:horse_armor'
		| 'minecraft:iron_tier'
		| 'minecraft:is_armor'
		| 'minecraft:is_axe'
		| 'minecraft:is_cooked'
		| 'minecraft:is_fish'
		| 'minecraft:is_food'
		| 'minecraft:is_hoe'
		| 'minecraft:is_meat'
		| 'minecraft:is_minecart'
		| 'minecraft:is_pickaxe'
		| 'minecraft:is_shovel'
		| 'minecraft:is_sword'
		| 'minecraft:is_tool'
		| 'minecraft:is_trident'
		| 'minecraft:leather_tier'
		| 'minecraft:lectern_books'
		| 'minecraft:logs'
		| 'minecraft:logs_that_burn'
		| 'minecraft:mangrove_logs'
		| 'minecraft:music_disc'
		| 'minecraft:netherite_tier'
		| 'minecraft:planks'
		| 'minecraft:sand'
		| 'minecraft:sign'
		| 'minecraft:soul_fire_base_blocks'
		| 'minecraft:spawn_egg'
		| 'minecraft:stone_bricks'
		| 'minecraft:stone_crafting_materials'
		| 'minecraft:stone_tier'
		| 'minecraft:stone_tool_materials'
		| 'minecraft:sulfur_cube_archetype_bouncy'
		| 'minecraft:sulfur_cube_archetype_cold'
		| 'minecraft:sulfur_cube_archetype_regular'
		| 'minecraft:sulfur_cube_archetype_slow_flat'
		| 'minecraft:sulfur_cube_archetype_fast_flat'
		| 'minecraft:sulfur_cube_archetype_light'
		| 'minecraft:sulfur_cube_archetype_fast_sliding'
		| 'minecraft:sulfur_cube_archetype_slow_sliding'
		| 'minecraft:sulfur_cube_archetype_sticky'
		| 'minecraft:sulfur_cube_archetype_high_resistance'
		| 'minecraft:transform_materials'
		| 'minecraft:transform_templates'
		| 'minecraft:transformable_items'
		| 'minecraft:trim_templates'
		| 'minecraft:trimmable_armors'
		| 'minecraft:vibration_damper'
		| 'minecraft:warped_stems'
		| 'minecraft:wooden_slabs'
		| 'minecraft:wooden_tier'
		| 'minecraft:wool'
		| string
	)[]
}

/**
 * Throwable item component. Throwable items, such as a snowball.
 * Title: Throwable
 */
export interface Throwable {
	/**
	 * Whether the item should use the swing animation when thrown. Default is set to false.
	 */
	do_swing_animation?: boolean
	/**
	 * The scale at which the power of the throw increases. Default is set to 1.0.
	 */
	launch_power_scale?: number
	/**
	 * The maximum duration to draw a throwable item. Default is set to 0.0.
	 */
	max_draw_duration?: number
	/**
	 * The minimum duration to draw a throwable item. Default is set to 0.0.
	 */
	min_draw_duration?: number
	/**
	 * The maximum power to launch the throwable item. Default is set to 1.0.
	 */
	max_launch_power?: number
	/**
	 * Whether or not the power of the throw increases with duration charged. Default is set to false.
	 */
	scale_power_by_draw_duration?: boolean
}

/**
 * This component determines which animation plays when using the item.
 */
export type UseAnimation =
	| FC_animation
	| {
			/**
			 * Which animation to play when using the item.
			 * Title: Value
			 */
			value: FC_animation
	  }

/**
 * How long to use before item is done being used.
 * Title: Use Modifiers
 */
export interface UseModifiers {
	/**
	 * Modifier value to scale the players movement speed when item is in use.
	 */
	movement_modifier?: number
	/**
	 * How long the item takes to use in seconds.
	 */
	use_duration: number
	/**
	 * Whether vibrations are emitted when the item starts or stops being used.
	 */
	emit_vibrations?: boolean
	/**
	 * Sound played when the item starts being used.
	 */
	start_sound?: string
	/**
	 * Controls how using the item triggers start using behavior. "if_first" only starts if no other component has started using yet; "always" always restarts using. Defaults to "if_first".
	 */
	start_using?: 'if_first' | 'always'
}

/**
 * Wearable item component.
 * Title: Wearable
 */
export interface Wearable {
	/**
	 * How much protection does the armor item have.
	 */
	protection?: number
	/**
	 * Sets if the item can be dropped by a dispenser block
	 */
	dispensable?: boolean
	/**
	 * Which equipment slot the item can fit in
	 */
	slot?:
		| 'none'
		| 'slot.weapon.mainhand'
		| 'slot.weapon.offhand'
		| 'slot.armor.head'
		| 'slot.armor.chest'
		| 'slot.armor.legs'
		| 'slot.armor.feet'
		| 'slot.hotbar'
		| 'slot.inventory'
		| 'slot.enderchest'
		| 'slot.saddle'
		| 'slot.armor'
		| 'slot.chest'
		| 'slot.equippable'
	/**
	 * Defines whether Players are hidden on the Locator Bar and Locator Maps when eqipped in the appropriate wearable slot
	 */
	hides_player_location?: boolean
}

/**
 * A block descriptor that allows to be placed.
 * Title: Allowed Block
 */
export interface AllowedBlock {
	/**
	 * Tags.
	 */
	tags?: Molang
}

/**
 * The types of damage an entity can receive.
 */
export type EntityDamageSource =
	| 'all'
	| 'anvil'
	| 'block_explosion'
	| 'campfire'
	| 'charging'
	| 'contact'
	| 'drowning'
	| 'entity_attack'
	| 'entity_explosion'
	| 'fall'
	| 'falling_block'
	| 'fire'
	| 'fire_tick'
	| 'fireworks'
	| 'fly_into_wall'
	| 'freezing'
	| 'lava'
	| 'lightning'
	| 'magic'
	| 'magma'
	| 'none'
	| 'override'
	| 'piston'
	| 'projectile'
	| 'ram_attack'
	| 'self_destruct'
	| 'sonic_boom'
	| 'soul_campfire'
	| 'stalactite'
	| 'stalagmite'
	| 'starve'
	| 'suffocation'
	| 'temperature'
	| 'thorns'
	| 'void'
	| 'wither'

/**
 * Reference to a sound definition in "sound_definitions.json".
 */
export type SoundEvent = string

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

export interface DC_range {
	max?: number
	min?: number
}

/**
 * Conditions that need to be satisfied for a specific effect of a kinetic weapon to be applied.
 * Title: Conditions
 */
export interface Conditions {
	/**
	 * Time, in ticks, during which the effect can be applied after "delay" elapses. If negative, the effect is applied indefinitely.
	 */
	max_duration?: number
	/**
	 * Minimum relative speed of the user with respect to the target (projected onto the view vector via a dot product) required for the effect to be applied.
	 */
	min_relative_speed?: number
	/**
	 * Minimum user's speed (projected onto the view vector via a dot product) required for the effect to be applied.
	 */
	min_speed?: number
}

export interface DF_range {
	max?: number
	min?: number
}

export type DI_rarities = 'common' | 'uncommon' | 'rare' | 'epic'

export type EA =
	| ItemIdentifier
	| ItemDescriptor
	| {
			item?: ItemIdentifier | ItemDescriptor
	  }

/**
 * The minecraft molang definition that results in a float.
 */
export type MolangNumber = string | number

export type FC_animation =
	| 'bow'
	| 'brush'
	| 'camera'
	| 'crossbow'
	| 'drink'
	| 'eat'
	| 'none'
	| 'spear'
	| 'spyglass'

/**
 * Molang definition.
 */
export type Molang = string

/**
 * A minecraft block identifier.
 */
export type BlockIdentifier = string

/**
 * An object that describes an item.
 * Title: Item Descriptor
 */
export interface ItemDescriptor {
	item?: ItemIdentifier | ItemDescriptor
	/**
	 * [UNDOCUMENTED] A Molang expression ran against item or block to match.
	 */
	tags?: Molang
	/**
	 * [UNDOCUMENTED] A tag to lookup item or block by.
	 */
	item_tag?: string
}
