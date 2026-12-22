// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior/worldgen/jigsaw_structures/jigsaw.json
/**
 * A Jigsaw Structure is a group of Structure Templates that make up a larger structure. Jigsaw Structures are placed during world generation.
 * Title: Jigsaw
 */
export interface BehaviorWorldgenJigsawStructuresJigsawDocument {
	format_version: FormatVersion
	'minecraft:jigsaw': Jigsaw
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * Title: Jigsaw
 */
export interface Jigsaw {
	/**
	 * Specifies the biomes in which the Jigsaw Structure can generate.
	 */
	biome_filters?: Filters
	/**
	 * The description of this jigsaw.
	 */
	description: {
		/**
		 * Identifier of the Jigsaw Structure. This is used with commands such as /locate, as well as within Structure Set definitions to specify which Jigsaw Structures are included in a given set.
		 * Title: Identifier
		 */
		identifier: string
	}
	/**
	 * Heightmap used to calculate the relative start height. For example, a heightmap_projection of ocean_floor and a start_height of 10 means the Jigsaw Structure will begin generating 10 blocks above the ocean floor.
	 */
	heightmap_projection?: 'ocean_floor' | 'world_surface' | 'none'
	/**
	 *  The maximum recursion depth for Jigsaw Structure Generation. For example, a Jigsaw Structure that builds a road with a max_depth of 5 will only have paths that are a maximum of 5 structures templates in length in any given direction from the origin.
	 */
	max_depth: number
	/**
	 * Height at which the Jigsaw Structure's start_pool should begin.
	 */
	start_height: HeightProvider
	/**
	 * The first Template Pool to use when generating the Jigsaw Structure.
	 */
	start_pool: string
	/**
	 * The name of the Jigsaw Block from the start_pool to be placed first.
	 */
	start_jigsaw_name?: string
	/**
	 * The max distance from the jigsaw pieces to the structure start.
	 */
	max_distance_from_center?: number
	/**
	 * Name of callback used after this structure is placed in the world
	 */
	on_placed?: string
	/**
	 * Pool Aliases are used to determine which Template Pool can be a substitute.
	 */
	pool_aliases?: readonly BBA[]
	dimension_padding?:
		| number
		| {
				/**
				 * Distance in blocks from the top of the dimension that may not be used by the Jigsaw Structure.
				 * Title: Top
				 */
				top?: number
				/**
				 * Distance in blocks from the bottom of the dimension that may not be used by the Jigsaw Structure.
				 * Title: Bottom
				 */
				bottom?: number
		  }
	/**
	 * Specifies the world generation phase in which the structure is generated. This is used as a grouping concept to keep similar world-generation features generally bundled together.
	 */
	step:
		| 'fluid_springs'
		| 'lakes'
		| 'local_modifications'
		| 'raw_generation'
		| 'strongholds'
		| 'surface_structures'
		| 'top_layer_modification'
		| 'underground_decoration'
		| 'underground_ores'
		| 'underground_structures'
		| 'vegetal_decoration'
	/**
	 * How the terrain should adapt relative to the generated Jigsaw Structure.
	 */
	terrain_adaptation?: 'beard_box' | 'beard_thin' | 'bury' | 'encapsulate' | 'none'
	/**
	 * How to handle waterloggable blocks overlapping with existing liquid.
	 */
	liquid_settings?: 'apply_waterlogging' | 'ignore_waterlogging'
}

export type Filters = C_groups_spec

/**
 * The type of the the height provider. These values determine the format of the start_height JSON Object.
 * Title: Height Provider
 */
export interface HeightProvider {
	type?: 'constant' | 'uniform'
}

export type BBA = PoolAlias

export type C_groups_spec = readonly C_groups_spec[] | C_filters_spec

/**
 * Used to rewire jigsaw pool connections by redirecting pool references in an individual structure. Done by specifying aliases for Template Pools. This can allow for themes across a full structure.
 * Title: Pool Alias
 */
export interface PoolAlias {
	type?: 'direct' | 'random' | 'random_group'
}

export type C_filters_spec =
	| {
			/**
			 * All tests in an `all_of` group must pass in order for the group to pass.
			 * Title: All Of
			 */
			all_of?: C_groups_spec
			/**
			 * One or more tests in an `any_of` group must pass in order for the group to pass.
			 * Title: Any Of
			 */
			any_of?: C_groups_spec
			/**
			 * All tests in a `none_of` group must fail in order for the group to pass.
			 * Title: None Of
			 */
			none_of?: C_groups_spec
	  }
	| (ActorHealth &
			AllSlotsEmpty &
			AnySlotsEmpty &
			BoolProperty &
			ClockTime &
			DistanceToNearestPlayer &
			EnumProperty &
			FloatProperty &
			HasAbility &
			HasBiomeTag &
			HasComponent &
			HasContainerOpen &
			HasDamage &
			HasEquipment &
			HasEquipmentTag &
			HasEquipmentTag2 &
			HasDamagedEquipment &
			HasMobEffect &
			HasEquipment2 &
			HasProperty &
			HasRangedWeapon &
			HasSameEquipmentInSlotAs &
			HasSilkTouch &
			HasTag &
			HasTarget &
			HasTradeSupply &
			HomeDistance &
			HourlyClockTime &
			InBlock &
			InCaravan &
			InClouds &
			InContactWithWater &
			InLava &
			InNether &
			InOverworld &
			InWaterOrRain &
			InWater &
			InactivityTimer &
			IntProperty &
			IsAltitude &
			IsAvoidingMobs &
			IsBiome &
			IsBlock &
			IsBoundToCreakingHeart &
			IsBrightness &
			IsClimbing &
			IsColor &
			IsControllingPassengerFamily &
			IsDaytime &
			IsDifficulty &
			IsFamily &
			IsGameRule &
			IsHumid &
			IsImmobile &
			IsInVillage &
			IsLeashedTo &
			IsLeashed &
			IsMarkVariant &
			InNether2 &
			IsMoving &
			IsMoving &
			IsOwner &
			IsPersistent &
			IsRidingSelf &
			IsRiding &
			IsSkinId &
			IsSleeping &
			IsSneakHeld &
			IsSneaking &
			IsSnowCovered &
			IsSprinting &
			IsTamed &
			IsSitting &
			IsTarget &
			IsTarget2 &
			IsTemperatureValue &
			IsUnderground &
			IsUnderwater &
			IsVariant &
			IsVehicleFamily &
			IsVisible &
			IsWaterlogged &
			LightLevel &
			MoonIntensity &
			MoonPhase &
			OnGround &
			OnLadder &
			RandomChance &
			RedstoneStrengthAtPosition &
			RiderCount &
			Speed &
			SurfaceMob &
			TakingFireDamage &
			TargetDistance &
			OwnerDistance &
			Trusts &
			WeatherAtPosition &
			Weather &
			YRotation &
			unknown)

/**
 * Tests the health of the subject.
 * Title: Actor Health
 */
export interface ActorHealth {
	/**
	 * Tests the health of the subject.
	 */
	test?: string
	/**
	 * (Optional) The comparison to apply with `value`.
	 */
	operator?: Operator
	/**
	 * (Optional) The subject of this filter test.
	 */
	subject?: Subject
	/**
	 * (Required) A integer value.
	 */
	value: number
}

/**
 * Returns true when the designated equipment location for the subject entity is completely empty.
 * Title: All Slots Empty
 */
export interface AllSlotsEmpty {
	/**
	 * Returns true when the designated equipment location for the subject entity is completely empty.
	 */
	test?: string
	/**
	 * (Optional) The comparison to apply with `value`.
	 */
	operator?: Operator
	/**
	 * (Optional) The subject of this filter test.
	 */
	subject?: Subject
	/**
	 * The equipment location to test.
	 */
	value: EquipmentLocation
}

/**
 * Returns true when the designated equipment location for the subject entity has any empty slot.
 * Title: Any Slots Empty
 */
export interface AnySlotsEmpty {
	/**
	 * Returns true when the designated equipment location for the subject entity has any empty slot.
	 */
	test?: string
	/**
	 * (Optional) The comparison to apply with `value`.
	 */
	operator?: Operator
	/**
	 * (Optional) The subject of this filter test.
	 */
	subject?: Subject
	/**
	 * The equipment location to test.
	 */
	value: EquipmentLocation
}

/**
 * Returns true when the bool actor property matches the value provided.
 * Title: Bool Property
 */
export interface BoolProperty {
	/**
	 * Returns true when the bool actor property matches the value provided.
	 */
	test?: string
	/**
	 * (Required) The property name to look for
	 */
	domain: string
	/**
	 * (Optional) The comparison to apply with `value`.
	 */
	operator?: Operator
	/**
	 * (Optional) The subject of this filter test.
	 */
	subject?: Subject
	/**
	 * true or false.
	 */
	value?: boolean
}

/**
 * Compares the current time with a float value in the range (0.0, 1.0). 0.0= Noon 0.25= Sunset 0.5= Midnight 0.75= Sunrise
 * Title: Clock Time
 */
export interface ClockTime {
	/**
	 * Compares the current time with a float value in the range (0.0, 1.0). 0.0= Noon 0.25= Sunset 0.5= Midnight 0.75= Sunrise
	 */
	test?: string
	/**
	 * (Optional) The comparison to apply with `value`.
	 */
	operator?: Operator
	/**
	 * (Optional) The subject of this filter test.
	 */
	subject?: Subject
	/**
	 * (Required) A floating point value.
	 */
	value: number
}

/**
 * Compares the distance to the nearest Player with a float value.
 * Title: Distance To Nearest Player
 */
export interface DistanceToNearestPlayer {
	/**
	 * Compares the distance to the nearest Player with a float value.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * (Required) A floating point value.
	 */
	value: number
}

/**
 * Returns true when the enum actor property matches the value provided.
 * Title: Enum Property
 */
export interface EnumProperty {
	/**
	 * Returns true when the enum actor property matches the value provided.
	 */
	test?: string
	/**
	 * (Required) The property name to look for
	 */
	domain: string
	/**
	 * (Optional) The comparison to apply with `value`.
	 */
	operator?: Operator
	/**
	 * (Optional) The subject of this filter test.
	 */
	subject?: Subject
	/**
	 * (Required) A string value.
	 */
	value: string
}

/**
 * Returns true when the float actor property matches the value provided.
 * Title: Float Property
 */
export interface FloatProperty {
	/**
	 * Returns true when the float actor property matches the value provided.
	 */
	test?: string
	/**
	 * (Required) The property name to look for
	 */
	domain: string
	/**
	 * (Optional) The comparison to apply with `value`.
	 */
	operator?: Operator
	/**
	 * (Optional) The subject of this filter test.
	 */
	subject?: Subject
	/**
	 * (Required) A floating point value.
	 */
	value: number
}

/**
 * Returns true when the subject entity has the named ability.
 * Title: Has Ability
 */
export interface HasAbility {
	/**
	 * Returns true when the subject entity has the named ability.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * (Required) The Ability type to test.
	 */
	value:
		| 'flySpeed'
		| 'flying'
		| 'instabuild'
		| 'invulnerable'
		| 'lightning'
		| 'mayfly'
		| 'mute'
		| 'noclip'
		| 'walkSpeed'
		| 'worldbuilder'
		| 'verticalFlySpeed'
}

/**
 * Tests whether the biome the subject is in has the specified tag.
 * Title: Has Biome Tag
 */
export interface HasBiomeTag {
	/**
	 * Tests whether the biome the subject is in has the specified tag.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The tag to look for.
	 */
	value: string
}

/**
 * Returns true when the subject entity contains the named component.
 * Title: Has Component
 */
export interface HasComponent {
	/**
	 * Returns true when the subject entity contains the named component.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * (Required) The component name to look for.
	 */
	value: string
}

/**
 * Returns true when the subject Player entity has opened a container.
 * Title: Has Container Open
 */
export interface HasContainerOpen {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * (Optional) true or false.
	 */
	value?: boolean
}

/**
 * Returns true when the subject entity receives the named damage type. has_damage can also use subject and operator parameters but they are optional.
 * Title: Has Damage
 */
export interface HasDamage {
	/**
	 * Returns true when the subject entity receives the named damage type.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The Damage type to test.
	 */
	value:
		| 'anvil'
		| 'attack'
		| 'block_explosion'
		| 'contact'
		| 'drowning'
		| 'entity_explosion'
		| 'fall'
		| 'falling_block'
		| 'fatal'
		| 'fire'
		| 'fire_tick'
		| 'fly_into_wall'
		| 'lava'
		| 'magic'
		| 'none'
		| 'override'
		| 'piston'
		| 'projectile'
		| 'self_destruct'
		| 'sonic_boom'
		| 'stalactite'
		| 'stalagmite'
		| 'starve'
		| 'suffocation'
		| 'thorns'
		| 'void'
		| 'wither'
}

/**
 * Tests for the presence of a named item in the designated slot of the subject entity.
 * Title: Has Equipment
 */
export interface HasEquipment {
	/**
	 * Tests for the presence of a named item in the designated slot of the subject entity.
	 */
	test?: 'has_equipment'
	/**
	 * The equipment location to test.
	 */
	domain?: EquipmentLocation
	operator?: Operator
	subject?: Subject
	/**
	 * The item name to look for.
	 */
	value: ItemIdentifier
}

/**
 * Returns true when the subject entity is holding a item with the specified component.
 * Title: Has Equipment Tag
 */
export interface HasEquipmentTag {
	/**
	 * Returns true when the subject entity is holding a item with the specified component.
	 */
	test?: 'has_item_with_component'
	operator?: Operator
	subject?: Subject
	/**
	 * The component name to look for.
	 */
	value: string
}

/**
 * Tests for the presence of an item with the named tag in the designated slot of the subject entity.
 * Title: Has Equipment Tag
 */
export interface HasEquipmentTag2 {
	/**
	 * Tests for the presence of an item with the named tag in the designated slot of the subject entity.
	 */
	test?: 'has_equipment_tag'
	/**
	 * The equipment location to test.
	 */
	domain?: EquipmentLocation
	operator?: Operator
	subject?: Subject
	/**
	 * The item name to look for.
	 */
	value: ItemIdentifier
}

/**
 * Tests for the presence of a damaged named item in the designated slot of the subject entity.
 * Title: Has Damaged Equipment
 */
export interface HasDamagedEquipment {
	/**
	 * Tests for the presence of a damaged named item in the designated slot of the subject entity.
	 */
	test?: 'has_damaged_equipment'
	/**
	 * The equipment location to test.
	 */
	domain?: EquipmentLocation
	operator?: Operator
	subject?: Subject
	/**
	 * The item name to look for.
	 */
	value: ItemIdentifier
}

/**
 * Tests whether the Subject has the specified mob effect.
 * Title: Has Mob Effect
 */
export interface HasMobEffect {
	/**
	 * Tests whether the Subject has the specified mob effect.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The specified mob effect.
	 */
	value: Effect
}

/**
 * Tests for the presence of a named item in the designated slot of the subject entity.
 * Title: Has Equipment
 */
export interface HasEquipment2 {
	/**
	 * Tests for the presence of a named item in the designated slot of the subject entity.
	 */
	test?: 'has_nametag'
	operator?: Operator
	subject?: Subject
	/**
	 * The namtag to look for
	 */
	value: boolean
}

/**
 * Tests for the presence of a property of the subject entity.
 * Title: Has Property
 */
export interface HasProperty {
	/**
	 * Tests for the presence of a property of the subject entity.
	 */
	test?: string
	/**
	 * (Optionall) The comparison to apply with `value`.
	 */
	operator?: Operator
	/**
	 * (Optional) The subject of this filter test.
	 */
	subject?: Subject
	/**
	 * (Required) The property name to look for.
	 */
	value: string
}

/**
 * Returns true when the subject entity is holding a ranged weapon like a bow or crossbow.
 * Title: Has Ranged Weapon
 */
export interface HasRangedWeapon {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns whether the subject entity has the same item equipped in the specified slot as calling entity.
 * Title: Has Same Equipment In Slot As
 */
export interface HasSameEquipmentInSlotAs {
	/**
	 * Returns whether the subject entity has the same item equipped in the specified slot as calling entity.
	 */
	test?: 'has_same_equipment_in_slot_as'
	/**
	 * The equipment location to test.
	 */
	domain?: EquipmentLocation
	operator?: Operator
	subject?: Subject
	/**
	 * (Optional) true or false.
	 */
	value: boolean
}

/**
 * Tests if the subject is holding an item with silk touch.
 * Title: Has Silk Touch
 */
export interface HasSilkTouch {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true if the subject entity has the tag provided.
 * Title: Has Tag
 */
export interface HasTag {
	/**
	 * Returns true if the subject entity has the tag provided.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The tag as a string.
	 */
	value: string
}

/**
 * Returns true if the subject entity has a valid target.
 * Title: Has Target
 */
export interface HasTarget {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Tests whether the target has any trade supply left. Will return false if the target cannot be traded with.
 * Title: Has Trade Supply
 */
export interface HasTradeSupply {
	/**
	 * Tests whether the target has any trade supply left. Will return false if the target cannot be traded with.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Tests the distance between the subject and its home. Returns false if the subject has no home or if their home is in a different dimension.
 * Title: Home Distance
 */
export interface HomeDistance {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * (Required) A floating point value.
	 */
	value: number
}

/**
 * Compares the current 24 hour time with an int value in the range[0, 24000].
 * Title: Hourly Clock Time
 */
export interface HourlyClockTime {
	/**
	 * Compares the current 24 hour time with an int value in the range[0, 24000].
	 */
	test?: 'hourly_clock_time'
	operator?: Operator
	subject?: Subject
	/**
	 * (Required) An integer value set between 0 and 24000.
	 */
	value: number
}

/**
 * Returns true when the subject entity is inside a specified Block type.
 * Title: In Block
 */
export interface InBlock {
	/**
	 * Returns true when the subject entity is inside a specified Block type.
	 */
	test?: string
	/**
	 * (Optional) The comparison to apply with `value`.
	 */
	operator?: Operator
	/**
	 * (Optional) The subject of this filter test.
	 */
	subject?: Subject
	/**
	 * (Optional) A string value.
	 */
	value?: string
}

/**
 * Returns true if the subject entity is in a caravan.
 * Title: In Caravan
 */
export interface InCaravan {
	/**
	 * Returns true if the subject entity is in a caravan.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true when the subject entity is in the clouds.
 * Title: In Clouds
 */
export interface InClouds {
	/**
	 * Returns true when the subject entity is in the clouds.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true when the subject entity in contact with any water: water, rain, splash water bottle.
 * Title: In Contact With Water
 */
export interface InContactWithWater {
	/**
	 * Returns true when the subject entity in contact with any water: water, rain, splash water bottle.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * (Optional) true or false.
	 */
	value?: boolean
}

/**
 * Returns true when the subject entity is in lava.
 * Title: In Lava
 */
export interface InLava {
	/**
	 * Returns true when the subject entity is in lava.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true when the subject entity is in Nether.
 * Title: In Nether
 */
export interface InNether {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true when the subject entity is in Overworld.
 * Title: In Overworld
 */
export interface InOverworld {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true when the subject entity is in water or rain.
 * Title: In Water Or Rain
 */
export interface InWaterOrRain {
	/**
	 * Returns true when the subject entity is in water or rain.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true when the subject entity is in water.
 * Title: In Water
 */
export interface InWater {
	/**
	 * Returns true when the subject entity is in water.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Tests if the specified duration in seconds of inactivity for despawning has been reached.
 * Title: Inactivity Timer
 */
export interface InactivityTimer {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The Family name to look for.
	 */
	value: number
}

/**
 * Returns true when the integer actor property matches the value provided.
 * Title: Int Property
 */
export interface IntProperty {
	/**
	 * Returns true when the integer actor property matches the value provided.
	 */
	test?: string
	/**
	 * (Required) The property name to look for
	 */
	domain: string
	/**
	 * (Optional) The comparison to apply with `value`.
	 */
	operator?: Operator
	/**
	 * (Optional) The subject of this filter test.
	 */
	subject?: Subject
	/**
	 * (Required) A integer value.
	 */
	value: number
}

/**
 * Tests the current altitude against a provided value. 0= bedrock elevation.
 * Title: Is Altitude
 */
export interface IsAltitude {
	/**
	 * Tests the current altitude against a provided value. 0= bedrock elevation.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The altitude value to compare with.
	 */
	value: number
}

/**
 * Returns true if the subject entity is fleeing from other mobs.
 * Title: Is Avoiding Mobs
 */
export interface IsAvoidingMobs {
	/**
	 * Returns true if the subject entity is fleeing from other mobs.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Tests whether the Subject is currently in the named biome.
 * Title: Is Biome
 */
export interface IsBiome {
	/**
	 * Tests whether the Subject is currently in the named biome.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The biome type to test.
	 */
	value: string
}

/**
 * Returns true when the block has the given name.
 * Title: Is Block
 */
export interface IsBlock {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The Family name to look for.
	 */
	value: string
}

/**
 * Tests that the Creaking Heart that spawned the subject Creaking still exists.
 * Title: Is Bound To Creaking Heart
 */
export interface IsBoundToCreakingHeart {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Tests the current brightness against a provided value in the range (0.0f, 1.0f).
 * Title: Is Brightness
 */
export interface IsBrightness {
	/**
	 * Tests the current brightness against a provided value in the range (0.0f, 1.0f).
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The brightness value to compare with.
	 */
	value: number
}

/**
 * Returns true if the subject entity is climbing.
 * Title: Is Climbing
 */
export interface IsClimbing {
	/**
	 * Returns true if the subject entity is climbing.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true if the subject entity is the named color.
 * Title: Is Color
 */
export interface IsColor {
	/**
	 * Returns true if the subject entity is the named color.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The Palette Color to test.
	 */
	value:
		| 'black'
		| 'blue'
		| 'brown'
		| 'cyan'
		| 'gray'
		| 'green'
		| 'light_blue'
		| 'light_green'
		| 'magenta'
		| 'orange'
		| 'pink'
		| 'purple'
		| 'red'
		| 'silver'
		| 'white'
		| 'yellow'
}

/**
 * Returns true when the subject entity's controlling passenger is a member of the named family.
 * Title: Is Controlling Passenger Family
 */
export interface IsControllingPassengerFamily {
	/**
	 * Returns true when the subject entity's controlling passenger is a member of the named family.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The Family name to look for.
	 */
	value: string
}

/**
 * Returns true during the daylight hours.
 * Title: Is Daytime
 */
export interface IsDaytime {
	/**
	 * Returns true during the daylight hours.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Tests the current difficulty level of the game.
 * Title: Is Difficulty
 */
export interface IsDifficulty {
	/**
	 * Tests the current difficulty level of the game.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The game's difficulty level to test.
	 */
	value: 'easy' | 'hard' | 'normal' | 'peaceful'
}

/**
 * Returns true when the subject entity is a member of the named family.
 * Title: Is Family
 */
export interface IsFamily {
	/**
	 * Returns true when the subject entity is a member of the named family.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The Family name to look for.
	 */
	value: string
}

/**
 * Tests whether a named game rule is active.
 * Title: Is Game Rule
 */
export interface IsGameRule {
	/**
	 * The Game Rule to test.
	 */
	domain: unknown
	operator?: Operator
	subject?: Subject
	/**
	 * Tests whether a named game rule is active.
	 */
	value: boolean
}

/**
 * Tests whether the Subject is in an area with humidity.
 * Title: Is Humid
 */
export interface IsHumid {
	/**
	 * Tests whether the Subject is in an area with humidity.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true if the subject entity is immobile. An entity is immobile if it lacks AI goals, has just changed dimensions or if it is a mob and has no health.
 * Title: Is Immobile
 */
export interface IsImmobile {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Tests whether the Subject is inside the bounds of a village.
 * Title: Is In Village
 */
export interface IsInVillage {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true if the subject entity leashed to the calling entity.
 * Title: Is Leashed To
 */
export interface IsLeashedTo {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true if the subject entity is leashed.
 * Title: Is Leashed
 */
export interface IsLeashed {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true if the subject entity is the mark variant number provided.
 * Title: Is Mark Variant
 */
export interface IsMarkVariant {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The altitude value to compare with.
	 */
	value?: number
}

/**
 * Tests if the subject is not at full health.
 * Title: In Nether
 */
export interface InNether2 {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true if the subject entity is moving.
 * Title: Is Moving
 */
export interface IsMoving {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true if the subject entity is the owner of the calling entity.
 * Title: Is Owner
 */
export interface IsOwner {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Tests if the subject's persistence matches the bool value passed in.
 * Title: Is Persistent
 */
export interface IsPersistent {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true if the subject entity is riding the calling entity.
 * Title: Is Riding Self
 */
export interface IsRidingSelf {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true if the subject entity is riding on another entity.
 * Title: Is Riding
 */
export interface IsRiding {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true if the subject entity is the skin id number provided.
 * Title: Is Skin Id
 */
export interface IsSkinId {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The altitude value to compare with.
	 */
	value?: number
}

/**
 * Tests whether the Subject is sleeping.
 * Title: Is Sleeping
 */
export interface IsSleeping {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true if the subject entity has the sneak input held.
 * Title: Is Sneak Held
 */
export interface IsSneakHeld {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true if the subject entity is sneaking.
 * Title: Is Sneaking
 */
export interface IsSneaking {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Tests whether the Subject is in an area with snow cover.
 * Title: Is Snow Covered
 */
export interface IsSnowCovered {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Tests if the subject is sprinting.
 * Title: Is Sprinting
 */
export interface IsSprinting {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Tests whether the Subject is tamed.
 * Title: Is Tamed
 */
export interface IsTamed {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true if the subject entity is sitting
 * Title: Is Sitting
 */
export interface IsSitting {
	/**
	 * Returns true if the subject entity is sitting.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true if the subject entity is the target of the calling entity.
 * Title: Is Target
 */
export interface IsTarget {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Tests whether the current temperature is a given type.
 * Title: Is Target
 */
export interface IsTarget2 {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The Biome temperature catagory to test.
	 */
	value: 'cold' | 'mild' | 'ocean' | 'warm'
}

/**
 * Tests the current temperature against a provided value in the range (0.0, 1.0) where 0.0f is the coldest temp and 1.0f is the hottest.
 * Title: Is Temperature Value
 */
export interface IsTemperatureValue {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The Biome temperature value to compare with.
	 */
	value: number
}

/**
 * Returns true when the subject entity is underground. An entity is considered underground if there are non-solid blocks above it.
 * Title: Is Underground
 */
export interface IsUnderground {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true when the subject entity is under water. An entity is considered underwater if it is completely submerged in water blocks.
 * Title: Is Underwater
 */
export interface IsUnderwater {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true if the subject entity is the variant number provided.
 * Title: Is Variant
 */
export interface IsVariant {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The altitude value to compare with.
	 */
	value: number
}

/**
 * Returns true when the subject entity's vehicle is a member of the named family.
 * Title: Is Vehicle Family
 */
export interface IsVehicleFamily {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The Family name to look for.
	 */
	value: string
}

/**
 * Returns true if the subject entity is visible.
 * Title: Is Visible
 */
export interface IsVisible {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Tests if the subject block is submerged in water.
 * Title: Is Waterlogged
 */
export interface IsWaterlogged {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * true or false.
	 */
	value: boolean
}

/**
 * Tests is the mob is outside of the specified light level range (0, 16).
 * Title: Light Level
 */
export interface LightLevel {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * An integer value.
	 */
	value: number
}

/**
 * Compares the current moon intensity with a float value in the range (0.0, 1.0)
 * Title: Moon Intensity
 */
export interface MoonIntensity {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * A floating point value.
	 */
	value: number
}

/**
 * Compares the current moon phase with an integer value in the range (0, 7).
 * Title: Moon Phase
 */
export interface MoonPhase {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * An integer value.
	 */
	value: number
}

/**
 * Returns true when the subject entity is on ground.
 * Title: On Ground
 */
export interface OnGround {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true when the subject entity is on a ladder.
 * Title: On Ladder
 */
export interface OnLadder {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Returns true if the random chance rolls 0 out of a specified Maximum range.
 * Title: Random Chance
 */
export interface RandomChance {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * An integer value.
	 */
	value: number
}

/**
 * Tests the redstone strength at the subject's position.
 * Title: Redstone Strength At Position
 */
export interface RedstoneStrengthAtPosition {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * An integer value.
	 */
	value: number
}

/**
 * Returns the number of riders on this entity.
 * Title: Rider Count
 */
export interface RiderCount {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * An integer value.
	 */
	value: number
}

/**
 * Compares the subject's speed in meters per second. Vertical speed is signed.
 * Title: Speed
 */
export interface Speed {
	test: 'speed' | 'horizontal_speed' | 'vertical_speed'
	operator?: Operator
	subject?: Subject
	/**
	 * The speed to compare against, in meters per second.
	 */
	value: number
}

/**
 * Tests if the subject is a surface mob.
 * Title: Surface Mob
 */
export interface SurfaceMob {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Tests if the subject is taking fire damage. Requires the damage_sensor component
 * Title: Taking Fire Damage
 */
export interface TakingFireDamage {
	/**
	 * Tests if the subject is taking fire damage. Requires the damage_sensor component
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Tests the distance between the calling entity and its target.
 * Title: Target Distance
 */
export interface TargetDistance {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * (Required) A floating point value.
	 */
	value: number
}

/**
 * Tests the distance between the subject and its owner. Returns false if there is no owner.
 * Title: Owner Distance
 */
export interface OwnerDistance {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * (Required) A floating point value.
	 */
	value: number
}

/**
 * Returns true if the subject is trusted by entity.
 * Title: Trusts
 */
export interface Trusts {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * True or false.
	 */
	value?: boolean
}

/**
 * Tests the current weather, at the actor's position, against a provided weather value.
 * Title: Weather At Position
 */
export interface WeatherAtPosition {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The Family name to look for.
	 */
	value: string
}

/**
 * Tests for the current weather state the entity is experiencing.
 * Title: Weather
 */
export interface Weather {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * The Family name to look for.
	 */
	value: string
}

/**
 * Returns the Y rotation of this entity.
 * Title: Y Rotation
 */
export interface YRotation {
	/**
	 * The test property.
	 */
	test?: string
	operator?: Operator
	subject?: Subject
	/**
	 * (Required) A floating point value.
	 */
	value: number
}

/**
 * The comparison to apply with `value`.
 */
export type Operator = '!=' | '<' | '<=' | '<>' | '=' | '==' | '>' | '>=' | 'equals' | 'not'

/**
 * The subject of this filter test.
 */
export type Subject = 'block' | 'other' | 'parent' | 'player' | 'self' | 'target' | 'damager'

/**
 * The equipment location to test.
 */
export type EquipmentLocation =
	| 'any'
	| 'armor'
	| 'feet'
	| 'main_hand'
	| 'hand'
	| 'head'
	| 'inventory'
	| 'leg'
	| 'torso'

/**
 * A minecraft item identifier.
 */
export type ItemIdentifier = string

/**
 * A mob effect
 */
export type Effect =
	| 'absorption'
	| 'bad_omen'
	| 'blindness'
	| 'conduit_power'
	| 'darkness'
	| 'fatal_poison'
	| 'fire_resistance'
	| 'freezing'
	| 'haste'
	| 'health_boost'
	| 'hunger'
	| 'infested'
	| 'instant_damage'
	| 'instant_health'
	| 'invisibility'
	| 'jump_boost'
	| 'levitation'
	| 'mining_fatigue'
	| 'nausea'
	| 'night_vision'
	| 'oozing'
	| 'poison'
	| 'raid_omen'
	| 'regeneration'
	| 'resistance'
	| 'saturation'
	| 'slow_falling'
	| 'slowness'
	| 'speed'
	| 'strength'
	| 'trial_omen'
	| 'village_hero'
	| 'water_breathing'
	| 'weakness'
	| 'weaving'
	| 'wind_charged'
	| 'wither'
