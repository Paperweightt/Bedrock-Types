// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: behavior/entities/entities.json
/**
 * The minecraft entity behavior specification.
 * Title: Entity Behavior
 */
export interface BehaviorEntitiesDocument {
	/**
	 * Allows an entity to use experimental features.
	 */
	use_beta_features?: boolean
	format_version: FormatVersion
	'minecraft:entity': Entity
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * Title: Entity
 */
export interface Entity {
	/**
	 * The description of the this entity.
	 */
	description: {
		/**
		 * Sets the mapping of internal animation / animation controllers references to actual animations. This is a JSON Object of name/animation pairs
		 * Title: Animations
		 */
		animations?: { readonly [key: string]: string }
		/**
		 * Clears all AI goals when components change. By default, only affected goals are rebuilt.
		 * Title: Clear Behaviors On Component Changes
		 */
		clear_behaviors_on_component_changes?: boolean
		/**
		 * Sets the identifier for this entity's description.
		 * Title: Identifier
		 */
		identifier: EntityIdentifier
		/**
		 * Sets whether or not this entity has a spawn egg in the creative ui.
		 * Title: Is Spawnable
		 */
		is_spawnable?: boolean
		/**
		 * Sets whether or not we can summon this entity using commands such as /summon.
		 * Title: Is Summonable Property
		 */
		is_summonable?: boolean
		/**
		 * Sets whether or not this entity is experimental. Experimental entities are only enabled when the experimental toggle is enabled.
		 * Title: Is Experimental
		 */
		is_experimental?: boolean
		/**
		 * List of entity property definitions.
		 * Title: Properties
		 */
		properties?: {
			readonly [key: string]:
				| {
						type?: 'bool'
						/**
						 * The default value of the property.
						 * Title: Default
						 */
						default?: MolangBoolean
				  }
				| {
						type?: 'int'
						/**
						 * The default value of the property.
						 * Title: Default
						 */
						default?: MolangNumber
						/**
						 * The range of the property.
						 * Title: Range
						 */
						range?: readonly unknown[]
				  }
				| {
						type?: 'float'
						/**
						 * The default value of the property.
						 * Title: Default
						 */
						default?: MolangNumber
						/**
						 * The range of the property.
						 * Title: Range
						 */
						range?: readonly unknown[]
				  }
				| {
						type?: 'enum'
						default?: string
						/**
						 * Sets whether or not the property is synced to the client.
						 * Title: Client Sync
						 */
						client_sync?: boolean
						/**
						 * The values of the property.
						 * Title: Values
						 */
						values?: readonly string[]
				  }
		}
		/**
		 * Sets the name for the Vanilla Minecraft identifier this entity will use to build itself from.
		 * Title: Runtime Identifier
		 */
		runtime_identifier?: string
		/**
		 * Sets the mapping of internal animation controller references to actual animation controller. This is a JSON Array of name/animation-controller pairs
		 * Title: Scripts
		 */
		scripts?: {
			/**
			 * Tells minecraft to run which animation / animation controllers and under what conditions.
			 * Title: Animate
			 */
			animate?: readonly (string | { readonly [key: string]: string })[]
		}
		/**
		 * At the moment, not fully implemented and does nothing. Recommended to leave it empty or set it to misc
		 */
		spawn_category?:
			| 'monster'
			| 'creature'
			| 'ambient'
			| 'axolotls'
			| 'underground_water_creature'
			| 'water_creature'
			| 'water_ambient'
			| 'misc'
		/**
		 * Enables per-entity versioning and upgrade handling
		 * Title: Entity Version
		 */
		entity_version?: {
			/**
			 * Each entry specifies an integer upgrade_to version and a name string referencing an upgrade handler defined in a new top-level upgrades section of the entity definition.
			 * Title: Upgrades
			 */
			upgrades?: readonly {
				/**
				 * Version to upgrade to
				 * Title: Upgrade To
				 */
				upgrade_to?: number
				/**
				 * Name of the upgrade. Must match the name of a respective upgrade
				 * Title: Name
				 */
				name?: string
			}[]
		}
	}
	/**
	 * Each group when add / remove the default components.
	 */
	component_groups?: { readonly [key: string]: Components }
	/**
	 * The components that are added as the foundation of the entity.
	 */
	components?: Components
	/**
	 * The events that the entity can run, these add or remove components_groups.
	 */
	events?: Events
	/**
	 * The upgrades that the entity can run, these add or remove components_groups.
	 */
	upgrades?: Events
}

/**
 * A minecraft entity identifier.
 */
export type EntityIdentifier = string

/**
 * The minecraft molang definition that results in a boolean.
 */
export type MolangBoolean = string | boolean

/**
 * The minecraft molang definition that results in a float.
 */
export type MolangNumber = string | number

/**
 * A collection of components.
 * Title: Components
 */
export interface Components {
	'minecraft:absorption'?: Attribute
	'minecraft:addrider'?: AddRider
	'minecraft:admire_item'?: AdmireItem
	'minecraft:ageable'?: Ageable
	'minecraft:air_drag_modifier'?: AirDragModifier
	'minecraft:ambient_sound_interval'?: AmbientSoundInterval
	'minecraft:anger_level'?: AngerLevel
	'minecraft:angry'?: Angry
	'minecraft:annotation.break_door'?: AnnotationBreakDoor
	'minecraft:annotation.open_door'?: AnnotationOpenDoor
	'minecraft:apply_knockback_rules'?: ApplyKnockbackRules
	'minecraft:area_attack'?: AreaAttack
	'minecraft:attack_cooldown'?: AttackCooldown
	'minecraft:attack_damage'?: Attribute
	'minecraft:attack'?: Attack
	'minecraft:balloonable'?: Balloonable
	'minecraft:barter'?: Barter
	'minecraft:block_climber'?: BlockClimber
	'minecraft:block_movement_slowdown_immunity'?: BlockMovementSlowdownImmunity
	'minecraft:block_sensor'?: BlockSensor
	'minecraft:body_rotation_always_follows_head'?: BodyRotationAlwaysFollowsHead
	'minecraft:body_rotation_blocked'?: BodyRotationBlocked
	'minecraft:boostable'?: Boostable
	'minecraft:boss'?: Boss
	'minecraft:bounciness'?: Bounciness
	'minecraft:break_blocks'?: BreakBlocks
	'minecraft:breathable'?: Breathable
	'minecraft:breedable'?: Breedable
	'minecraft:bribeable'?: Bribeable
	'minecraft:buoyant'?: Buoyant
	'minecraft:burns_in_daylight'?: BurnsInDaylight
	'minecraft:can_climb'?: CanClimb
	'minecraft:can_fly'?: CanFly
	'minecraft:can_join_raid'?: CanJoinRaid
	'minecraft:can_power_jump'?: CanPowerJump
	'minecraft:can_stand_on_brittle_ice'?: CanStandOnBrittleIce
	'minecraft:can_stand_on_powder_snow'?: CanStandOnPowderSnow
	'minecraft:cannot_be_attacked'?: CannotBeAttacked
	'minecraft:celebrate_hunt'?: CelebrateHunt
	'minecraft:collision_box'?: CollisionBox
	'minecraft:color'?: Color
	'minecraft:color2'?: Color0
	'minecraft:combat_regeneration'?: CombatRegeneration
	'minecraft:conditional_bandwidth_optimization'?: ConditionalBandwidthOptimization
	'minecraft:custom_hit_test'?: CustomHitTest
	'minecraft:damage_over_time'?: DamageOverTime
	'minecraft:damage_sensor'?: DamageSensor
	'minecraft:dash_action'?: DashAction
	'minecraft:default_look_angle'?: DefaultLookAngle
	'minecraft:despawn'?: Despawn
	'minecraft:dimension_bound'?: DimensionBound
	'minecraft:drying_out_timer'?: DryingOutTimer
	'minecraft:dweller'?: Dweller
	'minecraft:economy_trade_table'?: EconomyTradeTable
	'minecraft:entity_rotation_always_follows_head'?: EntityRotationAlwaysFollowsHead
	'minecraft:entity_sensor'?: EntitySensor2
	'minecraft:environment_sensor'?: EnvironmentSensor
	'minecraft:equip_item'?: EquipItem
	'minecraft:equipment'?: Equipment
	'minecraft:equippable'?: Equippable
	'minecraft:exhaustion_values'?: ExhaustionValues
	'minecraft:experience_reward'?: ExperienceReward
	'minecraft:explode'?: Explode
	'minecraft:fall_damage'?: FallDamage
	'minecraft:fire_immune'?: FireImmune
	'minecraft:floats_in_liquid'?: FloatsInLiquid
	'minecraft:flocking'?: Flocking
	'minecraft:flying_speed'?: FlyingSpeed
	'minecraft:follow_range'?: Attribute
	'minecraft:friction_modifier'?: FrictionModifier
	'minecraft:game_event_movement_tracking'?: GameEventMovementTracking
	'minecraft:genetics'?: Genetics
	'minecraft:giveable'?: Giveable
	'minecraft:ground_offset'?: GroundOffset
	'minecraft:ignore_cannot_be_attacked'?: IgnoreCannotBeAttacked
	'minecraft:group_size'?: GroupSize
	'minecraft:grows_crop'?: GrowsCrop
	'minecraft:healable'?: Healable
	'minecraft:health'?: Attribute
	'minecraft:heartbeat'?: Heartbeat
	'minecraft:hide'?: Hide
	'minecraft:home'?: Home
	'minecraft:horse.jump_strength'?: HorseJumpStrength
	'minecraft:hurt_on_condition'?: HurtOnCondition
	'minecraft:hurt_when_wet'?: HurtWhenWet
	'minecraft:free_camera_controlled'?: FreeCameraControlled
	'minecraft:freezing_immune'?: FreezingImmune
	'minecraft:freezing_vulnerable'?: FreezingVulnerable
	'minecraft:input_ground_controlled'?: InputGroundControlled
	'minecraft:inside_block_notifier'?: InsideBlockNotifier
	'minecraft:insomnia'?: Insomnia
	'minecraft:instant_despawn'?: InstantDespawn
	'minecraft:interact'?: Interact
	'minecraft:inventory'?: Inventory
	'minecraft:is_baby'?: IsBaby
	'minecraft:is_charged'?: IsCharged
	'minecraft:is_chested'?: IsChested
	'minecraft:is_collidable'?: IsCollidable
	'minecraft:is_dyeable'?: IsDyeable
	'minecraft:is_hidden_when_invisible'?: IsHiddenWhenInvisible
	'minecraft:is_ignited'?: IsIgnited
	'minecraft:is_illager_captain'?: IsIllagerCaptain
	'minecraft:is_pregnant'?: IsPregnant
	'minecraft:is_saddled'?: IsSaddled
	'minecraft:is_shaking'?: IsShaking
	'minecraft:is_sheared'?: IsSheared
	'minecraft:is_stackable'?: IsStackable
	'minecraft:is_stunned'?: IsStunned
	'minecraft:is_tamed'?: IsTamed2
	'minecraft:item_controllable'?: ItemControllable
	'minecraft:item_hopper'?: ItemHopper
	'minecraft:jump.dynamic'?: JumpDynamic
	'minecraft:jump.static'?: JumpStatic
	'minecraft:leashable_to'?: LeashableTo
	'minecraft:knockback_resistance'?: Attribute
	'minecraft:lava_movement'?: Attribute
	'minecraft:leashable'?: Leashable
	'minecraft:looked_at'?: LookedAt
	'minecraft:loot'?: Loot
	'minecraft:luck'?: Attribute
	'minecraft:managed_wandering_trader'?: ManagedWanderingTrader
	'minecraft:mark_variant'?: MarkVariant
	'minecraft:mob_effect'?: MobEffect
	'minecraft:mob_effect_immunity'?: MobEffectImmunity
	'minecraft:movement_sound_distance_offset'?: MovementSoundDistanceOffset
	'minecraft:movement.amphibious'?: MovementAmphibious
	'minecraft:movement.basic'?: MovementBasic
	'minecraft:movement.fly'?: MovementFly
	'minecraft:movement.generic'?: MovementGeneric
	'minecraft:movement.glide'?: MovementGlide
	'minecraft:movement.hover'?: MovementHover
	'minecraft:movement.jump'?: MovementJump
	'minecraft:movement.skip'?: MovementSkip
	'minecraft:movement.sway'?: MovementSway
	'minecraft:movement'?: Attribute
	'minecraft:nameable'?: Nameable
	'minecraft:navigation.climb'?: NavigationClimb
	'minecraft:navigation.float'?: NavigationFloat
	'minecraft:navigation.fly'?: NavigationFly
	'minecraft:navigation.generic'?: NavigationGeneric
	'minecraft:navigation.hover'?: NavigationHover
	'minecraft:navigation.swim'?: NavigationSwim
	'minecraft:navigation.walk'?: NavigationWalk
	'minecraft:npc'?: Npc
	'minecraft:offspring'?: Offspring
	'minecraft:on_death'?: OnDeath
	'minecraft:on_equipment_changed'?: OnEquipmentChanged
	'minecraft:on_friendly_anger'?: OnFriendlyAnger
	'minecraft:on_hurt_by_player'?: OnHurtByPlayer
	'minecraft:on_hurt'?: OnHurt
	'minecraft:on_ignite'?: OnIgnite
	'minecraft:on_start_landing'?: OnStartLanding
	'minecraft:on_start_takeoff'?: OnStartTakeoff
	'minecraft:on_target_acquired'?: OnTargetAcquired
	'minecraft:on_target_escape'?: OnTargetEscape
	'minecraft:on_wake_with_owner'?: OnWakeWithOwner
	'minecraft:out_of_control'?: OutOfControl
	'minecraft:peek'?: Peek
	'minecraft:persistent'?: Persistent
	'minecraft:physics'?: Physics
	'minecraft:player.exhaustion'?: PlayerExhaustion
	'minecraft:player.experience'?: PlayerExperience
	'minecraft:player.level'?: PlayerLevel
	'minecraft:player.saturation'?: PlayerSaturation
	'minecraft:preferred_path'?: PreferredPath
	'minecraft:projectile'?: Projectile
	'minecraft:push_through'?: PushThrough
	'minecraft:pushable_by_block'?: PushableByBlock
	'minecraft:pushable_by_entity'?: PushableByEntity
	'minecraft:raid_trigger'?: RaidTrigger
	'minecraft:rail_movement'?: RailMovement
	'minecraft:rail_sensor'?: RailSensor
	'minecraft:ravager_blocked'?: RavagerBlocked
	'minecraft:rideable'?: Rideable
	'minecraft:rotation_axis_aligned'?: BodyRotationAxisAligned
	'minecraft:rotation_locked_to_vehicle'?: RotationLockedToVehicle
	'minecraft:reflect_projectiles'?: ReflectProjectiles
	'minecraft:remove_in_peaceful'?: RemoveInPeaceful
	'minecraft:renders_when_invisible'?: RendersWhenInvisible
	'minecraft:scale_by_age'?: ScaleByAge
	'minecraft:scale'?: Scale
	'minecraft:scheduler'?: Scheduler
	'minecraft:shareables'?: Shareables
	'minecraft:shooter'?: Shooter
	'minecraft:sittable'?: Sittable
	'minecraft:skin_id'?: SkinId
	'minecraft:sound_volume'?: SoundVolume
	'minecraft:spawn_egg_interaction'?: SpawnEggInteraction
	'minecraft:spawn_entity'?: SpawnEntity
	'minecraft:spawn_on_death'?: SpawnOnDeath
	'minecraft:spell_effects'?: SpellEffects
	'minecraft:spherical_look_control'?: SphericalLookControl
	'minecraft:strength'?: Strength
	'minecraft:suspect_tracking'?: SuspectTracking
	'minecraft:tameable'?: Tameable
	'minecraft:tamemount'?: Tamemount
	'minecraft:target_nearby_sensor'?: TargetNearbySensor
	'minecraft:teleport'?: Teleport
	'minecraft:tick_world'?: TickWorld
	'minecraft:time_marker_sensor'?: TimeMarkerSensor
	'minecraft:timer'?: Timer
	'minecraft:trade_resupply'?: TradeResupply
	'minecraft:trade_table'?: TradeTable
	'minecraft:trail'?: Trail
	'minecraft:transformation'?: Transformation
	'minecraft:transient'?: Transient
	'minecraft:trust'?: Trust
	'minecraft:trusting'?: Trusting
	'minecraft:type_family'?: TypeFamily
	'minecraft:uses_legacy_ambient_sounds'?: UsesLegacyAmbientSounds
	'minecraft:uses_legacy_friction'?: UsesLegacyFriction
	'minecraft:uses_uniform_air_drag'?: UsesUniformAirDrag
	'minecraft:underwater_movement'?: Attribute
	'minecraft:variable_max_auto_step'?: VariableMaxAutoStep
	'minecraft:variant'?: Variant
	'minecraft:vertical_movement_action'?: VerticalMovementAction
	'minecraft:vibration_damper'?: VibrationDamper
	'minecraft:vibration_listener'?: VibrationListener
	'minecraft:walk_animation_speed'?: WalkAnimationSpeed
	'minecraft:wants_jockey'?: WantsJockey
	'minecraft:water_movement'?: WaterMovement
	'minecraft:behavior.admire_item'?: AdmireItem2
	'minecraft:behavior.aquatic_charge_attack'?: AquaticChargeAttack
	'minecraft:behavior.avoid_block'?: AvoidBlock
	'minecraft:behavior.avoid_mob_type'?: AvoidMobType
	'minecraft:behavior.barter'?: Barter2
	'minecraft:behavior.beg'?: Beg
	'minecraft:behavior.break_door'?: BreakDoor
	'minecraft:behavior.breed'?: Breed
	'minecraft:behavior.celebrate_survive'?: CelebrateSurvive
	'minecraft:behavior.celebrate'?: Celebrate
	'minecraft:behavior.charge_attack'?: ChargeAttack
	'minecraft:behavior.charge_held_item'?: ChargeHeldItem
	'minecraft:behavior.circle_around_anchor'?: CircleAroundAnchor
	'minecraft:behavior.controlled_by_player'?: ControlledByPlayer
	'minecraft:behavior.croak'?: Croak
	'minecraft:behavior.defend_trusted_target'?: DefendTrustedTarget
	'minecraft:behavior.defend_village_target'?: DefendVillageTarget
	'minecraft:behavior.delayed_attack'?: DelayedAttack
	'minecraft:behavior.dig'?: Dig
	'minecraft:behavior.door_interact'?: DoorInteract
	'minecraft:behavior.dragonchargeplayer'?: Dragonchargeplayer
	'minecraft:behavior.dragondeath'?: Dragondeath
	'minecraft:behavior.dragonflaming'?: Dragonflaming
	'minecraft:behavior.dragonholdingpattern'?: Dragonholdingpattern
	'minecraft:behavior.dragonlanding'?: Dragonlanding
	'minecraft:behavior.dragonscanning'?: Dragonscanning
	'minecraft:behavior.dragonstrafeplayer'?: Dragonstrafeplayer
	'minecraft:behavior.dragontakeoff'?: Dragontakeoff
	'minecraft:behavior.drink_milk'?: DrinkMilk
	'minecraft:behavior.drink_potion'?: DrinkPotion
	'minecraft:behavior.drop_item_for'?: DropItemFor
	'minecraft:behavior.eat_block'?: EatBlock
	'minecraft:behavior.eat_carried_item'?: EatCarriedItem
	'minecraft:behavior.eat_mob'?: EatMob
	'minecraft:behavior.emerge'?: Emerge
	'minecraft:behavior.equip_item'?: EquipItem2
	'minecraft:behavior.explore_outskirts'?: ExploreOutskirts
	'minecraft:behavior.fertilize_farm_block'?: FertilizeFarmBlock
	'minecraft:behavior.find_cover'?: FindCover
	'minecraft:behavior.find_mount'?: FindMount
	'minecraft:behavior.find_underwater_treasure'?: FindUnderwaterTreasure
	'minecraft:behavior.fire_at_target'?: FireAtTarget
	'minecraft:behavior.flee_sun'?: FleeSun
	'minecraft:behavior.float_wander'?: FloatWander
	'minecraft:behavior.float'?: Float
	'minecraft:behavior.float_tempt'?: FloatTempt
	'minecraft:behavior.follow_caravan'?: FollowCaravan
	'minecraft:behavior.follow_mob'?: FollowMob
	'minecraft:behavior.follow_owner'?: FollowOwner
	'minecraft:behavior.follow_parent'?: FollowParent
	'minecraft:behavior.follow_target_leader'?: FollowTargetLeader
	'minecraft:behavior.go_and_give_items_to_noteblock'?: GoAndGiveItemsToNoteblock
	'minecraft:behavior.go_and_give_items_to_owner'?: GoAndGiveItemsToOwner
	'minecraft:behavior.go_home'?: GoHome
	'minecraft:behavior.guardian_attack'?: GuardianAttack
	'minecraft:behavior.harvest_farm_block'?: HarvestFarmBlock
	'minecraft:behavior.hide'?: Hide2
	'minecraft:behavior.hold_ground'?: HoldGround
	'minecraft:behavior.hurt_by_target'?: HurtByTarget
	'minecraft:behavior.inspect_bookshelf'?: InspectBookshelf
	'minecraft:behavior.investigate_suspicious_location'?: InspectBookshelf2
	'minecraft:behavior.jump_around_target'?: JumpAroundTarget
	'minecraft:behavior.jump_to_block'?: JumpToBlock
	'minecraft:behavior.knockback_roar'?: KnockbackRoar
	'minecraft:behavior.lay_down'?: LayDown
	'minecraft:behavior.lay_egg'?: LayEgg
	'minecraft:behavior.leap_at_target'?: LeapAtTarget
	'minecraft:behavior.look_at_entity'?: LookAtEntity
	'minecraft:behavior.look_at_player'?: LookAtPlayer
	'minecraft:behavior.look_at_target'?: LookAtTarget
	'minecraft:behavior.look_at_trading_player'?: LookAtTradingPlayer
	'minecraft:behavior.make_love'?: MakeLove
	'minecraft:behavior.melee_attack'?: MeleeAttack
	'minecraft:behavior.melee_box_attack'?: MeleeBoxAttack
	'minecraft:behavior.mingle'?: Mingle
	'minecraft:behavior.mount_pathing'?: MountPathing
	'minecraft:behavior.move_indoors'?: MoveIndoors
	'minecraft:behavior.move_outdoors'?: MoveOutdoors
	'minecraft:behavior.move_through_village'?: MoveThroughVillage
	'minecraft:behavior.move_to_block'?: MoveToBlock
	'minecraft:behavior.move_to_land'?: MoveToLand
	'minecraft:behavior.move_to_lava'?: MoveToLava
	'minecraft:behavior.move_to_liquid'?: MoveToLiquid
	'minecraft:behavior.move_to_poi'?: MoveToPoi
	'minecraft:behavior.move_to_random_block'?: MoveToRandomBlock
	'minecraft:behavior.move_to_village'?: MoveToVillage
	'minecraft:behavior.move_to_water'?: MoveToWater
	'minecraft:behavior.move_towards_dwelling_restriction'?: MoveTowardsDwellingRestriction
	'minecraft:behavior.move_towards_home_restriction'?: MoveTowardsHomeRestriction
	'minecraft:behavior.move_towards_restriction'?: MoveTowardsRestriction
	'minecraft:behavior.move_towards_target'?: MoveTowardsTarget
	'minecraft:behavior.nap'?: Nap
	'minecraft:behavior.nearest_attackable_target'?: NearestAttackableTarget
	'minecraft:behavior.nearest_prioritized_attackable_target'?: NearestPrioritizedAttackableTarget
	'minecraft:behavior.ocelot_sit_on_block'?: OcelotSitOnBlock
	'minecraft:behavior.ocelotattack'?: Ocelotattack
	'minecraft:behavior.offer_flower'?: OfferFlower
	'minecraft:behavior.open_door'?: OpenDoor
	'minecraft:behavior.owner_hurt_by_target'?: OwnerHurtByTarget
	'minecraft:behavior.owner_hurt_target'?: OwnerHurtTarget
	'minecraft:behavior.panic'?: Panic
	'minecraft:behavior.pet_sleep_with_owner'?: PetSleepWithOwner
	'minecraft:behavior.pickup_items'?: PickupItems
	'minecraft:behavior.place_block'?: PlaceBlock
	'minecraft:behavior.play_dead'?: PlayDead
	'minecraft:behavior.play'?: Play
	'minecraft:behavior.player_ride_tamed'?: PlayerRideTamed
	'minecraft:behavior.raid_garden'?: RaidGarden
	'minecraft:behavior.ram_attack'?: RamAttack
	'minecraft:behavior.random_breach'?: RandomBreach
	'minecraft:behavior.random_fly'?: RandomFly
	'minecraft:behavior.random_hover'?: RandomHover
	'minecraft:behavior.random_look_around_and_sit'?: RandomLookAroundAndSit
	'minecraft:behavior.random_look_around'?: RandomLookAround
	'minecraft:behavior.random_search_and_dig'?: RandomLookAround2
	'minecraft:behavior.random_sitting'?: RandomSitting
	'minecraft:behavior.random_stroll'?: RandomStroll
	'minecraft:behavior.random_swim'?: RandomSwim
	'minecraft:behavior.ranged_attack'?: RangedAttack
	'minecraft:behavior.receive_love'?: ReceiveLove
	'minecraft:behavior.restrict_open_door'?: RestrictOpenDoor
	'minecraft:behavior.restrict_sun'?: RestrictSun
	'minecraft:behavior.rise_to_liquid_level'?: RiseToLiquidLevel
	'minecraft:behavior.roar'?: Roar
	'minecraft:behavior.roll'?: Roll
	'minecraft:behavior.run_around_like_crazy'?: RunAroundLikeCrazy
	'minecraft:behavior.scared'?: Scared
	'minecraft:behavior.send_event'?: SendEvent
	'minecraft:behavior.share_items'?: ShareItems
	'minecraft:behavior.silverfish_merge_with_stone'?: SilverfishMergeWithStone
	'minecraft:behavior.silverfish_wake_up_friends'?: SilverfishWakeUpFriends
	'minecraft:behavior.skeleton_horse_trap'?: SkeletonHorseTrap
	'minecraft:behavior.sleep'?: Sleep
	'minecraft:behavior.slime_attack'?: SlimeAttack
	'minecraft:behavior.slime_float'?: SlimeFloat
	'minecraft:behavior.slime_keep_on_jumping'?: SlimeKeepOnJumping
	'minecraft:behavior.slime_random_direction'?: SlimeRandomDirection
	'minecraft:behavior.snacking'?: Snacking
	'minecraft:behavior.sneeze'?: Sneeze
	'minecraft:behavior.sniff'?: Sniff
	'minecraft:behavior.sonic_boom'?: SonicBoom
	'minecraft:behavior.squid_dive'?: SquidDive
	'minecraft:behavior.squid_flee'?: SquidFlee
	'minecraft:behavior.squid_idle'?: SquidIdle
	'minecraft:behavior.squid_move_away_from_ground'?: SquidMoveAwayFromGround
	'minecraft:behavior.squid_out_of_water'?: SquidOutOfWater
	'minecraft:behavior.stalk_and_pounce_on_target'?: StalkAndPounceOnTarget
	'minecraft:behavior.stay_near_noteblock'?: StayNearNoteblock
	'minecraft:behavior.stay_while_sitting'?: StayWhileSitting
	'minecraft:behavior.stomp_attack'?: StompAttack
	'minecraft:behavior.stomp_turtle_egg'?: StompTurtleEgg
	'minecraft:behavior.stroll_towards_village'?: StrollTowardsVillage
	'minecraft:behavior.summon_entity'?: SummonEntity
	'minecraft:behavior.swell'?: Swell
	'minecraft:behavior.swim_idle'?: SwimIdle
	'minecraft:behavior.swim_up_for_breath'?: SwimUpForBreath
	'minecraft:behavior.swim_wander'?: SwimWander
	'minecraft:behavior.swim_with_entity'?: SwimWithEntity
	'minecraft:behavior.swoop_attack'?: SwoopAttack
	'minecraft:behavior.take_block'?: TakeBlock
	'minecraft:behavior.take_flower'?: TakeFlower
	'minecraft:behavior.teleport_to_owner'?: TeleportToOwner
	'minecraft:behavior.move_around_target'?: MoveAroundTarget
	'minecraft:behavior.target_when_pushed'?: TargetWhenPushed
	'minecraft:behavior.tempt'?: Tempt
	'minecraft:behavior.timer_flag_1'?: TimerFlag
	'minecraft:behavior.timer_flag_2'?: TimerFlag
	'minecraft:behavior.timer_flag_3'?: TimerFlag
	'minecraft:behavior.trade_interest'?: TradeInterest
	'minecraft:behavior.trade_with_player'?: TradeWithPlayer
	'minecraft:behavior.transport_items'?: TransportItems
	'minecraft:behavior.use_kinetic_weapon'?: UseKineticWeapon
	'minecraft:behavior.vex_copy_owner_target'?: VexCopyOwnerTarget
	'minecraft:behavior.vex_random_move'?: VexRandomMove
	'minecraft:behavior.wither_random_attack_pos_goal'?: WitherRandomAttackPosGoal
	'minecraft:behavior.wither_target_highest_damage'?: WitherTargetHighestDamage
	'minecraft:behavior.work'?: Work
	'minecraft:behavior.work_composter'?: WorkComposter
}

/**
 * Events for entities.
 * Title: Events
 */
export interface Events {
	/**
	 * Event called on an entity that transforms into another entity.
	 */
	'minecraft:entity_transformed'?: FCB_event_base
	/**
	 * Event called on an entity that is spawned through two entities breeding.
	 */
	'minecraft:entity_born'?: FCB_event_base
	/**
	 * Event called on an entity that is placed in the level.
	 */
	'minecraft:entity_spawned'?: FCB_event_base
	/**
	 * Event called on an entity whose fuse is lit and is ready to explode.
	 */
	'minecraft:on_prime'?: FCB_event_base
	// additionalProperties: {"$ref":"#/definitions/FCB_event_base"}
}

/**
 * Specifies the initial value of a specific attribute for an entity when spawned.
 * Title: Attribute
 */
export interface Attribute {
	/**
	 * The minimum starting health an entity has.
	 */
	min?: number
	/**
	 * The maximum starting health an entity has.
	 */
	max?: number
	/**
	 * The amount of health an entity to start with by default.
	 */
	value?: RangeAB
}

/**
 * Adds a rider to the entity. Requires `minecraft:rideable.`
 */
export type AddRider =
	| I_entry
	| {
			/**
			 * Array of riders to add to the entity
			 * Title: Riders
			 */
			riders?: readonly I_entry[]
	  }

/**
 * Causes the mob to ignore attackable targets for a given duration.
 * Title: Admire Item
 */
export interface AdmireItem {
	/**
	 * Duration, in seconds, for which mob won't admire items if it was hurt.
	 */
	cooldown_after_being_attacked?: number
	/**
	 * Duration, in seconds, that the mob is pacified.
	 */
	duration?: number
}

/**
 * Adds a timer for the entity to grow up. It can be accelerated by giving the entity the items it likes as defined by feedItems.
 * Title: Ageable
 */
export interface Ageable {
	/**
	 * List of items that the entity drops when it grows up.
	 */
	drop_items?: readonly BB[] | BB
	/**
	 * List of items that can be fed to the entity to pause growth for baby entities.
	 */
	pause_growth_items?: readonly BB[] | BB
	/**
	 * List of items that can be used to reset growth for baby entities.
	 */
	reset_growth_items?: readonly BB[] | BB
	/**
	 * Amount of time before the entity grows up, -1 for always a baby.
	 */
	duration?: number
	/**
	 * List of items that can be fed to the entity. Includes `item` for the item name and `growth` to define how much time it grows up by
	 */
	feed_items?:
		| readonly (
				| ItemIdentifier
				| {
						growth?: number
						item?: BB
						/**
						 * The feed item used will transform to this item upon successful interaction. Format: itemName:auxValue
						 * Title: Result Item
						 */
						result_item?: BB
				  }
		  )[]
		| ItemIdentifier
	/**
	 * Event to run when this entity grows up.
	 */
	grow_up?: Event
	/**
	 * Event to run when aging is reset for baby entities
	 */
	reset_growth?: Event
	/**
	 * Event to run when aging is paused for baby entities
	 */
	pause_growth?: Event
	/**
	 * List of conditions to meet so that the entity can be fed.
	 */
	interact_filters?: Filters
}

/**
 * Defines how much does air drag affects this entity.
 * Title: Air Drag Modifier
 */
export interface AirDragModifier {
	/**
	 * The higher the number, the more air drag affects this entity. A value of 1.0 means regular air drag, while 2.0 means twice as much
	 */
	value: number
}

/**
 * Sets the entity's delay between playing its ambient sound.
 * Title: Ambient Sound Interval
 */
export interface AmbientSoundInterval {
	/**
	 * Level sound event to be played as the ambient sound.
	 */
	event_name?: string
	/**
	 * List of dynamic level sound events, with conditions for choosing between them. Evaluated in order, first one wins. If none evaluate to true, 'event_name' will take precedence.
	 */
	event_names?: readonly {
		/**
		 * The condition that must be satisfied to select the given ambient sound.
		 * Title: Condition
		 */
		condition?: Molang
		/**
		 * Level sound event to be played as the ambient sound.
		 * Title: Event Name
		 */
		event_name?: string
	}[]
	/**
	 * Maximum time in seconds to randomly add to the ambient sound delay time.
	 */
	range?: number
	/**
	 * Minimum time in seconds before the entity plays its ambient sound again.
	 */
	value?: number
}

/**
 * Allows this entity to track anger towards a set of nuisances
 * Title: Anger Level
 */
export interface AngerLevel {
	/**
	 * Anger level will decay over time. Defines how often anger towards all nuisances will be decreased by one
	 */
	anger_decrement_interval?: number
	/**
	 * Anger boost applied to angry threshold when mob gets angry.
	 */
	angry_boost?: number
	/**
	 * Threshold that define when the mob is considered angry at a nuisance.
	 */
	angry_threshold?: number
	/**
	 * The default amount of annoyingness for any given nuisance. Specifies how much to raise anger level on each provocation
	 */
	default_annoyingness?: number
	/**
	 * The default amount of annoyingness for projectile nuisance. Specifies how much to raise anger level on each provocation
	 */
	default_projectile_annoyingness?: number
	/**
	 * The maximum anger level that can be reached. Applies to any nuisance
	 */
	max_anger?: number
	/**
	 * Filter that is applied to determine if a mob can be a nuisance.
	 */
	nuisance_filter?: Filters
	on_increase_sounds?: readonly {
		/**
		 * The event that will trigger the sound
		 * Title: Condition
		 */
		condition: string
		/**
		 * The sound to play
		 * Title: Sound
		 */
		sound: string
	}[]
	/**
	 * Defines if the mob should remove target if it falls below 'angry' threshold.
	 */
	remove_targets_below_angry_threshold?: boolean
}

/**
 * Defines the entity's 'angry' state using a timer.
 * Title: Angry
 */
export interface Angry {
	/**
	 * If true, other entities of the same entity definition within the broadcastRange will also become angry.
	 */
	broadcast_anger?: boolean
	/**
	 * Conditions that make this entry in the list valid.
	 */
	broadcast_filters?: Filters
	/**
	 * Filter out mob types that it should not attack while angry (other Piglins).
	 */
	filters?: Filters
	/**
	 * Distance in blocks within which other entities of the same entity definition will become angry.
	 */
	broadcast_range?: number
	/**
	 * A list of entity families to broadcast anger to.
	 */
	broadcast_targets?: readonly string[]
	/**
	 * Event to run after the number of seconds specified in duration expires (when the entity stops being "angry")
	 */
	calm_event?: Event
	/**
	 * The sound event to play when the mob is angry.
	 */
	angry_sound?: SoundEvent
	/**
	 * If true, other entities of the same entity definition within the broadcastRange will also become angry whenever this mob attacks.
	 */
	broadcast_anger_on_attack?: boolean
	/**
	 * If true, other entities of the same entity definition within the broadcastRange will also become angry whenever this mob is attacked.
	 */
	broadcast_anger_on_being_attacked?: boolean
	/**
	 * If false, when this mob is killed it does not spread its anger to other entities of the same entity definition within the broadcastRange
	 */
	broadcast_anger_when_dying?: boolean
	/**
	 * The amount of time in seconds that the entity will be angry.
	 */
	duration?: number
	/**
	 * Variance in seconds added to the duration [-delta, delta].
	 */
	duration_delta?: number
	/**
	 * The range of time in seconds to randomly wait before playing the sound again.
	 */
	sound_interval?:
		| readonly unknown[]
		| {
				/**
				 * The minimum interval.
				 * Title: Range Minimum
				 */
				range_min?: number
				/**
				 * The maximum interval.
				 * Title: Range Maximum
				 */
				range_max?: number
		  }
}

/**
 * Allows the actor to break doors assuming that that flags set up for the component to use in navigation.
 * Title: Annotation.break Door
 */
export interface AnnotationBreakDoor {
	/**
	 * The time in seconds required to break through doors.
	 */
	break_time?: number
	/**
	 * The minimum difficulty that the world must be on for this entity to break doors.
	 */
	min_difficulty?: 'peaceful' | 'easy' | 'normal' | 'hard'
}

/**
 * Allows the actor to open doors assuming that that flags set up for the component to use in navigation.
 */
export type AnnotationOpenDoor = Record<string, never>

/**
 * Controls how an entity applies knockback to a target
 * Title: Apply Knockback Rules
 */
export interface ApplyKnockbackRules {
	/**
	 * Defines how this entity behaves when leashed to another entity. A preset is selected upon leashing and remains until the entity is leashed to something else. The first preset whose "filter" conditions are met will be applied; if none match, a default configuration is used instead.
	 */
	presets?: readonly {
		/**
		 * Defines how much the target is hit backwards
		 * Title: Horizontal Power
		 */
		horizontal_power?: number
		/**
		 * Defines how much the target is hit upwards
		 * Title: Vertical Power
		 */
		vertical_power?: number
		/**
		 * Defines the target's maximum vertical upwards velocity after the target's knockback rules have been evaluated
		 * Title: Vertical Velocity Cap
		 */
		vertical_velocity_cap?: number
		/**
		 * Defines whether the target should be fully immersed in water for the knockback rules to apply
		 * Title: Check If Target Is Immersed In Water
		 */
		check_if_target_is_immersed_in_water?: boolean
		/**
		 * Conditions that need to be met for the behavior to start.
		 * Title: Filter
		 */
		filter?: Filters
		/**
		 * Scales the previous velocity of the target when hit
		 * Title: Slowdown Scale
		 */
		slowdown_scale?: number
		/**
		 * Enables scaling the magnitude of knocback based on the inverse square of the damage
		 * Title: Scale With Damage
		 */
		scale_with_damage?: boolean
		/**
		 * Handles extra knockback from enchantments, sprinting and swimming
		 * Title: EXtra Knockback Approach
		 */
		extra_knockback_approach?: 'reapply_default' | 'multiply' | 'multiply_reduced'
		/**
		 * Provides more intuitive control over how knockback is applied
		 * Title: Knockback Mode
		 */
		knockback_mode?: 'relative_horizontal' | 'hit_direction'
	}[]
}

/**
 * A component that does damage to entities that get within range.
 * Title: Area Attack
 */
export interface AreaAttack {
	/**
	 * The type of damage that is applied to entities that enter the damage range.
	 */
	cause?: EntityDamageSource
	/**
	 * Attack cooldown (in seconds) for how often this entity can attack a target.
	 */
	damage_cooldown?: number
	/**
	 * How much damage per tick is applied to entities that enter the damage range.
	 */
	damage_per_tick?: number
	/**
	 * How close a hostile entity must be to have the damage applied.
	 */
	damage_range?: number
	/**
	 * The set of entities that are valid to apply the damage to when within range.
	 */
	entity_filter?: Filters
	/**
	 * If the entity should play their attack sound when attacking a target.
	 */
	play_attack_sound?: boolean
	/**
	 * If the entity should use itself as the damage source when attacking a target.
	 */
	use_self_as_damage_source?: boolean
	/**
	 * A localization key to use as the death message when the area attack kills an entity. If empty, the default death message for the damage cause is used.
	 */
	death_message_override?: string
}

/**
 * Adds a cooldown to a mob. The intention of this cooldown is to be used to prevent the mob from attempting to aquire new attack targets.
 * Title: Attack Cooldown
 */
export interface AttackCooldown {
	/**
	 * Event to be run when the cooldown is complete.
	 */
	attack_cooldown_complete_event?: Trigger2
	/**
	 * Amount of time in seconds for the cooldown. Can be specified as a number or a pair of numbers (Minimum and max).
	 */
	attack_cooldown_time?: readonly unknown[] | number
}

/**
 * Defines an entity's melee attack and any additional effects on it.
 * Title: Attack
 */
export interface Attack {
	/**
	 * Range of the random amount of damage the melee attack deals. A negative value can heal the entity instead of hurting it.
	 */
	damage: number | BDB
	/**
	 * Identifier of the status ailment to apply to an entity attacked by this entity's melee attack.
	 */
	effect_name?: Effect
	/**
	 * Duration in seconds of the status ailment applied to the damaged entity.
	 */
	effect_duration?: number | 'infinite'
	/**
	 * Amplifier level (potion tier) of the status ailment applied to the damaged entity. Higher values increase the strength of the effect.
	 */
	effect_amplifier?: number
}

/**
 * allows the entity to have a balloon attached and defines the conditions and events for the entity when is ballooned.
 * Title: Balloonable
 */
export interface Balloonable {
	/**
	 * Distance in blocks where the 'spring' effect lifts the entity.
	 */
	soft_distance?: number
	/**
	 * Distance in blocks where the balloon breaks.
	 */
	max_distance?: number
	/**
	 * Event to call when the entity is ballooned.
	 */
	on_balloon?: string
	/**
	 * Event to call when the entity is unballooned.
	 */
	on_unballoon?: string
	/**
	 * Mass that the entity has when computing balloon pull forces.
	 */
	mass?: number
}

/**
 * Enables the component to drop an item as a barter exchange.
 * Title: Barter
 */
export interface Barter {
	/**
	 * Loot table that's used to drop a random item.
	 */
	barter_table?: string
	/**
	 * Duration, in seconds, for which mob won't barter items if it was hurt.
	 */
	cooldown_after_being_attacked?: number
}

/**
 * Allows the player to detect and manuever on the scaffolding block.
 */
export type BlockClimber = Record<string, never>

/**
 * Prevents specified blocks from contributing to this entity's block movement slowdown. It does not cause other blocks to apply slowdown
 * Title: Block Movement Slowdown Immunity
 */
export interface BlockMovementSlowdownImmunity {
	/**
	 * List of block descriptors whose existing movement slowdown contribution should be ignored. If omitted or empty, no contributions are ignored.
	 */
	blocks?: readonly BlockReference[]
}

/**
 * Fires off a specified event when a block in the block list is broken within the sensor range.
 * Title: Block Sensor
 */
export interface BlockSensor {
	/**
	 * The maximum radial distance in which a specified block can be detected. The biggest radius is 32.0.
	 */
	sensor_radius?: number
	/**
	 * Blocks that will trigger the component when broken and what event will trigger.
	 */
	on_break?: readonly {
		/**
		 * List of blocks that will trigger the sensor.
		 * Title: Block List
		 */
		block_list?: readonly BlockIdentifier[]
		/**
		 * Event to run when a block breaks.
		 * Title: On Block Broken
		 */
		on_block_broken?: string
	}[]
	/**
	 * List of sources that break the block to listen for. If none are specified, all block breaks will be detected.
	 */
	sources?: readonly Filters[]
}

/**
 * Causes the entity's body to always be automatically rotated to align with the entity's head. Does not override the "minecraft:body_rotation_blocked" component.
 */
export type BodyRotationAlwaysFollowsHead = Record<string, never>

/**
 * When set, the entity will no longer visually rotate their body to match their facing direction.
 */
export type BodyRotationBlocked = Record<string, never>

/**
 * Defines the conditions and behavior of a rideable entity's boost.
 * Title: Boostable
 */
export interface Boostable {
	/**
	 * Time in seconds for the boost.
	 */
	duration?: number
	/**
	 * Factor by which the entity's normal speed increases. E.g. 2.0 means go twice as fast.
	 */
	speed_multiplier?: number
	/**
	 * List of items that can be used to boost while riding this entity.
	 */
	boost_items?: readonly {
		/**
		 * This is the damage that the item will take each time it is used.
		 * Title: Damage
		 */
		damage?: number
		/**
		 * Name of the item that can be used to boost.
		 * Title: Item
		 */
		item?: BB
		/**
		 * The item used to boost will become this item once it is used up.
		 * Title: Replace Item
		 */
		replace_item?: BB
	}[]
}

/**
 * The current state of the boss for updating the boss HUD.
 * Title: Boss
 */
export interface Boss {
	/**
	 * The Maximum distance from the boss at which the boss's health bar is present on the players screen.
	 */
	hud_range?: number
	/**
	 * The name that will be displayed above the boss's health bar.
	 */
	name?: string
	/**
	 * Whether the sky should darken in the presence of the boss.
	 */
	should_darken_sky?: boolean
}

/**
 * Controls how an entity bounces when colliding with surfaces
 * Title: Bounciness
 */
export interface Bounciness {
	/**
	 * Defines the bounce strength. 0 results in no bounce while 1 results in a perfectly elastic collision with full energy preservation.
	 */
	value: number
}

/**
 * Specifies the blocks that this entity can break as it moves around.
 * Title: Break Blocks
 */
export interface BreakBlocks {
	/**
	 * A list of the blocks that can be broken as this entity moves around.
	 */
	breakable_blocks?: readonly BlockName[]
}

/**
 * Defines what blocks this entity can breathe in and gives them the ability to suffocate.
 * Title: Breathable
 */
export interface Breathable {
	/**
	 * Time in seconds the entity can hold its breath.
	 */
	total_supply?: number
	/**
	 * Time in seconds between suffocation damage.
	 */
	suffocate_time?: number
	/**
	 * Time in seconds to recover breath to maximum.
	 */
	inhale_time?: number
	/**
	 * If true, this entity can breathe in air.
	 */
	breathes_air?: boolean
	/**
	 * If true, this entity can breathe in water.
	 */
	breathes_water?: boolean
	/**
	 * If true, water-only breathers will take Dehydration damage when out of water.
	 */
	can_dehydrate?: boolean
	/**
	 * If true, this entity can breathe in lava.
	 */
	breathes_lava?: boolean
	/**
	 * If true, this entity can breathe in solid blocks.
	 */
	breathes_solids?: boolean
	/**
	 * If true, this entity will have visible bubbles while in water.
	 */
	generates_bubbles?: boolean
	/**
	 * List of blocks this entity can breathe in, in addition to the above.
	 */
	breathe_blocks?: readonly BlockReference[]
	/**
	 * List of blocks this entity can't breathe in, in addition to the above.
	 */
	non_breathe_blocks?: readonly BlockReference[]
}

/**
 * Defines the way an entity can get into the `love` state.
 * Title: Breedable
 */
export interface Breedable {
	/**
	 * If true, entities can breed while sitting.
	 */
	allow_sitting?: boolean
	/**
	 * Time in seconds before the Entity can breed again.
	 */
	breed_cooldown?: number
	/**
	 * The list of items that can be used to get the entity into the `love` state.
	 */
	breed_items?:
		| readonly (
				| ItemIdentifier
				| {
						item?: BB
						/**
						 * The item used will transform to this item upon successful interaction. Format: itemName:auxValue
						 * Title: Result Item
						 */
						result_item?: BB
				  }
		  )[]
		| BB
	/**
	 * The list of entity definitions that this entity can breed with.
	 */
	breeds_with?: BEH_breeds_with_spec | readonly BEH_breeds_with_spec[]
	/**
	 * If true, the entity will become pregnant instead of spawning a baby.
	 */
	causes_pregnancy?: boolean
	/**
	 * The list of nearby block requirements to get the entity into the `love` state.
	 */
	environment_requirements?: EnvironmentRequirements | readonly EnvironmentRequirements[]
	/**
	 * Chance that up to 16 babies will spawn between 0.0 and 1.0, where 1.0 is 100%.
	 */
	extra_baby_chance?: number
	/**
	 * The filters to run when attempting to fall in love.
	 */
	love_filters?: Filters
	/**
	 * If true, the entity needs to be at full health before it can breed.
	 */
	require_full_health?: boolean
	/**
	 * If true, the entities need to be tamed first before they can breed.
	 */
	require_tame?: boolean
}

/**
 * Defines the way an entity can get into the 'bribed' state.
 * Title: Bribeable
 */
export interface Bribeable {
	/**
	 * Time in seconds before the Entity can be bribed again.
	 */
	bribe_cooldown?: number
	/**
	 * The list of items that can be used to bribe the entity.
	 */
	bribe_items?: readonly BB[]
}

/**
 * Enables an entity to float on the specified liquid blocks.
 * Title: Buoyant
 */
export interface Buoyant {
	/**
	 * Base buoyancy used to calculate how much will a mob float.
	 */
	base_buoyancy?: number
	/**
	 * Applies gravity each tick. Causes more of a wave simulation, but will cause more gravity to be applied outside liquids.
	 */
	apply_gravity?: boolean
	/**
	 * Base buoyancy used to calculate how much will a mob float.
	 */
	buoyancy?: number
	/**
	 * Probability for a big wave hitting the entity. Only used if `simulate_waves` is true.
	 */
	big_wave_probability?: number
	/**
	 * Multiplier for the speed to make a big wave. Triggered depending on `big_wave_probability`.
	 */
	big_wave_speed?: number
	/**
	 * How much an actor will be dragged down when the Buoyancy Component is removed.
	 */
	drag_down_on_buoyancy_removed?: number
	/**
	 * List of blocks this entity can float on. Must be a liquid block.
	 */
	liquid_blocks?: readonly BlockReference[]
	/**
	 * Type of vertical movement applied to the entity
	 */
	movement_type?: 'waves' | 'bobbing' | 'none'
	/**
	 * Defines whether the entity can move out of a liquid block to a neighboring solid block if pushed against it
	 */
	can_auto_step_from_liquid?: boolean
}

/**
 * Specifies if/how a mob burns in daylight.
 */
export type BurnsInDaylight =
	| boolean
	| {
			/**
			 * Allows specifying an equipment slot that should provide protection from burning in daylight
			 * Title: Protection Slot
			 */
			protection_slot?:
				| 'slot.armor.head'
				| 'slot.armor.chest'
				| 'slot.armor.legs'
				| 'slot.armor.feet'
				| 'slot.armor.body'
				| 'slot.weapon.offhand'
				| 'slot.weapon.mainhand'
	  }

/**
 * Allows this entity to climb up ladders.
 */
export type CanClimb = Record<string, never>

/**
 * Marks the entity as being able to fly, the pathfinder won't be restricted to paths where a solid block is required underneath it.
 */
export type CanFly = Record<string, unknown> | boolean

/**
 * Sets that this entity can join a raid.
 */
export type CanJoinRaid = Record<string, never>

/**
 * Allows the entity to power jump like the horse does in vanilla.
 */
export type CanPowerJump = Record<string, never>

/**
 * Defines whether a mob can stand on brittle ice without it cracking.
 */
export type CanStandOnBrittleIce = Record<string, unknown>

/**
 * Defines whether an entity can stand on powder snow without sinking
 */
export type CanStandOnPowderSnow = Record<string, never>

/**
 * When set, blocks entities from attacking the owner entity unless they have the "minecraft:ignore_cannot_be_attacked" component.
 */
export type CannotBeAttacked = Record<string, never>

/**
 * Specifies hunt celebration behavior.
 * Title: Celebrate Hunt
 */
export interface CelebrateHunt {
	/**
	 * If true, celebration will be broadcasted to other entities in the radius.
	 */
	broadcast?: boolean
	/**
	 * The list of conditions that target of hunt must satisfy to initiate celebration.
	 */
	celebration_targets?: Filters
	/**
	 * The sound event to play when the mob is celebrating.
	 */
	celebrate_sound?: SoundEvent
	/**
	 * Duration, in seconds, of celebration.
	 */
	duration?: number
	/**
	 * If broadcast is enabled, specifies the radius in which it will notify other entities for celebration.
	 */
	radius?: number
	/**
	 * The range of time in seconds to randomly wait before playing the sound again.
	 */
	sound_interval?:
		| readonly unknown[]
		| number
		| {
				/**
				 * Minimum.
				 * Title: Minimum
				 */
				range_min?: number
				/**
				 * Maximum.
				 * Title: Maximum
				 */
				range_max?: number
		  }
}

/**
 * Sets the width and height of the Entity's collision box.
 * Title: Collision Box
 */
export interface CollisionBox {
	/**
	 * Height of the collision box in blocks. A negative value will be assumed to be 0.
	 */
	height?: number
	/**
	 * Width of the collision box in blocks. A negative value will be assumed to be 0.
	 */
	width?: number
}

/**
 * Defines the entity's color. Only works on vanilla entities that have predefined color values (sheep, llama, shulker).
 * Title: Color
 */
export interface Color {
	/**
	 * The Palette Color value of the entity.
	 */
	value?: number
}

/**
 * Defines the entity's second texture color. Only works on vanilla entities that have a second predefined color values (tropical fish).
 * Title: Color.0
 */
export interface Color0 {
	/**
	 * The second Palette Color value of the entity.
	 */
	value?: number
}

/**
 * Gives Regeneration I and removes Mining Fatigue from the mob that kills the Actor`s attack target.
 * Title: Combat Regeneration
 */
export interface CombatRegeneration {
	/**
	 * Determines if the mob will grant mobs of the same type combat buffs if they kill the target.
	 */
	apply_to_family?: boolean
	/**
	 * Determines if the mob will grant itself the combat buffs if it kills the target.
	 */
	apply_to_self?: boolean
	/**
	 * The duration in seconds of Regeneration I added to the mob.
	 */
	regeneration_duration?: number | 'infinite'
}

/**
 * Defines the Conditional Spatial Update Bandwidth Optimizations of this entity.
 * Title: Conditional Bandwidth Optimization
 */
export interface ConditionalBandwidthOptimization {
	/**
	 * The object containing the conditional bandwidth optimization values.
	 */
	conditional_values?: readonly {
		/**
		 * In relation to the optimization value, determines the maximum ticks spatial update packets can be not sent.
		 * Title: Maximum Dropped Ticks
		 */
		max_dropped_ticks?: number
		/**
		 * The maximum distance considered during bandwidth optimizations. Any value below the Maximum is interpolated to find optimization, and any value greater than or equal to this Maximum results in Maximum optimization.
		 * Title: Maximum Optimized Distance
		 */
		max_optimized_distance?: number
		/**
		 * When set to true, smaller motion packets will be sent during drop packet intervals, resulting in the same amount of packets being sent as without optimizations but with much less data being sent. This should be used when actors are travelling very quickly or teleporting to prevent visual oddities.
		 * Title: Use Motion Prediction Hints
		 */
		use_motion_prediction_hints?: boolean
		/**
		 * Conditions that must be met for these optimization values to be used.
		 * Title: Conditional Values
		 */
		conditional_values?: readonly Filters[]
	}[]
	/**
	 * The object containing the default bandwidth optimization values.
	 */
	default_values?: {
		/**
		 * In relation to the optimization value, determines the maximum ticks spatial update packets can be not sent.
		 * Title: Maximum Dropped Ticks
		 */
		max_dropped_ticks?: number
		/**
		 * The maximum distance considered during bandwidth optimizations. Any value below the Maximum is interpolated to find optimization, and any value greater than or equal to this Maximum results in Maximum optimization.
		 * Title: Maximum Optimized Distance
		 */
		max_optimized_distance?: number
		/**
		 * When set to true, smaller motion packets will be sent during drop packet intervals, resulting in the same amount of packets being sent as without optimizations but with much less data being sent. This should be used when actors are travelling very quickly or teleporting to prevent visual oddities.
		 * Title: Use Motion Prediction Hints
		 */
		use_motion_prediction_hints?: boolean
	}
}

/**
 * List of hitboxes for melee and ranged hits against the entity.
 * Title: Custom Hit Test
 */
export interface CustomHitTest {
	/**
	 * Defines a hitbox size and pivot to test against.
	 */
	hitboxes?: readonly {
		/**
		 * Height of the hitbox in blocks. A negative value will be assumed to be 0.
		 * Title: Width
		 */
		width?: number
		/**
		 * Width and Depth of the hitbox in blocks. A negative value will be assumed to be 0.
		 * Title: Height
		 */
		height?: number
		/**
		 * The offset from the entity's anchor where the hitbox will spawn.
		 * Title: Pivot
		 */
		pivot?: readonly unknown[]
	}[]
}

/**
 * Applies defined amount of damage to the entity at specified intervals.
 * Title: Damage Over Time
 */
export interface DamageOverTime {
	/**
	 * Amount of damage caused each hurt.
	 */
	damage_per_hurt?: number
	/**
	 * Time in seconds between damage.
	 */
	time_between_hurt?: number
}

/**
 * Defines what events to call when this entity is damaged by specific entities or items.
 * Title: Damage Sensor
 */
export interface DamageSensor {
	/**
	 * The list of triggers that fire when the environment conditions match the given filter criteria.
	 */
	triggers?: readonly Triggers[] | Triggers
}

/**
 * Ability for a ridable entity to dash.
 * Title: Dash Action
 */
export interface DashAction {
	/**
	 * Whether the entity can dash underwater.
	 */
	can_dash_underwater?: boolean
	/**
	 * The dash cooldown in seconds.
	 */
	cooldown_time?: number
	/**
	 * Horizontal momentum of the dash.
	 */
	horizontal_momentum?: number
	/**
	 * Vertical momentum of the dash.
	 */
	vertical_momentum?: number
	/**
	 * Should the momentum be applied in the direction of the 'entity' or 'passenger'. When 'entity' is used the momentum is applied horizontally according to the direction the entity is looking, using only the entity's yaw. When 'passenger' is used the momentum will be applied in the direction the controlling passenger is looking, using the passenger's pitch and yaw.
	 */
	direction?: 'entity' | 'passenger'
}

/**
 * Sets this entity's default head rotation angle.
 * Title: Default Look Angle
 */
export interface DefaultLookAngle {
	/**
	 * Angle in degrees.
	 */
	value?: number
}

/**
 * Despawns the Actor when the despawn rules or optional filters evaluate to true.
 * Title: Despawn
 */
export interface Despawn {
	/**
	 * Determines if `min_range_random_chance` is used in the standard despawn rules.
	 */
	despawn_from_chance?: boolean
	/**
	 * Defines the minimum and maximum distance for despawn to occur.
	 */
	despawn_from_distance?: {
		/**
		 * Maximum distance for standard despawn rules to instantly despawn the mob.
		 * Title: Maximum Distance
		 */
		max_distance?: number
		/**
		 * Minimum distance for standard despawn rules to try to despawn the mob.
		 * Title: Minimum Distance
		 */
		min_distance?: number
	}
	/**
	 * Determines if the `min_range_inactivity_timer` is used in the standard despawn rules.
	 */
	despawn_from_inactivity?: boolean
	/**
	 * Determines if the mob is instantly despawned at the edge of simulation distance in the standard despawn rules.
	 */
	despawn_from_simulation_edge?: boolean
	/**
	 * The list of conditions that must be satisfied before the Actor is despawned. If a filter is defined then standard despawn rules are ignored.
	 */
	filters?: Filters
	/**
	 * The amount of time in seconds that the mob must be inactive.
	 */
	min_range_inactivity_timer?: number
	/**
	 * A random chance between 1 and the given value.
	 */
	min_range_random_chance?: number
	/**
	 * If true, all entities linked to this entity in a child relationship (eg. leashed) will also be despawned.
	 */
	remove_child_entities?: boolean
}

/**
 * Restricts entities from moving between dimensions when using Minecraft portals, keeping them bound to their current dimension.
 */
export type DimensionBound = Record<string, never>

/**
 * Adds a timer for drying out that will count down and fire `dried_out_event` or will stop as soon as the entity will get under rain or water and fire `stopped_drying_out_event`.
 * Title: Drying Out Timer
 */
export interface DryingOutTimer {
	/**
	 * Event to fire when the drying out time runs out.
	 */
	dried_out_event?: Event
	/**
	 * Event to fire when entity was already dried out but received increase in water supply.
	 */
	recover_after_dried_out_event?: Event
	/**
	 * Event to fire when entity stopped drying out, for example got into water or under rain.
	 */
	stopped_drying_out_event?: Event
	/**
	 * Amount of time in seconds to dry out fully.
	 */
	total_time?: number
	/**
	 * Optional amount of additional time in seconds given by using splash water bottle on entity.
	 */
	water_bottle_refill_time?: number
}

/**
 * Allows a mob to join and migrate between villages and other dwellings.
 * Title: Dweller
 */
export interface Dweller {
	/**
	 * The type of dwelling the mob wishes to join. Current Types: village
	 */
	dwelling_type?: 'village'
	/**
	 * The role of which the mob plays in the dwelling. Current Roles: inhabitant, defender, hostile, passive.
	 */
	dweller_role?: 'inhabitant' | 'defender' | 'hostile' | 'passive'
	/**
	 * How often the mob checks on their dwelling status in ticks. Positive values only.
	 */
	update_interval_base?: number
	/**
	 * The variant value in ticks that will be added to the update_interval_base.
	 */
	update_interval_variant?: number
	/**
	 * Whether or not the mob can find and add POI's to the dwelling.
	 */
	can_find_poi?: boolean
	/**
	 * How much reputation should the players be rewarded on first founding?.
	 */
	first_founding_reward?: number
	/**
	 * Can this mob migrate between dwellings? Or does it only have its initial dwelling?.
	 */
	can_migrate?: boolean
	/**
	 * A padding distance for checking if the mob is within the dwelling.
	 */
	dwelling_bounds_tolerance?: number
	/**
	 * Allows the user to define a starting profession for this particular Dweller, instead of letting them choose organically. (They still need to gain experience from trading before this takes effect.)
	 */
	preferred_profession?: string
}

/**
 * Defines this entity's ability to trade with players.
 * Title: Economy Trade Table
 */
export interface EconomyTradeTable {
	/**
	 * Determines when the mob transforms, if the trades should be converted when the new mob has a economy_trade_table. When the trades are converted, the mob will generate a new trade list with their new trade table, but then it will try to convert any of the same trades over to have the same enchantments and user data. For example, if the original has a Emerald to Enchanted Iron Sword (Sharpness 1), and the new trade also has an Emerald for Enchanted Iron Sword, then the enchantment will be Sharpness 1.
	 */
	convert_trades_economy?: boolean
	/**
	 * How much should the discount be modified by when the player has cured the Zombie Villager. Can be specified as a pair of numbers (low-tier trade discount and high-tier trade discount)
	 */
	cured_discount?: BHE
	/**
	 * Name to be displayed while trading with this entity.
	 */
	display_name?: string
	/**
	 * Used in legacy prices to determine how much should Demand be modified by when the player has the Hero of the Village mob effect.
	 */
	hero_demand_discount?: number
	/**
	 * The Maximum the discount can be modified by when the player has cured the Zombie Villager. Can be specified as a pair of numbers (low-tier trade discount and high-tier trade discount)
	 */
	max_cured_discount?: BHE
	/**
	 * The Maximum the discount can be modified by when the player has cured a nearby Zombie Villager.
	 */
	max_nearby_cured_discount?: number
	/**
	 * How much should the discount be modified by when the player has cured a nearby Zombie Villager.
	 */
	nearby_cured_discount?: number
	/**
	 * Used to determine if trading with entity opens the new trade screen.
	 */
	new_screen?: boolean
	/**
	 * Determines if the trades should persist when the mob transforms. This makes it so that the next time the mob is transformed to something with a trade_table or economy_trade_table, then it keeps their trades.
	 */
	persist_trades?: boolean
	/**
	 * Show an in game trade screen when interacting with the mob.
	 */
	show_trade_screen?: boolean
	/**
	 * File path relative to the resource pack root for this entity's trades.
	 */
	table?: string
	/**
	 * Determines whether the legacy formula is used to determines the trade prices.
	 */
	use_legacy_price_formula?: boolean
}

/**
 * Keeps the entity's rotation aligned with its head after look behaviors run. This overrides the yaw set by movement components, so it is intended for entities that turn in place.
 */
export type EntityRotationAlwaysFollowsHead = Record<string, unknown>

/**
 * A component that fires an event when a set of conditions are met by other entities within the defined range.
 */
export type EntitySensor2 =
	| (EntitySensor & {
			/**
			 * If true the sensor range is additive on top of the entity's size.
			 * Title: Relative Range
			 */
			relative_range?: boolean
	  })
	| {
			/**
			 * The list of subsensors.
			 * Title: Subsensors
			 */
			subsensors?: readonly EntitySensor[]
			/**
			 * If true the sensor range is additive on top of the entity's size.
			 * Title: Relative Range
			 */
			relative_range?: boolean
			/**
			 * Limits the search to Players only for all subsensors.
			 * Title: Find Players Only
			 */
			find_players_only?: boolean
	  }

/**
 * Creates a trigger based on environment conditions.
 * Title: Environment Sensor
 */
export interface EnvironmentSensor {
	/**
	 * The list of triggers that fire when the environment conditions match the given filter criteria.
	 */
	triggers?: Trigger2
}

/**
 * The entity puts on the desired equipment.
 * Title: Equip Item
 */
export interface EquipItem {
	/**
	 * List of items that the entity should not equip.
	 */
	excluded_items?: readonly BB[]
	/**
	 * Specifies if equipped armor should be added to the armor slot or hand slot
	 */
	can_wear_armor?: boolean
}

/**
 * Sets the equipment table to use for the entity.
 * Title: Equipment
 */
export interface Equipment {
	/**
	 * A list of slots with the chance to drop an equipped item from that slot.
	 */
	slot_drop_chance?: readonly {
		/**
		 * The chance that the item in this slot will drop.
		 * Title: Drop Chance
		 */
		drop_chance?: number
		/**
		 * The slot in which the item will drop from.
		 * Title: Slot
		 */
		slot?: string
	}[]
	/**
	 * The file path to the equipment table, relative to the behavior pack's root.
	 */
	table?: LootTableIdentifier
}

/**
 * Defines an entity's behavior for having items equipped to it.
 * Title: Equippable
 */
export interface Equippable {
	/**
	 * List of slots and the item that can be equipped.
	 */
	slots?: readonly {
		/**
		 * The slot number of this slot.
		 * Title: Slot
		 */
		slot?: number
		/**
		 * The list of items that can go in this slot.
		 * Title: Accepted Items
		 */
		accepted_items?: readonly BB[]
		/**
		 * Identifier of the item that can be equipped for this slot.
		 * Title: Item
		 */
		item?: BB
		/**
		 * Text to be displayed when the entity can be equipped with this item when playing with Touch-screen controls.
		 * Title: Interact Text
		 */
		interact_text?: string
		/**
		 * Event to trigger when this entity is equipped with this item.
		 * Title: On Equip
		 */
		on_equip?: Event
		/**
		 * Event to trigger when this item is removed from this entity.
		 * Title: On Unequip
		 */
		on_unequip?: Event
	}[]
}

/**
 * Defines how much exhaustion each player action should take.
 * Title: Exhaustion Values
 */
export interface ExhaustionValues {
	/**
	 * Amount of exhaustion applied when attacking.
	 */
	attack?: number
	/**
	 * Amount of exhaustion applied when taking damage.
	 */
	damage?: number
	/**
	 * Amount of exhaustion applied when healed through food regeneration.
	 */
	heal?: number
	/**
	 * Amount of exhaustion applied when jumping.
	 */
	jump?: number
	/**
	 * Amount of exhaustion applied when triggering the lunge enchantment, multiplied by the enchantment level.
	 */
	lunge?: number
	/**
	 * Amount of exhaustion applied when mining.
	 */
	mine?: number
	/**
	 * Amount of exhaustion applied when sprinting.
	 */
	sprint?: number
	/**
	 * Amount of exhaustion applied when sprint jumping.
	 */
	sprint_jump?: number
	/**
	 * Amount of exhaustion applied when swimming.
	 */
	swim?: number
	/**
	 * Amount of exhaustion applied when walking.
	 */
	walk?: number
}

/**
 * Defines the amount of experience rewarded when the entity dies or is successfully bred.
 * Title: Experience Reward
 */
export interface ExperienceReward {
	/**
	 * A molang expression defining the amount of experience rewarded when this entity is successfully bred. An array of expressions adds each expression's result together for a final total.
	 */
	on_bred?: unknown
	/**
	 * A molang expression defining the amount of experience rewarded when this entity dies. An array of expressions adds each expression's result together for a final total.
	 */
	on_death?: unknown
}

/**
 * Defines how the entity explodes.
 * Title: Explode
 */
export interface Explode {
	/**
	 * If true, the explosion will affect blocks and entities under water.
	 */
	allow_underwater?: boolean
	/**
	 * If true, the explosion will destroy blocks in the explosion radius.
	 */
	breaks_blocks?: boolean
	/**
	 * If true, blocks in the explosion radius will be set on fire.
	 */
	causes_fire?: boolean
	/**
	 * A scale factor applied to the explosion's damage to entities. A value of 0 prevents the explosion from dealing any damage. Negative values cause the explosion to heal entities instead.
	 */
	damage_scaling?: number
	/**
	 * If true, whether the explosion breaks blocks is affected by the mob griefing game rule.
	 */
	destroy_affected_by_griefing?: boolean
	/**
	 * If true, whether the explosion causes fire is affected by the mob griefing game rule.
	 */
	fire_affected_by_griefing?: boolean
	/**
	 * The range for the random amount of time the fuse will be lit before exploding, a negative value means the explosion will be immediate.
	 */
	fuse_length?: readonly unknown[] | number
	/**
	 * If true, the fuse is already lit when this component is added to the entity.
	 */
	fuse_lit?: boolean
	/**
	 * A scale factor applied to the knockback force caused by the explosion.
	 */
	knockback_scaling?: number
	/**
	 * A blocks explosion resistance will be capped at this value when an explosion occurs.
	 */
	max_resistance?: number
	/**
	 * Defines whether the explosion should apply fall damage negation to Players above the point of collision.
	 */
	negates_fall_damage?: boolean
	/**
	 * The name of the particle effect to use.
	 */
	particle_effect?: 'explosion' | 'wind_burst' | 'breeze_wind_burst'
	/**
	 * The radius of the explosion in blocks and the amount of damage the explosion deals.
	 */
	power?: number
	/**
	 * The name of the sound effect played when the explosion triggers.
	 */
	sound_effect?: string
	/**
	 * If true, the explosion will toggle blocks in the explosion radius.
	 */
	toggles_blocks?: boolean
}

/**
 * UNDOCUMENTED.
 * Title: Fall Damage
 */
export interface FallDamage {
	/**
	 * UNDOCUMENTED: value.
	 */
	value?: number
}

/**
 * Sets that this entity doesn't take damage from fire.
 */
export type FireImmune = Record<string, never>

/**
 * Sets that this entity can float in liquid blocks.
 */
export type FloatsInLiquid = Record<string, never>

/**
 * Allows entities to flock in groups in water or not.
 * Title: Flocking
 */
export interface Flocking {
	/**
	 * The amount of blocks away the entity will look at to push away from.
	 */
	block_distance?: number
	/**
	 * The weight of the push back away from blocks.
	 */
	block_weight?: number
	/**
	 * The amount of push back given to a flocker that breaches out of the water.
	 */
	breach_influence?: number
	/**
	 * The threshold in which to start applying cohesion.
	 */
	cohesion_threshold?: number
	/**
	 * The weight applied for the cohesion steering of the flock.
	 */
	cohesion_weight?: number
	/**
	 * The weight on which to apply on the goal output.
	 */
	goal_weight?: number
	/**
	 * Determines the high bound amount of entities that can be allowed in the flock.
	 */
	high_flock_limit?: number
	/**
	 * Tells the Flocking Component if the entity exists in water.
	 */
	in_water?: boolean
	/**
	 * The area around the entity that allows others to be added to the flock.
	 */
	influence_radius?: number
	/**
	 * The distance in which the flocker will stop applying cohesion.
	 */
	innner_cohesion_threshold?: number
	/**
	 * The percentage chance between 0-1 that a fish will spawn and not want to join flocks. Invalid values will be capped at the end points.
	 */
	loner_chance?: number
	/**
	 * Determines the low bound amount of entities that can be allowed in the flock.
	 */
	low_flock_limit?: number
	/**
	 * Tells the flockers that they can only match similar entities that also match the variant, mark variants, and color data of the other potential flockers.
	 */
	match_variants?: boolean
	/**
	 * The Maximum height allowable in the air or water.
	 */
	max_height?: number
	/**
	 * The Minimum height allowable in the air or water.
	 */
	min_height?: number
	/**
	 * The distance that is determined to be to close to another flocking and to start applying separation.
	 */
	separation_threshold?: number
	/**
	 * The weight applied to the separation of the flock.
	 */
	separation_weight?: number
	/**
	 * Tells the flockers that they will follow flocks based on the center of mass.
	 */
	use_center_of_mass?: boolean
}

/**
 * Speed in Blocks that this entity flies at.
 * Title: Flying Speed
 */
export interface FlyingSpeed {
	/**
	 * Flying speed in blocks per tick.
	 */
	value?: number
}

/**
 * Defines how much does friction affect this entity.
 * Title: Friction Modifier
 */
export interface FrictionModifier {
	/**
	 * The higher the number, the more the friction affects this entity. A value of 1.0 means regular friction, while 2.0 means twice as much
	 */
	value?: number
}

/**
 * Allows an entity to emit `entityMove`, `swim` and `flap` game events, depending on the block the entity is moving through. It is added by default to every mob. Add it again to override its behavior.
 * Title: Game Event Movement Tracking
 */
export interface GameEventMovementTracking {
	/**
	 * If true, the `flap` game event will be emitted when the entity moves through air.
	 */
	emit_flap?: boolean
	/**
	 * If true, the `entityMove` game event will be emitted when the entity moves on ground or through a solid.
	 */
	emit_move?: boolean
	/**
	 * If true, the `swim` game event will be emitted when the entity moves through a liquid.
	 */
	emit_swim?: boolean
}

/**
 * Defines the way a mob's genes and alleles are passed on to it's offspring, and how those traits manifest in the child. Compatible parent genes are crossed together, the alleles are handed down from the parents to the child, and any matching genetic variants fire off JSON events to modify the child and express the traits.
 * Title: Genetics
 */
export interface Genetics {
	/**
	 * Chance that an allele will be replaced with a random one instead of the parent's allele during birth.
	 */
	mutation_rate?: number
	/**
	 * The list of genes that this entity has and will cross with a partner during breeding.
	 */
	genes?: readonly {
		/**
		 * The range of positive integer allele values for this gene. Spawned mobs will have a random number in this range assigned to them.
		 * Title: Allele Range
		 */
		allele_range?: Range
		/**
		 * The list of genetic variants for this gene. These check for particular allele combinations and fire events when all of them are satisfied.
		 * Title: Genetic Variants
		 */
		genetic_variants?: readonly {
			/**
			 * Event to run when this mob is created and matches the above allele conditions.
			 * Title: Brith Event
			 */
			birth_event?: Event
			/**
			 * If this value is non-negative, compare both the mob's main and hidden alleles with this value for a match with both. Can also be a range of integers.
			 * Title: Both Allele
			 */
			both_allele?: Range
			/**
			 * If this value is non-negative, compare both the mob's main and hidden alleles with this value for a match with either. Can also be a range of integers.
			 * Title: Either Allele
			 */
			either_allele?: number
			/**
			 * If this value is non-negative, compare the mob's hidden allele with this value for a match. Can also be a range of integers.
			 * Title: Hidden Allele
			 */
			hidden_allele?: number
			/**
			 * If this value is non-negative, compare the mob's main allele with this value for a match. Can also be a range of integers.
			 * Title: Main Allele
			 */
			main_allele?: Range
			/**
			 * If this value is non-negative, overrides the chance for this gene that an allele will be replaced with a random one instead of the parent's allele during birth. Non-negative values greater than 1 will be the same as the value 1.
			 * Title: Mutation Rate
			 */
			mutation_rate?: number
		}[]
		/**
		 * The name of the gene.
		 * Title: Name
		 */
		name?: string
	}[]
}

/**
 * Defines sets of items that can be used to trigger events when used on this entity. The item will also be taken and placed in the entity's inventory.
 * Title: Giveable
 */
export interface Giveable {
	/**
	 * Defines sets of items that can be used to trigger events when used on this entity. The item will also be taken and placed in the entity's inventory.
	 */
	triggers?: {
		/**
		 * An optional cool down in seconds to prevent spamming interactions.
		 * Title: Cooldown
		 */
		cooldown?: number
		/**
		 * The list of items that can be given to the entity to place in their inventory.
		 * Title: Properties
		 */
		items?: readonly BB[]
		/**
		 * Event to fire when the correct item is given.
		 * Title: On Give
		 */
		on_give?: Event
	}
}

/**
 * Sets the offset from the ground that the entity is actually at.
 * Title: Ground Offset
 */
export interface GroundOffset {
	/**
	 * The value of the entity's offset from the terrain, in blocks.
	 */
	value?: number
}

/**
 * When set, allows the entity to attack entities that have the "minecraft:cannot_be_attacked" component.
 * Title: Ignore Cannot Be Attacked
 */
export interface IgnoreCannotBeAttacked {
	/**
	 * Defines which entities are exceptions and are allowed to be attacked by the owner entity, potentially attacked entity is subject "other". If this is not specified then all attacks by the owner are allowed.
	 */
	filters?: Filters
}

/**
 * Keeps track of entity group size in the given radius.
 * Title: Group Size
 */
export interface GroupSize {
	/**
	 * The list of conditions that must be satisfied for other entities to be counted towards group size.
	 */
	filters?: Filters
	/**
	 * Radius from center of entity.
	 */
	radius?: number
}

/**
 * Could increase crop growth when entity walks over crop.
 * Title: Grows Crop
 */
export interface GrowsCrop {
	/**
	 * Value between 0-1. Chance of success per tick.
	 */
	chance?: number
	/**
	 * Number of charges.
	 */
	charges?: number
}

/**
 * Defines the interactions with this entity for healing it.
 * Title: Healable
 */
export interface Healable {
	filters?: Filters
	/**
	 * Determines if item can be used regardless of entity being at full health.
	 */
	force_use?: boolean
	/**
	 * The array of items that can be used to heal this entity.
	 */
	items?: readonly {
		/**
		 * The filter group that defines the conditions for using this item to heal the entity.
		 */
		filters?: Filters
		/**
		 * The amount of health this entity gains when fed this item.
		 * Title: Heal Amount
		 */
		heal_amount?: number
		/**
		 * Item that can be used to heal this entity.
		 * Title: Item
		 */
		item?: BB
		/**
		 * The item used will transform to this item upon successful interaction. Format: itemName:auxValue
		 * Title: Result Item
		 */
		result_item?: BB
		effects?: readonly BJJ_effect[]
	}[]
}

/**
 * defines the entity's heartbeat..
 * Title: Heartbeat
 */
export interface Heartbeat {
	/**
	 * A Molang expression defining the inter-beat interval in seconds. A value of zero or less means no heartbeat..
	 */
	interval?: MolangNumber
	/**
	 * Level sound event to be played as the heartbeat sound.
	 */
	sound_event?: string
}

/**
 * Compels an entity to move to and hide at their owned POI or the closest nearby.
 */
export type Hide = Record<string, never>

/**
 * Saves a home pos for when the the entity is spawned.
 * Title: Home
 */
export interface Home {
	/**
	 * The radius that the entity will be restricted to in relation to its home.
	 */
	restriction_radius?: number
	/**
	 * Optional block list that the home position will be associated with. If any of the blocks no longer exist at that position, the home restriction is removed. Example syntax: minecraft:sand. Not supported: minecraft:sand:1
	 */
	home_block_list?: readonly ItemIdentifier[]
	/**
	 * Defines how the the entity will be restricted to its home position. The possible values are: - 'none', which poses no restriction. - 'random_movement', which restricts randomized movement to be around the home position. - 'all_movement', which restricts any kind of movement to be around the home position. However, entities that somehow got too far away from their home will always be able to move closer to it, if prompted to do so.
	 */
	restriction_type?: 'none' | 'random_movement' | 'all_movement'
}

/**
 * Allows this mob to jump higher when being ridden by a player.
 * Title: Horse Jump Strength
 */
export interface HorseJumpStrength {
	/**
	 * The multiplier to apply to the jumping height.
	 */
	value?:
		| {
				range_min?: number
				range_max?: number
		  }
		| number
}

/**
 * Defines a set of conditions under which an entity should take damage.
 * Title: Hurt On Condition
 */
export interface HurtOnCondition {
	/**
	 * An array of conditions used to compare the event to.
	 */
	damage_conditions?: readonly {
		filters?: Filters
		/**
		 * Damage cause.
		 * Title: Cause
		 */
		cause?: EntityDamageSource
		/**
		 * Amount of damage done each tick that the conditions are met.
		 * Title: Damage Per Tick
		 */
		damage_per_tick?: number
	}[]
}

/**
 * Specifies if an actor is hurt when wet.
 */
export type HurtWhenWet = Record<string, never>

/**
 * When configured as a rideable entity, the entity will be controlled using WASD controls and mouse to move in three dimensions.
 * Title: Free Camera Controlled
 */
export interface FreeCameraControlled {
	/**
	 * Modifies speed going backwards.
	 */
	backwards_movement_modifier?: number
	/**
	 * Modifies the strafe speed.
	 */
	strafe_speed_modifier?: number
}

/**
 * Prevents freezing buildup from powder snow and the Freezing mob effect, but does not prevent the mob effect from being applied or displaying particles. Use minecraft:mob_effect_immunity to block the Freezing mob effect.
 */
export type FreezingImmune = Record<string, never>

/**
 * Defines whether an entity should take increased damage from freezing.
 */
export type FreezingVulnerable = Record<string, never>

/**
 * When configured as a rideable entity, the entity will be controlled using WASD controls.
 */
export type InputGroundControlled = Record<string, never>

/**
 * Verifies whether the entity is inside any of the listed blocks.
 * Title: Inside Block Notifier
 */
export interface InsideBlockNotifier {
	/**
	 * List of blocks, with certain block states, that we are monitoring to see if the entity is inside.
	 */
	block_list?: readonly {
		block?: Block
		/**
		 * Event to run when this mob enters a valid block.
		 * Title: Entered Block Event
		 */
		entered_block_event?: Event
		/**
		 * Event to run when this mob leaves a valid block.
		 * Title: Exited Block Event
		 */
		exited_block_event?: Event
	}[]
}

/**
 * Adds a timer since last rested to see if phantoms should spawn.
 * Title: Insomnia
 */
export interface Insomnia {
	/**
	 * Number of days the mob has to stay up until the insomnia effect begins.
	 */
	days_until_insomnia?: number
}

/**
 * Despawns the Actor immediately.
 * Title: Instant Despawn
 */
export interface InstantDespawn {
	/**
	 * If true, all entities linked to this entity in a child relationship (eg. leashed) will also be despawned.
	 */
	remove_child_entities?: boolean
}

/**
 * Defines interactions with this entity.
 * Title: Interact
 */
export interface Interact {
	/**
	 * The interactions.
	 */
	interactions?: readonly CBE_interaction_spec[]
}

/**
 * Defines this entity's inventory properties.
 * Title: Inventory
 */
export interface Inventory {
	/**
	 * Number of slots that this entity can gain per extra strength.
	 */
	additional_slots_per_strength?: number
	/**
	 * If true, the contents of this inventory can be removed by a hopper.
	 */
	can_be_siphoned_from?: boolean
	/**
	 * Type of container this entity has.
	 */
	container_type?:
		| 'none'
		| 'horse'
		| 'minecart_chest'
		| 'chest_boat'
		| 'minecart_hopper'
		| 'inventory'
		| 'container'
		| 'hopper'
	/**
	 * Number of slots the container has.
	 */
	inventory_size?: number
	/**
	 * If true, the entity will not drop its inventory on death.
	 */
	private?: boolean
	/**
	 * If true, the entity's inventory can only be accessed by its owner or itself.
	 */
	restrict_to_owner?: boolean
}

/**
 * Sets that this entity is a baby.
 */
export type IsBaby = Record<string, never>

/**
 * Sets that this entity is charged.
 */
export type IsCharged = Record<string, never>

/**
 * Sets that this entity is currently carrying a chest.
 */
export type IsChested = Record<string, never>

/**
 * Allows other mobs to have vertical and horizontal collisions with this mob. For a collision to occur, both mobs must have a "minecraft:collision_box" component. This component can only be used on mobs and enables collisions exclusively between mobs. Please note that this type of collision is unreliable for moving collidable mobs. It is recommended to use this component only in scenarios where the collidable mob remains stationary. Collidable behavior is closely related to stackable behavior. While the "minecraft:is_collidable" component governs how other mobs interact with the component's owner, the "minecraft:is_stackable" component describes how an entity interacts with others of its own kind.
 */
export type IsCollidable = Record<string, never>

/**
 * Allows dyes to be used on this entity to change its color.
 * Title: Is Dyeable
 */
export interface IsDyeable {
	/**
	 * The text that will display when interacting with this entity with a dye when playing with Touch-screen controls.
	 */
	interact_text?: string
}

/**
 * Sets that this entity can hide from hostile mobs while invisible.
 */
export type IsHiddenWhenInvisible = Record<string, unknown>

/**
 * Sets that this entity is currently on fire.
 */
export type IsIgnited = Record<string, never>

/**
 * Sets that this entity is an illager captain.
 */
export type IsIllagerCaptain = Record<string, never>

/**
 * Sets that this entity is currently is_pregnant
 */
export type IsPregnant = Record<string, never>

/**
 * Sets that this entity is currently saddled.
 */
export type IsSaddled = Record<string, never>

/**
 * Sets that this entity is currently shaking.
 */
export type IsShaking = Record<string, never>

/**
 * Sets that this entity is currently sheared.
 */
export type IsSheared = Record<string, never>

/**
 * Sets that this entity can be stacked.
 * Title: Is Stackable
 */
export interface IsStackable {
	/**
	 * UNDOCUMENTED.
	 */
	value?: boolean
}

/**
 * Sets that this entity is currently stunned.
 */
export type IsStunned = Record<string, never>

/**
 * Sets that this entity is currently tamed.
 */
export type IsTamed2 = Record<string, never>

/**
 * Defines what items can be used to control this entity while ridden.
 * Title: Item Controllable
 */
export interface ItemControllable {
	/**
	 * List of items that can be used to control this entity.
	 */
	control_items?: readonly string[] | string
}

/**
 * Determines that this entity is an item hopper.
 */
export type ItemHopper = Record<string, never>

/**
 * Defines a dynamic type jump control that will change jump properties based on the speed modifier of the mob.
 * Title: Jump Dynamic
 */
export interface JumpDynamic {
	/**
	 * Used during normal skip movement
	 */
	regular_skip_data?: CDD_skip_data
	/**
	 * Used when travelling quickly with skip movement
	 */
	fast_skip_data?: CDD_skip_data
}

/**
 * Gives the entity the ability to jump.
 * Title: Jump Static
 */
export interface JumpStatic {
	/**
	 * The initial vertical velocity for the jump.
	 */
	jump_power?: number
}

/**
 * Allows players to leash entities to this entity, retrieve those already leashed to it, or free them using shears.
 * Title: Leashable To
 */
export interface LeashableTo {
	/**
	 * Allows players to retrieve entities that are leashed to this entity.
	 */
	can_retrieve_from?: boolean
	/**
	 * If true, the entity is unleashed when the component is removed.
	 */
	unleash_on_removal?: boolean
}

/**
 * Allows this entity to be leashed and defines the conditions and events for this entity when is leashed.
 * Title: Leashable
 */
export interface Leashable {
	/**
	 * If true, players can cut both incoming and outgoing leashes by using shears on the entity.
	 */
	can_be_cut?: boolean
	/**
	 * If true, players can leash this entity even if it is already leashed to another mob.
	 */
	can_be_stolen?: boolean
	/**
	 * When set to true, "on_unleash" does not trigger when the entity gets unleashed for other reasons such as being stolen or the leash breaking.
	 */
	on_unleash_interact_only?: boolean
	/**
	 * Event to call when this entity is leashed.
	 */
	on_leash?: Event
	/**
	 * Event to call when this entity is unleashed.
	 */
	on_unleash?: Event
	/**
	 * Defines how this entity behaves when leashed to another entity. A preset is selected upon leashing and remains until the entity is leashed to something else. The first preset whose "filter" conditions are met will be applied; if none match, a default configuration is used instead.
	 */
	presets?: readonly {
		filter?: Filters
		hard_distance?: HardDistance
		max_distance?: MaximumDistance
		soft_distance?: SoftDistance
		/**
		 * Adjusts the rotation at which the entity reaches equilibrium, when "spring_type" is set to "dampened" or "quad_dampened"
		 * Title: Rotation Adjustment
		 */
		rotation_adjustment?: number
		/**
		 * Defines the type of spring-like force that pulls the entity towards its leash holder: - "bouncy": Simulates a highly elastic spring that never reaches an equilibrium if the leashed entity is suspended mid-air. - "dampened": Simulates a dampened spring attached to the front of the leashed entity's collision. It reaches an equilibrium if the entity is suspended mid-air and aligns with the movement direction. - "quad_dampened": Simulates four dampened springs connected to the center of each side of the entities' collisions. It reaches an equilibrium if the entity is suspended mid-air and gradually aligns with the leash holder over time.
		 * Title: Spring Type
		 */
		spring_type?: 'bouncy' | 'dampened' | 'quad_dampened'
	}[]
	/**
	 * If true, the entity is unleashed when the component is removed.
	 */
	unleash_on_removal?: boolean
}

/**
 * Defines the behavior when another entity looks at this entity.
 * Title: Looked At
 */
export interface LookedAt {
	/**
	 * Defines, in degrees, the width of the field of view for entities looking at the owner entity. If 'scale_fov_by_distance' is set to true, this value corresponds to the field of view at a distance of one block between the entities.
	 */
	field_of_view?: number
	/**
	 * Defines the entities that can trigger this component.
	 */
	filters?: Filters
	/**
	 * Limits the search to only the nearest Player that meets the specified "filters" rather than all nearby entities.
	 */
	find_players_only?: boolean
	/**
	 * Defines the type of block shape used to check for line of sight obstructions.
	 */
	line_of_sight_obstruction_type?: 'outline' | 'collision' | 'collision_for_camera'
	/**
	 * A list of locations on the owner entity towards which line of sight checks are performed. At least one location must be unobstructed for the entity to be considered as looked at.
	 */
	look_at_locations?: readonly {
		/**
		 * Location to be looked at
		 * Title: Location
		 */
		location?: 'head' | 'body' | 'feet'
		/**
		 * Vertical offset from the set location
		 * Title: Vertical Offset
		 */
		vertical_offset?: number
	}[]
	/**
	 * The range for the random amount of time during which the entity is `cooling down` and won't get angered or look for a target.
	 */
	looked_at_cooldown?: RangeAB
	/**
	 * The event identifier to run when the entities specified in filters look at this entity.
	 */
	looked_at_event?: Event
	/**
	 * Defines the event to trigger when no entity is found looking at the owner entity.
	 */
	not_looked_at_event?: Event
	/**
	 * When true, the field of view narrows as the distance between the owner entity and the entity looking at it increases. This ensures that the width of the view cone remains somewhat constant towards the owner entity position, regardless of distance.
	 */
	scale_fov_by_distance?: boolean
	/**
	 * Maximum distance this entity will look for another entity looking at it.
	 */
	search_radius?: number
	/**
	 * Defines the minimum, continuous time the owner entity has to be looked at before being considered as such.
	 */
	min_looked_at_duration?: number
	/**
	 * Defines if and how the owner entity will set entities that are looking at it as its combat targets. Valid values: - "never", looking entities are never set as targets, but events are emitted. - "once_and_stop_scanning", the first detected looking entity is set as target. Scanning and event emission is suspended if and until the owner entity has a target. - "once_and_keep_scanning", the first detected looking entity is set as target. Scanning and event emission continues.
	 */
	set_target?: 'never' | 'once_and_stop_scanning' | 'once_and_keep_scanning'
}

/**
 * sets the loot table for what items this entity drops upon death.
 * Title: Loot
 */
export interface Loot {
	/**
	 * The path to the loot table, relative to the Behavior Pack's root.
	 */
	table: string
}

/**
 * This component is used to implement part of the Wandering Trader behavior.
 */
export type ManagedWanderingTrader = Record<string, never>

/**
 * Additional variant value. Can be used to further differentiate variants.
 * Title: Mark Variant
 */
export interface MarkVariant {
	/**
	 * The ID of the variant. By convention, 0 is the ID of the base entity
	 */
	value: number
}

/**
 * A component that applies a mob effect to entities that get within range.
 * Title: Mob Effect
 */
export interface MobEffect {
	/**
	 * If the effect is considered an ambient effect (like the ones applied by Beacons or Conduits).
	 */
	ambient?: boolean
	/**
	 * Time in seconds to wait between each application of the effect.
	 */
	cooldown_time?: number
	/**
	 * How close a hostile entity must be to have the mob effect applied.
	 */
	effect_range?: number
	/**
	 * How long the applied mob effect lasts in seconds.
	 */
	effect_time?: number | 'infinite'
	/**
	 * Filter to use for conditions.
	 */
	entity_filter?: Filters
	/**
	 * The mob effect that is applied to entities that enter this entities effect range.
	 */
	mob_effect?: Effect
}

/**
 * Entities with this component will have an immunity to the provided mob effects.
 * Title: Mob Effect Immunity
 */
export interface MobEffectImmunity {
	/**
	 * List of names of effects the entity is immune to.
	 */
	mob_effects?: readonly Effect[]
}

/**
 * Sets the offset used to determine the next step distance for playing a movement sound.
 * Title: Movement Sound Distance Offset
 */
export interface MovementSoundDistanceOffset {
	/**
	 * The higher the number, the less often the movement sound will be played.
	 */
	value: number
}

/**
 * This move control allows the mob to swim in water and walk on land.
 * Title: Movement Amphibious
 */
export interface MovementAmphibious {
	/**
	 * The maximum number in degrees the mob can turn per tick.
	 */
	max_turn?: number
}

/**
 * defines the movement of an entity.
 * Title: Movement Basic
 */
export interface MovementBasic {
	/**
	 * The maximum number in degrees the mob can turn per tick.
	 */
	max_turn?: number
}

/**
 * This move control causes the mob to fly.
 * Title: Movement Fly
 */
export interface MovementFly {
	/**
	 * The maximum number in degrees the mob can turn per tick.
	 */
	max_turn?: number
}

/**
 * This move control allows a mob to fly, swim, climb, etc.
 * Title: Movement Generic
 */
export interface MovementGeneric {
	/**
	 * The maximum number in degrees the mob can turn per tick.
	 */
	max_turn?: number
}

/**
 * This is the move control for a flying mob that has a gliding movement.
 * Title: Movement Glide
 */
export interface MovementGlide {
	/**
	 * The maximum number in degrees the mob can turn per tick.
	 */
	max_turn?: number
	/**
	 * UNDOCUMENTED.
	 */
	start_speed?: number
	/**
	 * UNDOCUMENTED.
	 */
	speed_when_turning?: number
}

/**
 * This move control causes the mob to hover.
 * Title: Movement Hover
 */
export interface MovementHover {
	/**
	 * The maximum number in degrees the mob can turn per tick.
	 */
	max_turn?: number
}

/**
 * Move control that causes the mob to jump as it moves with a specified delay between jumps.
 * Title: Movement Jump
 */
export interface MovementJump {
	/**
	 * Delay after landing when using the slime move control.
	 */
	jump_delay?: BDB
	/**
	 * The maximum number in degrees the mob can turn per tick.
	 */
	max_turn?: number
}

/**
 * This move control causes the mob to hop as it moves.
 * Title: Movement Skip
 */
export interface MovementSkip {
	/**
	 * The maximum number in degrees the mob can turn per tick.
	 */
	max_turn?: number
}

/**
 * This move control causes the mob to sway side to side giving the impression it is swimming.
 * Title: Movement Sway
 */
export interface MovementSway {
	/**
	 * The maximum number in degrees the mob can turn per tick.
	 */
	max_turn?: number
	/**
	 * Strength of the sway movement.
	 */
	sway_amplitude?: number
	/**
	 * Multiplier for the frequency of the sway movement.
	 */
	sway_frequency?: number
}

/**
 * Allows this entity to be named (e.g. using a name tag).
 * Title: Nameable
 */
export interface Nameable {
	/**
	 * If true, this entity can be renamed with name tags.
	 */
	allow_name_tag_renaming?: boolean
	/**
	 * If true, the name will always be shown.
	 */
	always_show?: boolean
	/**
	 * Trigger to run when the entity gets named.
	 */
	default_trigger?: Trigger2
	/**
	 * Describes the special names for this entity and the events to call when the entity acquires those names.
	 */
	name_actions?: readonly NameAction[] | NameAction
}

/**
 * Allows this entity to generate paths that include vertical walls like the vanilla Spiders do.
 * Title: Navigation Climb
 */
export interface NavigationClimb {
	/**
	 * Tells the pathfinder to avoid blocks that cause damage when finding a path.
	 */
	avoid_damage_blocks?: boolean
	/**
	 * Tells the pathfinder to avoid portals (like nether portals) when finding a path.
	 */
	avoid_portals?: boolean
	/**
	 * Whether or not the pathfinder should avoid tiles that are exposed to the sun when creating paths.
	 */
	avoid_sun?: boolean
	/**
	 * Tells the pathfinder to avoid water when creating a path.
	 */
	avoid_water?: boolean
	/**
	 * Tells the pathfinder which blocks to avoid when creating a path.
	 */
	blocks_to_avoid?: readonly BlockReference[]
	/**
	 * Tells the pathfinder whether or not it can jump out of water (like a dolphin).
	 */
	can_breach?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed door and break it.
	 */
	can_break_doors?: boolean
	/**
	 * Tells the pathfinder whether or not it can jump up blocks.
	 */
	can_jump?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed door assuming the AI will open the door.
	 */
	can_open_doors?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed iron door assuming the AI will open the door.
	 */
	can_open_iron_doors?: boolean
	/**
	 * Whether a path can be created through a door.
	 */
	can_pass_doors?: boolean
	/**
	 * Tells the pathfinder that it can start pathing when in the air.
	 */
	can_path_from_air?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel on the surface of the lava.
	 */
	can_path_over_lava?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel on the surface of the water.
	 */
	can_path_over_water?: boolean
	/**
	 * Tells the pathfinder whether or not it will be pulled down by gravity while in water.
	 */
	can_sink?: boolean
	/**
	 * Tells the pathfinder whether or not it can path anywhere through water and plays swimming animation along that path.
	 */
	can_swim?: boolean
	/**
	 * Tells the pathfinder whether or not it can walk on the ground outside water.
	 */
	can_walk?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel in lava like walking on ground.
	 */
	can_walk_in_lava?: boolean
	/**
	 * Tells the pathfinder whether or not it can walk on the ground underwater.
	 */
	is_amphibious?: boolean
}

/**
 * Allows this entity to generate paths by flying around the air like the regular Ghast.
 * Title: Navigation Float
 */
export interface NavigationFloat {
	/**
	 * Tells the pathfinder to avoid blocks that cause damage when finding a path.
	 */
	avoid_damage_blocks?: boolean
	/**
	 * Tells the pathfinder to avoid portals (like nether portals) when finding a path.
	 */
	avoid_portals?: boolean
	/**
	 * Whether or not the pathfinder should avoid tiles that are exposed to the sun when creating paths.
	 */
	avoid_sun?: boolean
	/**
	 * Tells the pathfinder to avoid water when creating a path.
	 */
	avoid_water?: boolean
	/**
	 * Tells the pathfinder which blocks to avoid when creating a path.
	 */
	blocks_to_avoid?: readonly BlockReference[]
	/**
	 * Tells the pathfinder whether or not it can jump out of water (like a dolphin).
	 */
	can_breach?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed door and break it.
	 */
	can_break_doors?: boolean
	/**
	 * Tells the pathfinder whether or not it can jump up blocks.
	 */
	can_jump?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed door assuming the AI will open the door.
	 */
	can_open_doors?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed iron door assuming the AI will open the door.
	 */
	can_open_iron_doors?: boolean
	/**
	 * Whether a path can be created through a door.
	 */
	can_pass_doors?: boolean
	/**
	 * Tells the pathfinder that it can start pathing when in the air.
	 */
	can_path_from_air?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel on the surface of the lava.
	 */
	can_path_over_lava?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel on the surface of the water.
	 */
	can_path_over_water?: boolean
	/**
	 * Tells the pathfinder whether or not it will be pulled down by gravity while in water.
	 */
	can_sink?: boolean
	/**
	 * Tells the pathfinder whether or not it can path anywhere through water and plays swimming animation along that path.
	 */
	can_swim?: boolean
	/**
	 * Tells the pathfinder whether or not it can walk on the ground outside water.
	 */
	can_walk?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel in lava like walking on ground.
	 */
	can_walk_in_lava?: boolean
	/**
	 * Tells the pathfinder whether or not it can walk on the ground underwater.
	 */
	is_amphibious?: boolean
}

/**
 * Allows this entity to generate paths in the air like the vanilla Parrots do.
 * Title: Navigation Fly
 */
export interface NavigationFly {
	/**
	 * Tells the pathfinder to avoid blocks that cause damage when finding a path.
	 */
	avoid_damage_blocks?: boolean
	/**
	 * Tells the pathfinder to avoid portals (like nether portals) when finding a path.
	 */
	avoid_portals?: boolean
	/**
	 * Whether or not the pathfinder should avoid tiles that are exposed to the sun when creating paths.
	 */
	avoid_sun?: boolean
	/**
	 * Tells the pathfinder to avoid water when creating a path.
	 */
	avoid_water?: boolean
	/**
	 * Tells the pathfinder which blocks to avoid when creating a path.
	 */
	blocks_to_avoid?: readonly BlockReference[]
	/**
	 * Tells the pathfinder whether or not it can jump out of water (like a dolphin).
	 */
	can_breach?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed door and break it.
	 */
	can_break_doors?: boolean
	/**
	 * Tells the pathfinder whether or not it can jump up blocks.
	 */
	can_jump?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed door assuming the AI will open the door.
	 */
	can_open_doors?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed iron door assuming the AI will open the door.
	 */
	can_open_iron_doors?: boolean
	/**
	 * Whether a path can be created through a door.
	 */
	can_pass_doors?: boolean
	/**
	 * Tells the pathfinder that it can start pathing when in the air.
	 */
	can_path_from_air?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel on the surface of the lava.
	 */
	can_path_over_lava?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel on the surface of the water.
	 */
	can_path_over_water?: boolean
	/**
	 * Tells the pathfinder whether or not it will be pulled down by gravity while in water.
	 */
	can_sink?: boolean
	/**
	 * Tells the pathfinder whether or not it can path anywhere through water and plays swimming animation along that path.
	 */
	can_swim?: boolean
	/**
	 * Tells the pathfinder whether or not it can walk on the ground outside water.
	 */
	can_walk?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel in lava like walking on ground.
	 */
	can_walk_in_lava?: boolean
	/**
	 * Tells the pathfinder whether or not it can walk on the ground underwater.
	 */
	is_amphibious?: boolean
}

/**
 * Allows this entity to generate paths by walking, swimming, flying and/or climbing around and jumping up and down a block.
 * Title: Navigation Generic
 */
export interface NavigationGeneric {
	/**
	 * Tells the pathfinder to avoid blocks that cause damage when finding a path.
	 */
	avoid_damage_blocks?: boolean
	/**
	 * Tells the pathfinder to avoid portals (like nether portals) when finding a path.
	 */
	avoid_portals?: boolean
	/**
	 * Whether or not the pathfinder should avoid tiles that are exposed to the sun when creating paths.
	 */
	avoid_sun?: boolean
	/**
	 * Tells the pathfinder to avoid water when creating a path.
	 */
	avoid_water?: boolean
	/**
	 * Tells the pathfinder which blocks to avoid when creating a path.
	 */
	blocks_to_avoid?: readonly BlockReference[]
	/**
	 * Tells the pathfinder whether or not it can jump out of water (like a dolphin).
	 */
	can_breach?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed door and break it.
	 */
	can_break_doors?: boolean
	/**
	 * Tells the pathfinder whether or not it can jump up blocks.
	 */
	can_jump?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed door assuming the AI will open the door.
	 */
	can_open_doors?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed iron door assuming the AI will open the door.
	 */
	can_open_iron_doors?: boolean
	/**
	 * Whether a path can be created through a door.
	 */
	can_pass_doors?: boolean
	/**
	 * Tells the pathfinder that it can start pathing when in the air.
	 */
	can_path_from_air?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel on the surface of the lava.
	 */
	can_path_over_lava?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel on the surface of the water.
	 */
	can_path_over_water?: boolean
	/**
	 * Tells the pathfinder whether or not it will be pulled down by gravity while in water.
	 */
	can_sink?: boolean
	/**
	 * Tells the pathfinder whether or not it can path anywhere through water and plays swimming animation along that path.
	 */
	can_swim?: boolean
	/**
	 * Tells the pathfinder whether or not it can walk on the ground outside water.
	 */
	can_walk?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel in lava like walking on ground.
	 */
	can_walk_in_lava?: boolean
	/**
	 * Tells the pathfinder whether or not it can walk on the ground underwater.
	 */
	is_amphibious?: boolean
}

/**
 * Allows this entity to generate paths in the air like the vanilla Bees do. Keeps them from falling out of the skies and doing predictive movement.
 * Title: Navigation Hover
 */
export interface NavigationHover {
	/**
	 * Tells the pathfinder to avoid blocks that cause damage when finding a path.
	 */
	avoid_damage_blocks?: boolean
	/**
	 * Tells the pathfinder to avoid portals (like nether portals) when finding a path.
	 */
	avoid_portals?: boolean
	/**
	 * Whether or not the pathfinder should avoid tiles that are exposed to the sun when creating paths.
	 */
	avoid_sun?: boolean
	/**
	 * Tells the pathfinder to avoid water when creating a path.
	 */
	avoid_water?: boolean
	/**
	 * Tells the pathfinder which blocks to avoid when creating a path.
	 */
	blocks_to_avoid?: readonly BlockReference[]
	/**
	 * Tells the pathfinder whether or not it can jump out of water (like a dolphin).
	 */
	can_breach?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed door and break it.
	 */
	can_break_doors?: boolean
	/**
	 * Tells the pathfinder whether or not it can jump up blocks.
	 */
	can_jump?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed door assuming the AI will open the door.
	 */
	can_open_doors?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed iron door assuming the AI will open the door.
	 */
	can_open_iron_doors?: boolean
	/**
	 * Whether a path can be created through a door.
	 */
	can_pass_doors?: boolean
	/**
	 * Tells the pathfinder that it can start pathing when in the air.
	 */
	can_path_from_air?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel on the surface of the lava.
	 */
	can_path_over_lava?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel on the surface of the water.
	 */
	can_path_over_water?: boolean
	/**
	 * Tells the pathfinder whether or not it will be pulled down by gravity while in water.
	 */
	can_sink?: boolean
	/**
	 * Tells the pathfinder whether or not it can path anywhere through water and plays swimming animation along that path.
	 */
	can_swim?: boolean
	/**
	 * Tells the pathfinder whether or not it can walk on the ground outside water.
	 */
	can_walk?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel in lava like walking on ground.
	 */
	can_walk_in_lava?: boolean
	/**
	 * Tells the pathfinder whether or not it can walk on the ground underwater.
	 */
	is_amphibious?: boolean
}

/**
 * Allows this entity to generate paths that include water.
 * Title: Navigation Swim
 */
export interface NavigationSwim {
	/**
	 * Tells the pathfinder to avoid blocks that cause damage when finding a path.
	 */
	avoid_damage_blocks?: boolean
	/**
	 * Tells the pathfinder to avoid portals (like nether portals) when finding a path.
	 */
	avoid_portals?: boolean
	/**
	 * Whether or not the pathfinder should avoid tiles that are exposed to the sun when creating paths.
	 */
	avoid_sun?: boolean
	/**
	 * Tells the pathfinder to avoid water when creating a path.
	 */
	avoid_water?: boolean
	/**
	 * Tells the pathfinder which blocks to avoid when creating a path.
	 */
	blocks_to_avoid?: readonly BlockReference[]
	/**
	 * Tells the pathfinder whether or not it can jump out of water (like a dolphin).
	 */
	can_breach?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed door and break it.
	 */
	can_break_doors?: boolean
	/**
	 * Tells the pathfinder whether or not it can jump up blocks.
	 */
	can_jump?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed door assuming the AI will open the door.
	 */
	can_open_doors?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed iron door assuming the AI will open the door.
	 */
	can_open_iron_doors?: boolean
	/**
	 * Whether a path can be created through a door.
	 */
	can_pass_doors?: boolean
	/**
	 * Tells the pathfinder that it can start pathing when in the air.
	 */
	can_path_from_air?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel on the surface of the lava.
	 */
	can_path_over_lava?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel on the surface of the water.
	 */
	can_path_over_water?: boolean
	/**
	 * Tells the pathfinder whether or not it will be pulled down by gravity while in water.
	 */
	can_sink?: boolean
	/**
	 * Tells the pathfinder whether or not it can path anywhere through water and plays swimming animation along that path.
	 */
	can_swim?: boolean
	/**
	 * Tells the pathfinder whether or not it can walk on the ground outside water.
	 */
	can_walk?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel in lava like walking on ground.
	 */
	can_walk_in_lava?: boolean
	/**
	 * Tells the pathfinder whether or not it can walk on the ground underwater.
	 */
	is_amphibious?: boolean
}

/**
 * Allows this entity to generate paths by walking around and jumping up and down a block like regular mobs.
 * Title: Navigation Walk
 */
export interface NavigationWalk {
	/**
	 * Tells the pathfinder to avoid blocks that cause damage when finding a path.
	 */
	avoid_damage_blocks?: boolean
	/**
	 * Tells the pathfinder to avoid portals (like nether portals) when finding a path.
	 */
	avoid_portals?: boolean
	/**
	 * Whether or not the pathfinder should avoid tiles that are exposed to the sun when creating paths.
	 */
	avoid_sun?: boolean
	/**
	 * Tells the pathfinder to avoid water when creating a path.
	 */
	avoid_water?: boolean
	/**
	 * Tells the pathfinder which blocks to avoid when creating a path.
	 */
	blocks_to_avoid?: readonly BlockReference[]
	/**
	 * Tells the pathfinder whether or not it can jump out of water (like a dolphin).
	 */
	can_breach?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed door and break it.
	 */
	can_break_doors?: boolean
	/**
	 * Tells the pathfinder whether or not it can jump up blocks.
	 */
	can_jump?: boolean
	/**
	 * Tells the pathfinder whether or not it float.
	 */
	can_float?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed door assuming the AI will open the door.
	 */
	can_open_doors?: boolean
	/**
	 * Tells the pathfinder that it can path through a closed iron door assuming the AI will open the door.
	 */
	can_open_iron_doors?: boolean
	/**
	 * Whether a path can be created through a door.
	 */
	can_pass_doors?: boolean
	/**
	 * Tells the pathfinder that it can start pathing when in the air.
	 */
	can_path_from_air?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel on the surface of the lava.
	 */
	can_path_over_lava?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel on the surface of the water.
	 */
	can_path_over_water?: boolean
	/**
	 * Tells the pathfinder whether or not it will be pulled down by gravity while in water.
	 */
	can_sink?: boolean
	/**
	 * Tells the pathfinder whether or not it can path anywhere through water and plays swimming animation along that path.
	 */
	can_swim?: boolean
	/**
	 * Tells the pathfinder whether or not it can walk on the ground outside water.
	 */
	can_walk?: boolean
	/**
	 * Tells the pathfinder whether or not it can travel in lava like walking on ground.
	 */
	can_walk_in_lava?: boolean
	/**
	 * Tells the pathfinder whether or not it can walk on the ground underwater.
	 */
	is_amphibious?: boolean
}

/**
 * Sets this entity as an NPC
 * Title: Npc
 */
export interface Npc {
	/**
	 * The data belonging to this npc.
	 */
	npc_data?: {
		/**
		 * UNDOCUMENTED.
		 * Title: Portrait Offsets
		 */
		portrait_offsets?: {
			/**
			 * UNDOCUMENTED.
			 * Title: Translate
			 */
			translate?: CGB_rangeXYZ
			/**
			 * UNDOCUMENTED.
			 * Title: Scale
			 */
			scale?: CGB_rangeXYZ
		}
		/**
		 * UNDOCUMENTED.
		 * Title: Picker Offsets
		 */
		picker_offsets?: {
			/**
			 * UNDOCUMENTED.
			 * Title: Translate
			 */
			translate?: CGB_rangeXYZ
			/**
			 * UNDOCUMENTED.
			 * Title: Scale
			 */
			scale?: CGB_rangeXYZ
		}
		/**
		 * UNDOCUMENTED.
		 * Title: Skin List
		 */
		skin_list?: readonly {
			/**
			 * UNDOCUMENTED.
			 * Title: Variant
			 */
			variant?: number
			/**
			 * UNDOCUMENTED.
			 * Title: Mark Variant
			 */
			mark_variant?: number
		}[]
	}
}

/**
 * Defines how an offspring of an entity is born
 * Title: Offspring
 */
export interface Offspring {
	/**
	 * If true, the entities will blend their attributes in the offspring after they breed.
	 */
	blend_attributes?: boolean
	/**
	 * Determines how likely the baby of parents with the same variant will deny that variant and take a random variant within the given range instead.
	 */
	deny_parents_variant?: {
		/**
		 * The percentage chance of denying the parents` variant.
		 * Title: Chance
		 */
		chance?: number
		/**
		 * The inclusive maximum of the variant range.
		 * Title: Maximum Variant
		 */
		max_variant?: number
		/**
		 * The inclusive minimum of the variant range.
		 * Title: Minimum Variant
		 */
		min_variant?: number
	}
	/**
	 * Determines how likely the babies are to NOT inherit one of their parent's variances. Values are between 0.0 and 1.0, with a higher number meaning more likely to mutate.
	 */
	mutation_factor?: {
		/**
		 * The percentage chance of the offspring getting its color as if spawned rather than inheriting color from its parents.
		 * Title: Color
		 */
		color?: number
		/**
		 * The percentage chance of a mutation on the entity's extra variant type.
		 * Title: Extra Variant
		 */
		extra_variant?: number
		/**
		 * The percentage chance of a mutation on the entity's variant type.
		 * Title: Variant
		 */
		variant?: number
	}
	/**
	 * Strategy used for mutating variants and extra variants for offspring. Current valid alternatives are 'random' and 'none'.
	 */
	mutation_strategy?: string
	/**
	 * [EXPERIMENTAL] List of attributes that should benefit from parent centric attribute blending. For example, horses blend their health, movement, and jump_strength in their offspring.
	 */
	parent_centric_attribute_blending?: readonly unknown[]
	/**
	 * List of Entity Properties that should be inherited from the parent entities and potentially mutated.
	 */
	property_inheritance?: {
		/**
		 * The chance it should not inherit from either parent
		 * Title: Mutation Chance
		 */
		mutation_chance?: number
		/**
		 * Array of values to select from if mutating and the component has random mutation set
		 * Title: Mutation Values
		 */
		mutation_values?: readonly unknown[]
	}
	/**
	 * Range used to determine random extra variant.
	 */
	random_extra_variant_mutation_interval?: VectorOf2Items
	/**
	 * Range used to determine random variant.
	 */
	random_variant_mutation_interval?: VectorOf2Items
	/**
	 * If true, the babies will be automatically tamed if its parents are.
	 */
	inherit_tamed?: boolean
	/**
	 * If true, the babies will have their color be mixed.
	 */
	combine_parent_colors?: boolean
	/**
	 * Key-Value Pair of the other entity and the offspring to spawn
	 */
	offspring_pairs?: Record<string, unknown>
}

/**
 * Adds a trigger to call on this entity's death.
 */
export type OnDeath = Trigger2

/**
 * Allows to specify events to execute when equipment is set in the entity's default equipment slots.
 * Title: On Equipment Changed
 */
export interface OnEquipmentChanged {
	/**
	 * A list of slot-specific events to execute when the entity's equipment changes in those slots.
	 */
	slots?: readonly {
		/**
		 * The slot number of this slot.
		 * Title: Slot
		 */
		slot?: number
		/**
		 * Event to execute when the slot is changed to a non-empty item.
		 * Title: On Equip
		 */
		on_equip?: Event
		/**
		 * Event to execute when the slot is changed to an empty item.
		 * Title: On Unequip
		 */
		on_unequip?: Event
	}[]
}

/**
 * Adds a trigger that will run when a nearby entity of the same type as this entity becomes Angry.
 */
export type OnFriendlyAnger = Trigger2

/**
 * Adds a trigger to call when this entity is attacked by the player.
 */
export type OnHurtByPlayer = Trigger2

/**
 * Adds a trigger to call when this entity takes damage.
 */
export type OnHurt = Trigger2

/**
 * Adds a trigger to call when this entity is set on fire.
 */
export type OnIgnite = Trigger2

/**
 * Only usable by the Ender Dragon. Adds a trigger to call when this entity lands.
 */
export type OnStartLanding = Trigger2

/**
 * Only usable by the Ender Dragon. Adds a trigger to call when this entity starts flying.
 */
export type OnStartTakeoff = Trigger2

/**
 * Adds a trigger to call when this entity finds a target.
 */
export type OnTargetAcquired = Trigger2

/**
 * Adds a trigger to call when this entity loses the target it currently has.
 */
export type OnTargetEscape = Trigger2

/**
 * Adds a trigger to call when this pet's owner awakes after sleeping with the pet.
 */
export type OnWakeWithOwner = Trigger2

/**
 * defines the entity's `out of control` state.
 */
export type OutOfControl = Record<string, never>

/**
 * Defines the entity's `peek` behavior, defining the events that should be called during it.
 * Title: Peek
 */
export interface Peek {
	/**
	 * Event to call when the entity is done peeking.
	 */
	on_close?: Event
	/**
	 * Event to call when the entity starts peeking.
	 */
	on_open?: Event
	/**
	 * Event to call when the entity's target entity starts peeking.
	 */
	on_target_open?: Event
}

/**
 * Defines whether an entity should be persistent in the game world.
 */
export type Persistent = Record<string, never>

/**
 * Defines the physical properties of an actor, including whether it is affected by gravity, whether it collides with objects, or whether it is pushed to the closest space.
 * Title: Physics
 */
export interface Physics {
	/**
	 * Whether or not the entity collides with things.
	 */
	has_collision?: boolean
	/**
	 * Whether or not the entity is affected by gravity.
	 */
	has_gravity?: boolean
	/**
	 * Whether or not the entity is pushed to the closest space.
	 */
	push_towards_closest_space?: boolean
}

/**
 * Defines the player's exhaustion level.
 * Title: Player.exhaustion
 */
export interface PlayerExhaustion {
	/**
	 * The initial value of the player exhaustion.
	 */
	value?: number
	/**
	 * The maximum player exhaustion of this entity.
	 */
	max?: number
}

/**
 * Defines how much experience each player action should take.
 * Title: Player.experience
 */
export interface PlayerExperience {
	/**
	 * The initial value of the player experience.
	 */
	value?: number
	/**
	 * The maximum player experience of this entity.
	 */
	max?: number
}

/**
 * Defines the player's level.
 * Title: Player.level
 */
export interface PlayerLevel {
	/**
	 * The initial value of the player level.
	 */
	value?: number
	/**
	 * The maximum player level value of the entity.
	 */
	max?: number
}

/**
 * Defines the player's need for food.
 * Title: Player.saturation
 */
export interface PlayerSaturation {
	/**
	 * The initial value of player saturation.
	 */
	value?: number
	/**
	 * The maximum player saturation value.
	 */
	max?: number
}

/**
 * Specifies costing information for mobs that prefer to walk on preferred paths.
 * Title: Preferred Path
 */
export interface PreferredPath {
	/**
	 * Cost for non-preferred blocks.
	 */
	default_block_cost?: number
	/**
	 * Added cost for jumping up a node.
	 */
	jump_cost?: number
	/**
	 * Distance mob can fall without taking damage.
	 */
	max_fall_blocks?: number
	/**
	 * A list of blocks with their associated cost.
	 */
	preferred_path_blocks?: readonly {
		cost?: number
		blocks?: readonly BlockReference[]
	}[]
}

/**
 * Allows the entity to be a thrown entity.
 * Title: Projectile
 */
export interface Projectile {
	/**
	 * Allows you to choose an anchor point for where the projectile is fired from.
	 */
	anchor?: 'origin' | 'eye_height' | 'middle'
	/**
	 * Additional upwards pitch (in degrees) applied to the shooter's aim direction at launch. Negative values aim downward.
	 */
	angle_offset?: number
	/**
	 * Legacy default for whether the projectile sets the entity hit on fire. Prefer the `catch_fire` on-hit subcomponent.
	 */
	catch_fire?: boolean
	/**
	 * If `true`, critical-hit particles are spawned on the projectile when it is struck.
	 */
	crit_particle_on_hurt?: boolean
	/**
	 * If `true`, the projectile is removed from the world when struck.
	 */
	destroy_on_hurt?: boolean
	/**
	 * Downward acceleration (blocks per tick squared) applied each tick while in flight. Higher values make the projectile fall faster.
	 */
	gravity?: number
	/**
	 * Identifier of the sound to play when the projectile hits a block. Defaults to `hit_sound` when empty.
	 */
	hit_ground_sound?: SoundEvent
	/**
	 * If `true`, when the projectile hits a vehicle with at least one passenger, the on-hit behavior is applied to the passenger closest to the impact point instead of the vehicle itself.
	 */
	hit_nearest_passenger?: boolean
	/**
	 * The sound that plays when the projectile hits something.
	 */
	hit_sound?: SoundEvent
	/**
	 * If `true`, the projectile treats water as a hit surface and stops on contact.
	 */
	hit_water?: boolean
	/**
	 * If `true`, the projectile steers towards an active target while in flight.
	 */
	homing?: boolean
	/**
	 * Array of entity identifiers that the projectile will pass through without registering a hit.
	 */
	ignored_entities?: readonly string[]
	/**
	 * Fraction of the projectile's velocity preserved each tick while traveling through air. Values below `1.0` cause it to slow down over time.
	 */
	inertia?: number
	/**
	 * If `true`, the projectile is flagged as dangerous, affecting AI reactions and certain client-side behaviors.
	 */
	is_dangerous?: boolean
	/**
	 * If `true`, the projectile uses a dedicated ballistic physics path and ignores generic actor movement systems (friction, drag, etc.). Recommended for custom projectiles.
	 */
	isolated_physics?: boolean
	/**
	 * If `true`, the projectile can channel a lightning bolt when it hits an entity during a thunderstorm.
	 */
	lightning?: boolean
	/**
	 * Fraction of the projectile's velocity preserved each tick while traveling through a fluid.
	 */
	liquid_inertia?: number
	/**
	 * If `true`, the projectile can hit more than one entity over the course of its flight; if `false`, it stops at the first entity it hits. Projectiles launched with the Piercing enchantment have this value set to `true`.
	 */
	multiple_targets?: boolean
	/**
	 * Offset, relative to the `anchor`, at which the projectile is spawned when fired by the shooter.
	 */
	offset?: VectorOf3Items
	/**
	 * Duration in seconds for which an entity set on fire by this projectile remains burning. Applied both by the legacy top-level `catch_fire` flag and by the `catch_fire` on-hit subcomponent.
	 */
	on_fire_time?: number
	/**
	 * Defines the behaviors that may execute on a projectile's hit, including impact damage, impact effect, and stuck in ground.
	 */
	on_hit?: {
		/**
		 * Variant of `mob_effect` that derives the effects from the arrow's tipped-potion data and splits durations across the standard eight-arrow stack.
		 * Title: Arrow Effect
		 */
		arrow_effect?: {
			/**
			 * If `true`, effects are still applied to targets that blocked the projectile.
			 * Title: Apply Effect To Blocking Targets
			 */
			apply_effect_to_blocking_targets?: boolean
		}
		/**
		 * Determines if the struck object is set on fire.
		 * Title: Catch Fire
		 */
		catch_fire?:
			| boolean
			| {
					/**
					 * If `true`, the block-ignition behavior is suppressed when the shooter is a mob and the `mobGriefing` game rule is off.
					 * Title: Fire Affected By Griefing
					 */
					fire_affected_by_griefing?: boolean
					/**
					 * Duration in seconds for which entity remains on fire
					 * Title: On Fire Time
					 */
					on_fire_time?: number
			  }
		/**
		 * Fires an entity event on the shooter, the projectile, the entity hit, and/or all entities in a splash radius.
		 * Title: Definition Event
		 */
		definition_event?: {
			/**
			 * If `true`, the event is fired on the projectile entity itself.
			 * Title: Affect Projectile
			 */
			affect_projectile?: boolean
			/**
			 * If `true`, the event is fired on the projectile's shooter.
			 * Title: Affect Shooter
			 */
			affect_shooter?: boolean
			/**
			 * If `true`, the event is fired on every entity within `splash_area` blocks of the impact.
			 * Title: Affect Splash Area
			 */
			affect_splash_area?: boolean
			/**
			 * If `true`, the event is fired on the entity hit by the projectile.
			 * Title: Affect Target
			 */
			affect_target?: boolean
			/**
			 * Event trigger to fire on the selected target(s).
			 * Title: Event Trigger
			 */
			event_trigger?: Event2
			/**
			 * Radius (in blocks) used by `affect_splash_area`.
			 * Title: Splash Area
			 */
			splash_area?: number
		}
		/**
		 * When the projectile is a water-effect potion, extinguishes fires and campfires at and around the hit block.
		 * Title: Douse Fire
		 */
		douse_fire?: boolean
		/**
		 * Freezes nearby water blocks to ice in a configurable volume around the impact.
		 * Title: Freeze On Hit
		 */
		freeze_on_hit?: {
			/**
			 * Shape of the freezing volume.
			 * Title: Shape
			 */
			shape?: 'sphere' | 'cube'
			/**
			 * If `true`, the freezing volume is centered on the hit block's center instead of the precise impact point.
			 * Title: Snap To Block
			 */
			snap_to_block?: boolean
			/**
			 * Half-extent of the freezing volume (in blocks).
			 * Title: Size
			 */
			size?: number
		}
		/**
		 * Drops experience orbs at the impact location.
		 * Title: Grant XP
		 */
		grant_xp?: {
			/**
			 * Minimum amount of experience to drop.
			 * Title: Min XP
			 */
			minXP?: number
			/**
			 * Maximum amount of experience to drop.
			 * Title: Max XP
			 */
			maxXP?: number
		}
		/**
		 * Damages the projectile's owner when the projectile lands.
		 * Title: Hurt Owner
		 */
		hurt_owner?: {
			/**
			 * Amount of damage to deal to the owner.
			 * Title: Owner Damage
			 */
			owner_damage?: number
			/**
			 * If `true`, the damage applies knockback to the owner.
			 * Title: Knockback
			 */
			knockback?: boolean
			/**
			 * If `true`, the damage sets the owner on fire.
			 * Title: Ignite
			 */
			ignite?: boolean
		}
		/**
		 * Triggers the entity's `on_ignite` definition when the projectile hits.
		 * Title: Ignite
		 */
		ignite?: Record<string, unknown>
		/**
		 * Deals damage to the entity that was hit and optionally applies knockback, fire, channeling, and critical-hit scaling.
		 * Title: Impact Damage
		 */
		impact_damage?: {
			/**
			 * If `true`, knockback is still applied to targets that successfully blocked the hit.
			 * Title: Apply Knockback To Blocking Targets
			 */
			apply_knockback_to_blocking_targets?: boolean
			/**
			 * If `true`, the entity hit is set on fire (uses the projectile's `on_fire_time`).
			 * Title: Catch Fire
			 */
			catch_fire?: boolean
			/**
			 * If `true`, rounds the projectile's damage up to the next integer before the critical-hit multiplier is applied.
			 * Title: Ceil Pre Critical Damage
			 */
			ceil_pre_critical_damage?: boolean
			/**
			 * If `true`, the projectile can call down a lightning bolt on the entity hit during a thunderstorm.
			 * Title: Channeling
			 */
			channeling?: boolean
			/**
			 * Range of damage to apply on impact. A random value in `[min, max]` is rolled per hit and the velocity-scaled `power_multiplier` term is added to it to define the projectile's base damage.
			 * Title: Damage
			 */
			damage?: BDB
			/**
			 * A localization key to use as the death message when the impact damage kills an entity. If omitted, the default death message for projectiles is used. `%1$s` is the name of the killed entity and `%2$s` is the name of the projectile's owner, or of the projectile itself if it has no owner.
			 * Title: Death Message Override
			 */
			death_message_override?: string
			/**
			 * If `true`, the projectile is removed when it deals damage to an entity.
			 * Title: Destroy On Hit
			 */
			destroy_on_hit?: boolean
			/**
			 * If `true`, `destroy_on_hit` only triggers when at least one point of damage is actually dealt (targets that fully absorb damage will not destroy the projectile).
			 * Title: Destroy On Hit Requires Damage
			 */
			destroy_on_hit_requires_damage?: boolean
			/**
			 * Controls how world difficulty contributes to the rolled damage. `none` ignores difficulty, `additive` adds a difficulty-driven term on top of the base damage, and `multiplicative` folds the difficulty term into `power_multiplier` before scaling by velocity.
			 * Title: Difficulty Randomization
			 */
			difficulty_randomization?: 'none' | 'additive' | 'multiplicative'
			/**
			 * Entity family or type that the projectile is restricted to damaging. Entities outside the filter are not damaged.
			 * Title: Filter
			 */
			filter?: string
			/**
			 * If `true`, the entity hit is knocked back away from the projectile.
			 * Title: Knockback
			 */
			knockback?: boolean
			/**
			 * If specified, sets the maximum damage after critical damage has been applied. Enchantments have already been applied at this point, so this clamps the final damage value of critical hits.
			 * Title: Max Critical Damage
			 */
			max_critical_damage?: number
			/**
			 * If specified, sets the minimum damage after critical damage has been applied. Enchantments have already been applied at this point, so this clamps the final damage value of critical hits.
			 * Title: Min Critical Damage
			 */
			min_critical_damage?: number
			/**
			 * Multiplied by the projectile's velocity and added to the rolled `damage` to define the projectile's base damage, so it can be used on its own to scale damage by the projectile's velocity.
			 * Title: Power Multiplier
			 */
			power_multiplier?: number
			/**
			 * Scales impact damage to players from mob projectiles with world difficulty.
			 * Title: Scale Damage With Difficulty
			 */
			scale_damage_with_difficulty?: boolean
			/**
			 * If `true`, the projectile only registers as the last hurt-by source on the target when at least one point of damage is actually dealt.
			 * Title: Set Last Hurt Requires Damage
			 */
			set_last_hurt_requires_damage?: boolean
		}
		/**
		 * Applies one or more mob effects to the entity hit.
		 * Title: Mob Effect
		 */
		mob_effect?: readonly {
			/**
			 * The multiplier of the amplification of this effect.
			 * Title: Amplifier
			 */
			amplifier?: number
			/**
			 * The effect's duration on easy mode.
			 * Title: Duration Easy
			 */
			durationeasy?: CID_duration
			/**
			 * The effect's duration on hard mode.
			 * Title: Duration Hard
			 */
			durationhard?: CID_duration
			/**
			 * The effect's duration on normal mode.
			 * Title: Duration Normal
			 */
			durationnormal?: CID_duration
			/**
			 * The identifier of the mob entity to affect.
			 * Title: Effect
			 */
			effect?: Effect
		}[]
		/**
		 * Emits a particle effect at the impact location, optionally only for entity hits or only for non-entity hits.
		 * Title: Particle On Hit
		 */
		particle_on_hit?: {
			/**
			 * Number of particles to spawn per hit.
			 * Title: Num Particles
			 */
			num_particles?: number
			/**
			 * If `true`, particles are spawned when the projectile hits an entity.
			 * Title: On Entity Hit
			 */
			on_entity_hit?: boolean
			/**
			 * If `true`, particles are spawned when the projectile hits something that is not an entity.
			 * Title: On Other Hit
			 */
			on_other_hit?: boolean
			/**
			 * Title: Particle Type
			 */
			particle_type?: ParticleType
			/**
			 * Map from item identifier to a filter group, used to select an item icon for `iconcrack`-style particles based on context (e.g. the projectile's owner).
			 * Title: Particle Item Name
			 */
			particle_item_name?: { readonly [key: string]: Filters }
		}
		/**
		 * Removes the projectile from the world when it hits a block, entity, or (if `hit_water` is set) water.
		 * Title: Remove On Hit
		 */
		remove_on_hit?: Record<string, never>
		/**
		 * Spawns an area effect cloud at the impact point that applies potion effects to entities inside it over time
		 * Title: Spawn AOE Cloud
		 */
		spawn_aoe_cloud?: {
			/**
			 * If `true`, the projectile's owner can be affected by the cloud.
			 * Title: Affect Owner
			 */
			affect_owner?: boolean
			/**
			 * How long, in seconds, the cloud persists before disappearing.
			 * Title: Duration
			 */
			duration?: CID_duration
			/**
			 * Particle effect emitted by the cloud.
			 * Title: Particle
			 */
			particle?: ParticleType
			/**
			 * Aux value of the potion whose effects the cloud applies. When `-1`, the potion is taken from the projectile entity itself.
			 * Title: Potion
			 */
			potion?: number
			/**
			 * Initial radius (in blocks) of the cloud.
			 * Title: Radius
			 */
			radius?: number
			/**
			 * Amount the radius shrinks (or grows) each time the cloud applies its effects. `-1` keeps the radius unchanged.
			 * Title: Radius On Use
			 */
			radius_on_use?: number
			/**
			 * Number of ticks the cloud waits before re-applying its effects to the same entity.
			 * Title: Reapplication Delay
			 */
			reapplication_delay?: number
		}
		/**
		 * Conditionally spawns one or two groups of entities at the impact location and optionally fires events on each spawned entity.
		 * Title: Spawn Chance
		 */
		spawn_chance?: {
			/**
			 * Percent chance (0-1.0) that the first group spawns.
			 * Title: First Spawn Chance
			 */
			first_spawn_chance?: number
			/**
			 * Number of entities spawned when the first roll succeeds.
			 * Title: First Spawn Count
			 */
			first_spawn_count?: number
			/**
			 * Array of entity event triggers to fire on each spawned entity.
			 * Title: On Spawn
			 */
			on_spawn?: readonly Trigger2[]
			/**
			 * Percent chance (0-1.0) that the first group spawns.
			 * Title: First Spawn Chance
			 */
			second_spawn_chance?: number
			/**
			 * Number of entities spawned when the first roll succeeds.
			 * Title: First Spawn Count
			 */
			second_spawn_count?: number
			/**
			 * If `true`, spawned entities start as babies (where applicable).
			 * Title: Spawn Baby
			 */
			spawn_baby?: boolean
			/**
			 * Identifier of the entity definition to spawn.
			 * Title: Spawn Definition
			 */
			spawn_definition?: string
		}
		/**
		 * Causes the projectile to embed itself in the block it hits.
		 * Title: Stick In Ground
		 */
		stick_in_ground?: {
			/**
			 * Duration in seconds for which the projectile visually shakes after sticking.
			 * Title: Shake Time
			 */
			shake_time?: number
		}
		/**
		 * Teleports the projectile's owner to the impact location.
		 * Title: Teleport Owner
		 */
		teleport_owner?: Record<string, never>
		/**
		 * Applies the splash-potion effects of a thrown potion to nearby entities at the impact point.
		 * Title: Thrown Potion Effect
		 */
		thrown_potion_effect?: {
			/**
			 * Aux value of the potion to apply.
			 * Title: Effect
			 */
			effect?: number
		}
		/**
		 * Releases an outward wind burst at the impact point that pushes nearby entities away.
		 * Title: Wind Burst On Hit
		 */
		wind_burst_on_hit?: Record<string, never>
	}
	/**
	 * Particle effect emitted at the impact location when the projectile hits something.
	 */
	particle?: ParticleType
	/**
	 * Default potion aux value associated with the projectile. Normally set programmatically by potion items; rarely useful at authoring time. A value matching the water potion is required for the `douse_fire` on-hit subcomponent to extinguish fires.
	 */
	potion_effect?: number
	/**
	 * Initial speed (in blocks per tick) at which the projectile is launched.
	 */
	power?: number
	/**
	 * Duration in seconds after launch during which the projectile cannot be reflected by being struck.
	 */
	reflect_immunity?: number
	/**
	 * If `true`, the projectile reverses direction when struck, reflecting back towards the attacker.
	 */
	reflect_on_hurt?: boolean
	/**
	 * Identifier of the sound to play when the projectile is fired.
	 */
	shoot_sound?: SoundEvent
	/**
	 * If `true`, the projectile is aimed at the shooter's current target (when one exists) rather than straight ahead.
	 */
	shoot_target?: boolean
	/**
	 * Controls whether the projectile bounces off entities on impact.
	 */
	should_bounce?: 'no' | 'if_invulnerable' | 'if_no_damage_dealt'
	/**
	 * Splash radius (in blocks) used when applying potion effects via the splash/lingering potion code path.
	 */
	splash_range?: number
	/**
	 * If `true`, the projectile has its velocity zeroed out when struck.
	 */
	stop_on_hurt?: boolean
	/**
	 * Base inaccuracy added to the launch direction. The total inaccuracy is `uncertainty_base - difficultyLevel * uncertainty_multiplier`.
	 */
	uncertainty_base?: number
	/**
	 * Per-difficulty-level reduction in inaccuracy. The total inaccuracy is `uncertainty_base - difficultyLevel * uncertainty_multiplier`.
	 */
	uncertainty_multiplier?: number
}

/**
 * Sets the distance through which the entity can push through.
 * Title: Push Through
 */
export interface PushThrough {
	/**
	 * The value of the entity's push-through, in blocks.
	 */
	value?: number
}

/**
 * Allows the entity to be pushed by certain blocks, like Shulker Boxes and Pistons.
 */
export type PushableByBlock = Record<string, never>

/**
 * Allows an entity to be pushed by other entities.
 * Title: Pushable By Entity
 */
export interface PushableByEntity {
	/**
	 * Allows customization of push behavior per entity type
	 */
	presets?: readonly {
		/**
		 * Conditions that must be met for the preset to be applied
		 * Title: Filters
		 */
		filters?: Filters
		/**
		 * The type of push calculation
		 * Title: Push Mode
		 */
		push_mode?: 'none' | 'default' | 'legacy_boat' | 'legacy_minecart' | 'ball'
		/**
		 * Determines whether the collision boxes of two entities must overlap for pushing to occur
		 * Title: Require Collision Overlap
		 */
		require_collision_overlap?: boolean
		/**
		 * Scales the push force applied to the entity
		 * Title: Strength Multiplier
		 */
		strength_multiplier?: number
		/**
		 * Minimum distance between entities for push forces to be applied
		 * Title: Min Distance
		 */
		min_distance?: number
		/**
		 * Controls the maximum range at which push interactions can occur for all push_mode values
		 * Title: Max Distance
		 */
		max_distance?: number
		/**
		 * Scales how much push force this entity applies to itself away on collision
		 * Title: Push Scale Self
		 */
		push_scale_self?: number
		/**
		 * Multiplier applied to the pushing entity's movement speed to determine kick force. Only used when push_mode is "ball"
		 * Title: Kick Speed Scale
		 */
		kick_speed_scale?: number
		/**
		 * Maximum speed the entity can be pushed back at, regardless of how fast the pushing entity is moving. Only used when push_mode is "ball".
		 * Title: Max Kick Speed
		 */
		max_kick_speed?: number
		/**
		 * Minimum speed the the entity will be pushed back at, regardless of how slowly the pushing entity is moving. Only used when push_mode is "ball".
		 * Title: Min Kick Speed
		 */
		min_kick_speed?: number
		/**
		 * Multiplier for the upward force applied when the entity is pushed while on the ground. A value of 0 keeps the entity flat. Only used when push_mode is "ball"
		 * Title: Vertical Kick Multiplier
		 */
		vertical_kick_multiplier?: number
		/**
		 * Scales how much push force this entity applies to the other entity on collision
		 * Title: Push Scale Other
		 */
		push_scale_other?: number
		/**
		 * Control whether the pushed_by_player sound is played
		 * Title: Play Sound
		 */
		play_sound?: boolean
		/**
		 * Cooldown in seconds between sounds, a lower number results in more sounds
		 * Title: Play Sound Cooldown In Seconds
		 */
		play_sound_cooldown_in_seconds?: number
		/**
		 * Minimum change of velocity needed to trigger the push sound, a lower value means higher sensitivity
		 * Title: Play Sound Impulse Threshold
		 */
		play_sound_impulse_threshold?: number
	}[]
}

/**
 * Attempts to trigger a raid at the entity's location.
 * Title: Raid Trigger
 */
export interface RaidTrigger {
	/**
	 * Event to run we attempt to trigger a raid on the village.
	 */
	triggered_event?: Event2
}

/**
 * Defines the entity's movement on the rails. An entity with this component is only allowed to move on the rail.
 * Title: Rail Movement
 */
export interface RailMovement {
	/**
	 * Maximum speed that this entity will move at when on the rail.
	 */
	max_speed?: number
}

/**
 * Defines the behavior of the entity when the rail gets activated or deactivated.
 * Title: Rail Sensor
 */
export interface RailSensor {
	/**
	 * If true, on tick this entity will trigger its on_deactivate behavior.
	 */
	check_block_types?: boolean
	/**
	 * If true, this entity will eject all of its riders when it passes over an activated rail.
	 */
	eject_on_activate?: boolean
	/**
	 * If true, this entity will eject all of its riders when it passes over a deactivated rail.
	 */
	eject_on_deactivate?: boolean
	/**
	 * Event to call when the rail is activated.
	 */
	on_activate?: Event
	/**
	 * Event to call when the rail is deactivated.
	 */
	on_deactivate?: Event
	/**
	 * If true, command blocks will start ticking when passing over an activated rail.
	 */
	tick_command_block_on_activate?: boolean
	/**
	 * If false, command blocks will stop ticking when passing over a deactivated rail.
	 */
	tick_command_block_on_deactivate?: boolean
}

/**
 * Defines the ravager's response to their melee attack being blocked.
 * Title: Ravager Blocked
 */
export interface RavagerBlocked {
	/**
	 * The strength with which blocking entities should be knocked back.
	 */
	knockback_strength?: number
	/**
	 * A list of weighted responses to the melee attack being blocked.
	 */
	reaction_choices?: readonly {
		/**
		 * The chance of this reaction being picked.
		 * Title: Weight
		 */
		weight?: number
		/**
		 * An event that runs when this reaction is picked.
		 * Title: Value
		 */
		value?: Event2
	}[]
}

/**
 * Determines whether this entity can be ridden. Allows specifying the different seat positions and amount.
 * Title: Rideable
 */
export interface Rideable {
	/**
	 * The seat that designates the driver of the entity. Entities with the "minecraft:behavior.controlled_by_player" goal ignore this field and give control to any player in any seat.
	 */
	controlling_seat?: number
	/**
	 * If true, this entity can't be interacted with if the entity interacting with it is crouching.
	 */
	crouching_skip_interact?: boolean
	/**
	 * List of entities that can ride this entity.
	 */
	family_types?: readonly string[]
	/**
	 * The text to display when the player can interact with the entity when playing with Touch-screen controls.
	 */
	interact_text?: string
	/**
	 * Defines where riders are placed when dismounting this entity: - "default", riders are placed on a valid ground position around the entity, or at the center of the entity's collision box if none is found. - "on_top_center", riders are placed at the center of the top of the entity's collision box.
	 */
	dismount_mode?: 'default' | 'on_top_center' | 'looking'
	/**
	 * Event to execute on the owner entity when an entity starts riding it.
	 */
	on_rider_enter_event?: Event2
	/**
	 * Event to execute on the owner entity when an entity stops riding it.
	 */
	on_rider_exit_event?: Event2
	/**
	 * The max width a mob can have to be a rider. A value of 0 ignores this parameter.
	 */
	passenger_max_width?: number
	/**
	 * If true, this entity will pull in entities that are in the correct family_types into any available seats.
	 */
	pull_in_entities?: boolean
	/**
	 * If true, this entity will be picked when looked at by the rider.
	 */
	rider_can_interact?: boolean
	/**
	 * The number of entities that can ride this entity at the same time.
	 */
	seat_count?: number
	/**
	 * The list of positions and number of riders for each position for entities riding this entity.
	 */
	seats?: readonly CJE_seats_spec[]
}

/**
 * Causes the entity's body to automatically rotate to align with the nearest cardinal direction based on its current facing direction. Combining this with the "minecraft:body_rotation_blocked" component will cause the entity to align to the nearest cardinal direction and remain fixed in that orientation, regardless of future changes in its facing direction.
 */
export type BodyRotationAxisAligned = Record<string, never>

/**
 * Aligns both the entity's body rotation and its overall rotation with that of its mounted vehicle
 */
export type RotationLockedToVehicle = Record<string, never>

/**
 * [EXPERIMENTAL] Allows an entity to reflect projectiles.
 * Title: Reflect Projectiles
 */
export interface ReflectProjectiles {
	/**
	 * A Molang expression defining the angle in degrees to add to the projectile's y axis rotation.
	 */
	azimuth_angle?: string | number
	/**
	 * A Molang expression defining the angle in degrees to add to the projectile's x axis rotation.
	 */
	elevation_angle?: string | number
	/**
	 * An array of strings defining the types of projectiles that are reflected when they hit the entity.
	 */
	reflected_projectiles?: readonly string[]
	/**
	 * A Molang expression defining the velocity scaling of the reflected projectile. Values below 1 decrease the projectile's velocity, and values above 1 increase it.
	 */
	reflection_scale?: string | number
	/**
	 * A string defining the name of the sound event to be played when a projectile is reflected. "reflect" unless specified.
	 */
	reflection_sound?: string
}

/**
 * Denotes entities that are not allowed to exist in "Peaceful" difficulty.
 */
export type RemoveInPeaceful = Record<string, never>

/**
 * When set, the entity will render even when invisible. Appropriate rendering behavior can then be specified in the corresponding "minecraft:client_entity".
 */
export type RendersWhenInvisible = Record<string, never>

/**
 * Defines the entity's size interpolation based on the entity's age.
 * Title: Scale By Age
 */
export interface ScaleByAge {
	/**
	 * Ending scale of the entity when it's fully grown.
	 */
	end_scale?: number
	/**
	 * Initial scale of the newborn entity.
	 */
	start_scale?: number
}

/**
 * Sets the entity's visual size.
 * Title: Scale
 */
export interface Scale {
	/**
	 * The value of the scale. 1.0 means the entity will appear at the scale they are defined in their model. Higher numbers make the entity bigger
	 */
	value?: number
}

/**
 * fires off scheduled mob events at time of day events.
 * Title: Scheduler
 */
export interface Scheduler {
	/**
	 * The minimum the scheduler will be delayed.
	 */
	min_delay_secs?: number
	/**
	 * The maximum the scheduler will be delayed.
	 */
	max_delay_secs?: number
	/**
	 * The list of triggers that fire when the conditions match the given filter criteria. If any filter criteria overlap the first defined event will be picked.
	 */
	scheduled_events?: readonly {
		filters?: Filters
		event?: Event2
	}[]
}

/**
 * Defines a list of items the mob wants to share or pick up. Each item must have the following parameters:
 * Title: Shareables
 */
export interface Shareables {
	/**
	 * A bucket for all other items in the game. Note this category is always least priority items.
	 */
	all_items?: boolean
	/**
	 * Maximum number of this item the mob will hold.
	 */
	all_items_max_amount?: number
	/**
	 * Number of this item considered extra that the entity wants to share.
	 */
	all_items_surplus_amount?: number
	/**
	 * Number of this item this entity wants to share.
	 */
	all_items_want_amount?: number
	/**
	 * List of items that the entity wants to share.
	 */
	items?: readonly {
		/**
		 * Mob will admire the item after picking up by looking at it. For this to happen the mob needs to have an Admire component and an Admire goal.
		 * Title: Admire
		 */
		admire?: boolean
		/**
		 * Mob will barter for the item after picking it up. For this to work the mob needs to have a Barter component and a Barter goal.
		 * Title: Barter
		 */
		barter?: boolean
		/**
		 * Determines whether the mob will consume the item or not.
		 * Title: Consume Item
		 */
		consume_item?: boolean
		/**
		 * Defines the item this entity wants to craft with the item defined above. Should be an item name.
		 * Title: Craft Into
		 */
		craft_into?: string
		/**
		 * The name of the item.
		 */
		item?: ItemIdentifier
		/**
		 * Aux value for the item.
		 * Title: Item Aux
		 */
		item_aux?: number
		/**
		 * Maximum number of this item the mob will hold.
		 * Title: Maximum Amount
		 */
		max_amount?: number
		/**
		 * Maximum number of this item the mob will pick up during a single goal tick.
		 * Title: Pickup Limit
		 */
		pickup_limit?: number
		/**
		 * Prioritizes which items the entity prefers. 0 is the highest priority.
		 * Title: Priority
		 */
		priority?: number
		/**
		 * Determines whether the mob will try to put the item in its inventory if it has the inventory component and if it can't be equipped.
		 * Title: Stored In Inventory
		 */
		stored_in_inventory?: boolean
		/**
		 * Number of this item considered extra that the entity wants to share.
		 * Title: Surplus Amount
		 */
		surplus_amount?: number
		/**
		 * Number of this item this entity wants to have.
		 * Title: Want Amount
		 */
		want_amount?: number
		/**
		 * Determines whether the mob can only pickup the item and not drop it.
		 * Title: Pickup Only
		 */
		pickup_only?: boolean
	}[]
	/**
	 * Determines whether the mob can only pickup one item at a time.
	 */
	singular_pickup?: boolean
}

/**
 * Defines the entity's ranged attack behavior.
 * Title: Shooter
 */
export interface Shooter {
	/**
	 * ID of the Potion effect to be applied on hit.
	 */
	aux_val?: number
	/**
	 * Actor definition to use as projectile for the ranged attack. The actor definition must have the projectile component to be able to be shot as a projectile
	 */
	def?: string
	/**
	 * Sets whether the projectiles being used are flagged as magic. If set, the ranged attack goal will not be used at the same time as other magic goals, such as minecraft:behavior.drink_potion.
	 */
	magic?: boolean
	/**
	 * Velocity in which the projectiles will be shot. A power of 0 will be overwritten by the default projectile throw power.
	 */
	power?: number
	/**
	 * List of projectiles that can be used by the shooter. Projectiles are evaluated in the order of the list; after a projectile is chosen, the rest of the list is ignored.
	 */
	projectiles?: readonly (
		| string
		| {
				/**
				 * ID of the Potion effect to be applied on hit.
				 * Title: Aux Val
				 */
				aux_val?: number
				/**
				 * Actor definition to use as projectile for the ranged attack. The actor definition must have the projectile component to be able to be shot as a projectile
				 * Title: Def
				 */
				def?: string
				filters?: Filters
		  }
	)[]
	/**
	 * Sound that is played when the shooter shoots a projectile.
	 */
	sound?: string
}

/**
 * Defines the entity's `sit` state.
 * Title: Sittable
 */
export interface Sittable {
	/**
	 * Event to run when the entity enters the `sit` state.
	 */
	sit_event?: Event
	/**
	 * Event to run when the entity exits the `sit` state.
	 */
	stand_event?: Event
}

/**
 * Skin ID value. Can be used to differentiate skins, such as base skins for villagers.
 * Title: Skin Id
 */
export interface SkinId {
	/**
	 * The ID of the skin. By convention, 0 is the ID of the base skin
	 */
	value?: number
}

/**
 * Sets the entity's base volume for sound effects.
 * Title: Sound Volume
 */
export interface SoundVolume {
	/**
	 * The value of the volume the entity uses for sound effects.
	 */
	value?: number
}

/**
 * Enables interacting with this entity using its own spawn egg to spawn a born child. Runs the "minecraft:entity_born" event on the created entity as well as the defined "on_spawn" event.
 */
export type SpawnEggInteraction = Record<string, never>

/**
 * Adds a timer after which this entity will spawn another entity or item (similar to vanilla's chicken's egg-laying behavior).
 * Title: Spawn Entity
 */
export interface SpawnEntity {
	/**
	 * The entities to spawn.
	 */
	entities?: EntitySpawn | readonly EntitySpawn[]
}

/**
 * Component for spawning entities when an entity perishes.
 * Title: Spawn On Death
 */
export interface SpawnOnDeath {
	/**
	 * Additional random range of entities to spawn
	 */
	additional_spawn_range?: BHE
	/**
	 * What entity to spawn, defaults to owning entity when not set
	 */
	entity_to_spawn?: string
	/**
	 * Conditions that need to be met for the behavior to start.
	 */
	filters?: Filters
	/**
	 * If true, the entity will inherit the name of the parent entity, defaults to true when not set
	 */
	inherit_parent_name?: boolean
	/**
	 * How many entities to spawn, defaults to 1 when not set
	 */
	spawn_amount?: number
	/**
	 * Spawn method
	 */
	spawn_method?: 'born' | 'spawned' | 'summoned'
}

/**
 * Defines what mob effects to add and remove to the entity when adding this component.
 * Title: Spell Effects
 */
export interface SpellEffects {
	/**
	 * List of effects to add to this entity after adding this component.
	 */
	add_effects?: readonly {
		/**
		 * The level of the effect, same as used in the /effect command (0 for level I, 1 for level II, etc). Defaults to 0. NOTE: Values can be negative but its not an intentional feature
		 * Title: Amplifier
		 */
		amplifier?: number
		/**
		 * Boolean value that should cause the particles emitted by the entity to be partially transparent. This does not work properly, resulting in this property having no effect. Defaults to false.
		 * Title: Ambient
		 */
		ambient?: boolean
		/**
		 * The amount of time in seconds the effect should last. This allows for fractional numbers. For example, instant effects should be set to 0.05 seconds (one tick).
		 * Title: Duration
		 */
		duration?: number | 'infinite'
		/**
		 * Whether the effect displays an on-screen animation.
		 * Title: Display On Screen Animation
		 */
		display_on_screen_animation?: boolean
		/**
		 * The string identifier of the status effect to add. These are the same as used in the /effect command.
		 * Title: Effect
		 */
		effect?: Effect
		/**
		 * Whether the effect is visible.
		 * Title: Visible
		 */
		visible?: boolean
	}[]
	/**
	 * List of identifiers of effects to be removed from this entity after adding this component.
	 */
	remove_effects?: readonly string[]
}

/**
 * Turns the entity's head toward targets set by look behaviors along the shortest arc in 3D.
 * Title: Spherical Look Control
 */
export interface SphericalLookControl {
	/**
	 * Allowed pitch in degrees, from -90 (straight up) to 90 (straight down). Set both limits to the same value for fixed pitch.
	 */
	pitch_limits?: {
		min: number
		max: number
	}
	/**
	 * Speed in degrees per second used to return the head's pitch to the nearest value within `pitch_limits` when no look request is present. Set to zero to disable idle pitch recovery. Does not limit turning toward requested targets.
	 */
	pitch_recovery_speed?: number
	/**
	 * Distance in blocks at or below which the look behavior's average pitch and yaw speed applies unchanged. Beyond this distance, turn speed is multiplied by `reference_distance` divided by the target distance. Distance is measured from the entity's breathing point to the requested look position. Applies only to position targets. Omit to disable distance scaling.
	 */
	reference_distance?: number
}

/**
 * Defines the entity's strength to carry items.
 * Title: Strength
 */
export interface Strength {
	/**
	 * The maximum strength of this entity.
	 */
	max?: number
	/**
	 * The initial value of the strength.
	 */
	value?: number
}

/**
 * Allows this entity to remember suspicious locations.
 */
export type SuspectTracking = Record<string, never>

/**
 * Defines the rules for a mob to be tamed by the player.
 * Title: Tameable
 */
export interface Tameable {
	/**
	 * The chance of taming the entity with each item use between 0.0 and 1.0, where 1.0 is 100%
	 */
	probability?: number
	/**
	 * Event to run when this entity becomes tamed.
	 */
	tame_event?: Event
	/**
	 * The list of items that can be used to tame this entity.
	 */
	tame_items?:
		| readonly (
				| ItemIdentifier
				| {
						item?: BB
						/**
						 * The item used will transform to this item upon successful interaction. Format: itemName:auxValue
						 * Title: Result Item
						 */
						result_item?: BB
				  }
		  )[]
		| ItemIdentifier
}

/**
 * Allows the Entity to be tamed by mounting it.
 * Title: Tamemount
 */
export interface Tamemount {
	/**
	 * The amount the entity's temper will increase when mounted.
	 */
	attempt_temper_mod?: number
	/**
	 * The list of items that, if carried while interacting with the entity, will anger it.
	 */
	auto_reject_items?: readonly DBG_auto_reject_items[]
	/**
	 * The list of items that can be used to increase the entity's temper and speed up the taming process.
	 */
	feed_items?: readonly DBG_feed_items[]
	/**
	 * The text that shows in the feeding interact button.
	 */
	feed_text?: string
	/**
	 * The maximum value for the entity's random starting temper.
	 */
	max_temper?: number
	/**
	 * The minimum value for the entity's random starting temper.
	 */
	min_temper?: number
	/**
	 * The text that shows in the riding interact button.
	 */
	ride_text?: string
	/**
	 * Event that triggers when the entity becomes tamed.
	 */
	tame_event?: Event
}

/**
 * Defines the entity's range within which it can see or sense other entities to target them.
 * Title: Target Nearby Sensor
 */
export interface TargetNearbySensor {
	/**
	 * Whether the other entity needs to be visible to trigger `inside` events.
	 */
	must_see?: boolean
	/**
	 * Maximum distance in blocks that another entity will be considered in the `inside` range.
	 */
	inside_range?: number
	/**
	 * Event to call when an entity gets in the inside range. Can specify `event` for the name of the event and `target` for the target of the event
	 */
	on_inside_range?: Event
	/**
	 * Event to call when an entity gets in the outside range. Can specify `event` for the name of the event and `target` for the target of the event
	 */
	on_outside_range?: Event
	/**
	 * Event to call when an entity exits visual range. Can specify `event` for the name of the event and `target` for the target of the event
	 */
	on_vision_lost_inside_range?: Event
	/**
	 * Maximum distance in blocks that another entity will be considered in the `outside` range.
	 */
	outside_range?: number
}

/**
 * Defines an entity's teleporting behavior.
 * Title: Teleport
 */
export interface Teleport {
	/**
	 * If set to true, the entity can teleport into blocks that contain liquids, such as water.
	 */
	can_teleport_into_liquid?: boolean
	/**
	 * Modifies the chance that the entity will teleport if the entity is in darkness.
	 */
	dark_teleport_chance?: number
	/**
	 * Modifies the chance that the entity will teleport if the entity is in daylight.
	 */
	light_teleport_chance?: number
	/**
	 * Maximum amount of time in seconds between random teleports.
	 */
	max_random_teleport_time?: number
	/**
	 * Minimum amount of time in seconds between random teleports.
	 */
	min_random_teleport_time?: number
	/**
	 * The level sound event which is played after a successful teleportation. Entities without a sound bound to this event play the default teleport sound. Use 'undefined' for a silent teleport.
	 */
	on_teleport_sound?: SoundEvent
	/**
	 * Entity will teleport to a random position within the area defined by this cube.
	 */
	random_teleport_cube?: VectorOf3Items
	/**
	 * If true, the entity will teleport randomly.
	 */
	random_teleports?: boolean
	/**
	 * Minimum distance the entity needs to be from the target to start teleporting towards it.
	 */
	target_distance?: number
	/**
	 * The chance that the entity will teleport between 0.0 and 1.0. 1.0 means 100%
	 */
	target_teleport_chance?: number
	/**
	 * The minimum and maximum distance the entity can teleport toward the target. Negative values teleport away from the target. Values need to be between -32 and 32.
	 */
	target_teleport_distance?: {
		min: number
		max: number
	}
	/**
	 * The maximum random offset, on each axis and in either direction, added to the teleport directional vector. The y offset is rounded down to whole blocks. Values need to be between 0 and 32.
	 */
	target_teleport_offset?: [number, number, number]
	/**
	 * If true, the entity will attempt to teleport away from projectiles about to hit it
	 */
	teleports_on_projectile_hit?: boolean
	/**
	 * Filter that an incoming projectile must meet to trigger a teleport attempt
	 */
	projectile_filter?: Filters
}

/**
 * Defines if the entity ticks the world and the radius around it to tick.
 * Title: Tick World
 */
export interface TickWorld {
	/**
	 * The distance at which the closest player has to be before this entity despawns. This option will be ignored if never_despawn is true. Min: 128 blocks.
	 */
	distance_to_players?: number
	/**
	 * If true, this entity will not despawn even if players are far away. If false, distance_to_players will be used to determine when to despawn.
	 */
	never_despawn?: boolean
	/**
	 * The area around the entity to tick. Default: 2. Allowed range: 2-6.
	 */
	radius?: number
}

/**
 * Fires entity events when named time markers fire on world clocks.
 * Title: Time Marker Sensor
 */
export interface TimeMarkerSensor {
	/**
	 * The world clock time markers to listen for. Entries identical to an earlier entry are ignored.
	 */
	triggers: readonly {
		/**
		 * The name of the world clock to listen to.
		 * Title: Clock
		 */
		clock: string
		/**
		 * The name of the time marker on the clock to listen for.
		 * Title: Time Marker
		 */
		time_marker: string
		/**
		 * Event to fire on this entity when the time marker fires.
		 * Title: On Time Marker
		 */
		on_time_marker: Trigger2
	}[]
}

/**
 * Adds a timer after which an event will fire.
 * Title: Timer
 */
export interface Timer {
	/**
	 * If true, the timer will restart every time after it fires.
	 */
	looping?: boolean
	/**
	 * If true, the amount of time on the timer will be random between the Minimum and Maximum values specified in time.
	 */
	randomInterval?: boolean
	/**
	 * Amount of time in seconds for the timer. Specified as a pair of numbers (Minimum and max). Incompatible with random_time_choices.
	 */
	time?: BDB
	/**
	 * Event to fire when the time on the timer runs out.
	 */
	time_down_event?: Event
	/**
	 * This is a list of objects, representing one value in seconds that can be picked before firing the event and an optional weight. Incompatible with time.
	 */
	random_time_choices?: readonly {
		/**
		 * The weight on how likely this section is to trigger.
		 * Title: Weight
		 */
		weight?: number
		/**
		 * The value in seconds that would be used if this section was picked.
		 * Title: Value
		 */
		value?: number
	}[]
}

/**
 * Resupplies an entity's trade.
 */
export type TradeResupply = Record<string, never>

/**
 * Defines this entity's ability to trade with players.
 * Title: Trade Table
 */
export interface TradeTable {
	/**
	 * Determines when the mob transforms, if the trades should be converted when the new mob has a economy_trade_table. When the trades are converted, the mob will generate a new trade list with their new trade table, but then it will try to convert any of the same trades over to have the same enchantments and user data. For example, if the original has a Emerald to Enchanted Iron Sword (Sharpness 1), and the new trade also has an Emerald for Enchanted Iron Sword, then the enchantment will be Sharpness 1.
	 */
	convert_trades_economy?: boolean
	/**
	 * Name to be displayed while trading with this entity.
	 */
	display_name?: string
	/**
	 * Used to determine if trading with entity opens the new trade screen.
	 */
	new_screen?: boolean
	/**
	 * Determines if the trades should persist when the mob transforms. This makes it so that the next time the mob is transformed to something with a trade_table or economy_trade_table, then it keeps their trades.
	 */
	persist_trades?: boolean
	/**
	 * File path relative to the resource pack root for this entity's trades.
	 */
	table?: string
}

/**
 * Causes an entity to leave a trail of blocks as it moves about the world. Obeys Mob Griefing rules.
 * Title: Trail
 */
export interface Trail {
	/**
	 * The type of block that is placed. Solid blocks cannot be placed at the entity's position when offset is [0, 0, 0].
	 */
	block_type?: string
	/**
	 * Controls the horizontal placement pattern. 'corners' places four corner blocks, 'square' fills a square, and 'circle' fills a circular disk.
	 */
	shape?: 'corners' | 'square' | 'circle'
	/**
	 * Maximum horizontal distance from the center at which blocks can be placed.
	 */
	extent?: number
	/**
	 * Offset from the entity's position for placement and checks. X and Z rotate with the nearest cardinal facing. Y is vertical.
	 */
	offset?: [number, number, number]
	/**
	 * Entity conditions that must pass before the trail places blocks.
	 */
	placement_filter?: Filters
	/**
	 * Use 'none' to skip checks, 'block' to check block conditions, or 'standard' to also check normal placement rules such as entity clearance.
	 */
	placement_checks?: 'none' | 'block' | 'standard'
	/**
	 * All conditions must pass. Block types within a condition are alternatives.
	 */
	placement_conditions?: readonly {
		/**
		 * Vertical offset from the trail block placement position.
		 * Title: Y Offset
		 */
		y_offset?: number
		/**
		 * Block types that satisfy this condition at its vertical offset from the placement position.
		 * Title: Block Types
		 */
		block_types?: readonly BlockReference[]
	}[]
	/**
	 * If true, the entity places blocks only when it moves into a different block position or lands.
	 */
	place_only_on_block_position_change?: boolean
}

/**
 * Defines an entity's transformation from the current definition into another
 * Title: Transformation
 */
export interface Transformation {
	/**
	 * List of components to add to the entity after the transformation.
	 */
	add?: {
		/**
		 * Names of component groups to add.
		 */
		component_groups?: readonly string[]
	}
	/**
	 * Sound to play when the transformation starts.
	 */
	begin_transform_sound?: readonly SoundEvent[]
	/**
	 * Defines the properties of the delay for the transformation.
	 */
	delay?: {
		/**
		 * Chance that the entity will look for nearby blocks that can speed up the transformation. Value must be between 0.0 and 1.0
		 */
		block_assist_chance?: number
		/**
		 * Chance that, once a block is found, will help speed up the transformation.
		 */
		block_chance?: number
		/**
		 * Maximum number of blocks the entity will look for to aid in the transformation. If not defined or set to 0, it will be set to the block radius
		 */
		block_max?: number
		/**
		 * Distance in Blocks that the entity will search for blocks that can help the transformation.
		 */
		block_radius?: number
		/**
		 * List of blocks that can help the transformation of this entity.
		 */
		block_types?: readonly BlockIdentifier[]
		/**
		 * Time in seconds before the entity transforms.
		 */
		value?: number
	}
	/**
	 * Cause the entity to drop all equipment upon transformation.
	 */
	drop_equipment?: boolean
	/**
	 * Cause the entity to drop all items in inventory upon transformation.
	 */
	drop_inventory?: boolean
	/**
	 * Entity Definition that this entity will transform into.
	 */
	into?: string
	/**
	 * If this entity has trades and has leveled up, it should maintain that level after transformation.
	 */
	keep_level?: boolean
	/**
	 * If this entity is owned by another entity, it should remain owned after transformation.
	 */
	keep_owner?: boolean
	/**
	 * Cause the entity to keep equipment after going through transformation.
	 */
	preserve_equipment?: boolean
	/**
	 * Sound to play when the entity is done transforming.
	 */
	transformation_sound?: readonly SoundEvent[]
}

/**
 * An entity with this component will NEVER persist, and forever disappear when unloaded.
 */
export type Transient = Record<string, never>

/**
 * Allows this entity to trust multiple players.
 */
export type Trust = Record<string, never>

/**
 * Defines the rules for a mob to trust players.
 * Title: Trusting
 */
export interface Trusting {
	/**
	 * The chance of the entity trusting with each item use between 0.0 and 1.0, where 1.0 is 100%
	 */
	probability?: number
	/**
	 * Event to run when this entity becomes trusting.
	 */
	trust_event?: Event
	/**
	 * The list of items that can be used to get the entity to trust players.
	 */
	trust_items?: readonly ItemIdentifier[]
}

/**
 * Defines the families this entity belongs to.
 * Title: Type Family
 */
export interface TypeFamily {
	/**
	 * List of family names.
	 */
	family: readonly string[]
}

/**
 * Allows the entity to automatically determine which ambient sound to play: 		\n - `ambient.in.air` when not on the ground 		\n - `ambient.in.water` when its head is in water 		\n - `ambient.baby` if it is a baby 		\n - `ambient` otherwise
 */
export type UsesLegacyAmbientSounds = Record<string, never>

/**
 * When set, legacy calculations are used when applying "minecraft:friction_modifier". This component is automatically added to legacy content to preserve existing behavior. The legacy calculations are incorrect and should not be used for new content.
 */
export type UsesLegacyFriction = Record<string, never>

/**
 * When present, air drag is applied uniformly on both the vertical and horizontal axes, instead of being biased toward horizontal movement.
 */
export type UsesUniformAirDrag = Record<string, never>

/**
 * Entities with this component will have a maximum auto step height that is different depending on wether they are on a block that prevents jumping. Incompatible with "runtime_identifier": "minecraft:horse".
 * Title: Variable Max Auto Step
 */
export interface VariableMaxAutoStep {
	/**
	 * The maximum auto step height when on any other block.
	 */
	base_value?: number
	/**
	 * The maximum auto step height when on any other block and controlled by the player.
	 */
	controlled_value?: number
	/**
	 * The maximum auto step height when on a block that prevents jumping.
	 */
	jump_prevented_value?: number
}

/**
 * Used to differentiate the component group of a variant of an entity from others (e.g. ocelot, villager) Parameters
 * Title: Variant
 */
export interface Variant {
	/**
	 * The ID of the variant. By convention, 0 is the ID of the base entity
	 */
	value: number
}

/**
 * When configured as a rideable entity, the entity will move upwards or downwards when the player uses the jump action.
 * Title: Vertical Movement Action
 */
export interface VerticalMovementAction {
	/**
	 * Vertical velocity to apply when jump action is issued.
	 */
	vertical_velocity?: number
}

/**
 * Vibrations emitted by this entity will be ignored.
 */
export type VibrationDamper = Record<string, never>

/**
 * This entity will respond to vibrations.
 */
export type VibrationListener = Record<string, never>

/**
 * Sets the speed multiplier for this entity's walk animation speed.
 * Title: Walk Animation Speed
 */
export interface WalkAnimationSpeed {
	/**
	 * The higher the number, the faster the animation for walking plays. A value of 1.0 means normal speed, while 2.0 means twice as fast
	 */
	value?: number
}

/**
 * Sets that this entity wants to become a jockey.
 */
export type WantsJockey = Record<string, never>

/**
 * Defines the speed with which an entity can move through water.
 * Title: Water Movement
 */
export interface WaterMovement {
	/**
	 * Drag factor to determine movement speed when in water.
	 */
	drag_factor?: number
}

/**
 * Enables the mob to admire items that have been configured as admirable. Must be used in combination with the admire_item component.
 * Title: Admire Item
 */
export interface AdmireItem2 {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * The sound event to play when admiring the item.
	 */
	admire_item_sound?: SoundEvent
	/**
	 * The event to run when admiring the item.
	 */
	on_admire_item_start?: Event2
	/**
	 * The event to run when no longer admiring the item.
	 */
	on_admire_item_stop?: Event2
	/**
	 * The range of time in seconds to randomly wait before playing the sound again.
	 */
	sound_interval?: BDB | number
}

/**
 * Enables an aquatic mob to dash at its target with knockback; includes overshoot and cooldown settings.
 * Title: Aquatic Charge Attack
 */
export interface AquaticChargeAttack {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Horizontal reach grown around the mob's AABB to register a hit.
	 */
	attack_reach?: number
	/**
	 * Range of time in seconds to wait before starting another charge.
	 */
	charge_cooldown_time?: BDB
	/**
	 * Distance beyond the target the mob aims during a charge.
	 */
	charge_overshoot_distance?: number
	/**
	 * Absolute speed used during the charge attack.
	 */
	charge_speed?: number
	/**
	 * Knockback force applied to the target on hit.
	 */
	knockback_force?: number
	/**
	 * Maximum distance at which the mob attempts a charge.
	 */
	max_charge_distance?: number
}

/**
 * Allows this entity to avoid certain blocks.
 * Title: Avoid Block
 */
export interface AvoidBlock {
	priority?: Priority
	/**
	 * Should start tick interval.
	 */
	tick_interval?: number
	control_flags?: ControlFlags
	/**
	 * Maximum distance to look for a block in xz.
	 */
	search_range?: number
	/**
	 * Maximum distance to look for a block in y.
	 */
	search_height?: number
	/**
	 * Modifier for sprint speed. 1.0 means keep the regular speed, while higher numbers make the sprint speed faster.
	 */
	sprint_speed_modifier?: number
	/**
	 * Block search method.
	 */
	target_selection_method?: 'random' | 'nearest'
	/**
	 * List of block types this mob avoids.
	 */
	target_blocks?: readonly BB[]
	/**
	 * The sound event to play when the mob is avoiding a block.
	 */
	avoid_block_sound?: SoundEvent
	/**
	 * Modifier for walking speed. 1.0 means keep the regular speed, while higher numbers make the walking speed faster.
	 */
	walk_speed_modifier?: number
	/**
	 * Escape trigger.
	 */
	on_escape?: readonly Event2[]
	/**
	 * The range of time in seconds to randomly wait before playing the sound again.
	 */
	sound_interval?: BDB | number
}

/**
 * Allows the entity to run away from other entities that meet the criteria specified.
 * Title: Avoid Mob Type
 */
export interface AvoidMobType {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * The sound event to play when the mob is avoiding another mob.
	 */
	avoid_mob_sound?: SoundEvent
	/**
	 * The next target position the entity chooses to avoid another entity will be chosen within this XZ Distance.
	 */
	avoid_target_xz?: number
	/**
	 * The next target position the entity chooses to avoid another entity will be chosen within this Y Distance.
	 */
	avoid_target_y?: number
	/**
	 * Whether or not to ignore direct line of sight while this entity is running away from other specified entities.
	 */
	ignore_visibilty?: boolean
	/**
	 * Maximum distance to look for an avoid target for the entity.
	 */
	max_dist?: number
	/**
	 * How many blocks away from its avoid target the entity must be for it to stop fleeing from the avoid target.
	 */
	max_flee?: number
	/**
	 * Percent chance this entity will stop avoiding another entity based on that entity's strength, where 1.0 = 100%.
	 */
	probability_per_strength?: number
	/**
	 * Determine if we should remove target when fleeing or not.
	 */
	remove_target?: boolean
	/**
	 * How many blocks within range of its avoid target the entity must be for it to begin sprinting away from the avoid target.
	 */
	sprint_distance?: number
	/**
	 * Multiplier for sprint speed. 1.0 means keep the regular speed, while higher numbers make the sprint speed faster.
	 */
	sprint_speed_multiplier?: number
	/**
	 * Multiplier for walking speed. 1.0 means keep the regular speed, while higher numbers make the walking speed faster.
	 */
	walk_speed_multiplier?: number
	/**
	 * If true, visbility between this entity and the mob type will not be checked.
	 */
	ignore_visibility?: boolean
	/**
	 * The list of conditions another entity must meet to be a valid target to avoid.
	 */
	entity_types?: EntityTypes
	/**
	 * Event that is triggered when escaping from a mob.
	 */
	on_escape_event?: Event2
	/**
	 * The range of time in seconds to randomly wait before playing the sound again.
	 */
	sound_interval?: BDB | number
}

/**
 * Enables the mob to barter for items that have been configured as barter currency. Must be used in combination with the barter component
 * Title: Barter
 */
export interface Barter2 {
	priority?: Priority
}

/**
 * Allows this mob to look at and follow the player that holds food they like.
 * Title: Beg
 */
export interface Beg {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * List of items that this mob likes.
	 */
	items?: readonly BB[]
	/**
	 * Distance in blocks the mob will beg from.
	 */
	look_distance?: number
	/**
	 * The range of time in seconds this mob will stare at the player holding a food they like, begging for it.
	 */
	look_time?: BHE
}

/**
 * Allows this mob to break doors.
 * Title: Break Door
 */
export interface BreakDoor {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
}

/**
 * Allows this mob to breed with other mobs.
 * Title: Breed
 */
export interface Breed {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
}

/**
 * Allows this entity to celebrate surviving a raid by shooting fireworks.
 * Title: Celebrate Survive
 */
export interface CelebrateSurvive {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Minimum and maximum time between firework (positive, in seconds).
	 */
	fireworks_interval?: BDB
	/**
	 * The duration in seconds that the celebration lasts for.
	 */
	duration?: number
	/**
	 * The event to trigger when the goal's duration expires.
	 */
	on_celebration_end_event?: Event2
}

/**
 * Allows this entity to celebrate surviving a raid by making celebration sounds and jumping.
 * Title: Celebrate
 */
export interface Celebrate {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * The sound event to trigger during the celebration.
	 */
	celebration_sound?: SoundEvent
	/**
	 * The duration in seconds that the celebration lasts for.
	 */
	duration?: number
	/**
	 * Minimum and maximum time between jumping (positive, in seconds).
	 */
	jump_interval?: BDB
	/**
	 * The event to trigger when the goal's duration expires.
	 */
	on_celebration_end_event?: Trigger2
	/**
	 * Minimum and maximum time between sound events (positive, in seconds).
	 */
	sound_interval?: BDB
}

/**
 * Allows this entity to damage a target by using a running attack.
 * Title: Charge Attack
 */
export interface ChargeAttack {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	/**
	 * A charge attack cannot start if the entity is farther than this distance to the target.
	 */
	max_distance?: number
	/**
	 * A charge attack cannot start if the entity is closer than this distance to the target.
	 */
	min_distance?: number
	/**
	 * Percent chance this entity will start a charge attack, if not already attacking (1.0 = 100%)
	 */
	success_rate?: number
}

/**
 * Allows an entity to charge and use their held item.
 * Title: Charge Held Item
 */
export interface ChargeHeldItem {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * The list of items that can be used to charge the held item. This list is required and must have at least one item in it.
	 */
	items?: readonly BB[]
}

/**
 * Causes an entity to circle around an anchor point placed near a point or target.
 * Title: Circle Around Anchor
 */
export interface CircleAroundAnchor {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	/**
	 * Horizontal distance from the anchor point this entity must stay within upon a successful radius adjustment.
	 */
	radius_range?: BDB
	/**
	 * A random value to determine when to increase the size of the radius up to the maximum. This has a 1/value chance every tick to do so.
	 */
	radius_change_chance?: number
	/**
	 * The number of blocks above the target that the next anchor point can be set. This value is used only when the entity is tracking a target.
	 */
	height_above_target_range?: BDB
	/**
	 * The range of height in blocks offset the mob can have from it's anchor point.
	 */
	height_offset_range?: BDB
	/**
	 * A random value to determine when to change the height of the mob from the anchor point. This has a 1/value chance every tick to do so.
	 */
	height_change_chance?: number
	/**
	 * Maximum distance from the anchor-point in which this entity considers itself to have reached the anchor point. This is to prevent the entity from bouncing back and forth trying to reach a specific spot.
	 */
	goal_radius?: number
	/**
	 * The number of blocks to increase the current movement radius by, upon successful `radius_adjustment_chance`. If the current radius increases over the range maximum, the current radius will be set back to the range minimum and the entity will change between clockwise and counter-clockwise movement.
	 */
	radius_change?: number
	/**
	 * Percent chance to determine how often to increase the size of the current movement radius around the anchor point. 1 = 100%. `radius_change_chance` is deprecated and has been replaced with `radius_adjustment_chance`.
	 */
	radius_adjustment_chance?: number
	/**
	 * Percent chance to determine how often to increase or decrease the current height around the anchor point. 1 = 100%. `height_change_chance` is deprecated and has been replaced with `height_adjustment_chance`.
	 */
	height_adjustment_chance?: number
	/**
	 * Number of degrees to change this entity's facing by, when the entity selects its next anchor point.
	 */
	angle_change?: number
}

/**
 * Allows the entity to be controlled by the player using an item in the item_controllable property (required). Also requires the minecraft:movement property, and the minecraft:rideable property. On every tick, the entity will attempt to rotate towards where the player is facing with the control item whilst simultaneously moving forward.
 * Title: Controlled By Player
 */
export interface ControlledByPlayer {
	priority?: Priority
	/**
	 * The entity will attempt to rotate to face where the player is facing each tick. The entity will target this percentage of their difference in their current facing angles each tick (from 0.0 to 1.0 where 1.0 = 100%). This is limited by FractionalRotationLimit. A value of 0.0 will result in the entity no longer turning to where the player is facing.
	 */
	fractional_rotation?: number
	/**
	 * Limits the total degrees the entity can rotate to face where the player is facing on each tick.
	 */
	fractional_rotation_limit?: number
	/**
	 * Speed multiplier of mount when controlled by player.
	 */
	mount_speed_multiplier?: number
}

/**
 * Allows the entity to croak at a random time interval with configurable conditions.
 * Title: Croak
 */
export interface Croak {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Random range in seconds after which the croaking stops. Can also be a constant.
	 */
	duration?: BDB
	/**
	 * Conditions for the behavior to start and keep running. The interval between runs only starts after passing the filters.
	 */
	filters?: Filters
	/**
	 * Random range in seconds between runs of this behavior. Can also be a constant.
	 */
	interval?: BDB
}

/**
 * Allows the mob to target another mob that hurts an entity it trusts.
 * Title: Defend Trusted Target
 */
export interface DefendTrustedTarget {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Sound to occasionally play while defending.
	 */
	aggro_sound?: SoundEvent
	/**
	 * Time in seconds between attacks.
	 */
	attack_interval?: number
	/**
	 * If true, only entities in this mob's viewing range can be selected as targets.
	 */
	must_see?: boolean
	/**
	 * Determines the amount of time in seconds that this mob will look for a target before forgetting about it and looking for a new one when the target isn't visible any more.
	 */
	must_see_forget_duration?: number
	/**
	 * The event to run when this mob starts to defend the entity it trusts.
	 */
	on_defend_start?: Event2
	/**
	 * Distance in blocks that the target can be within to launch an attack.
	 */
	within_radius?: number
	/**
	 * List of entity types that this mob considers valid targets.
	 */
	entity_types?: EntityTypes
	/**
	 * Probability that a sound will play.
	 */
	sound_chance?: number
}

/**
 * Allows the entity to stay in a village and defend the village from aggressors. If a player is in bad standing with the village this goal will cause the entity to attack the player regardless of filter conditions.
 * Title: Defend Village Target
 */
export interface DefendVillageTarget {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * List of entity types this mob considers a threat to the village.
	 */
	entity_types?: EntityTypes
	/**
	 * If true, this entity can attack its owner.
	 */
	attack_owner?: boolean
	/**
	 * The percentage chance that the entity has to attack aggressors of its village, where 1.0 = 100%.
	 */
	attack_chance?: number
	/**
	 * If true, this entity requires a path to the target.
	 */
	must_reach?: boolean
	/**
	 * Determines if target-validity requires this entity to be in range only, or both in range and in sight.
	 */
	must_see?: boolean
	/**
	 * Time (in seconds) the target must not be seen by this entity to become invalid. Used only if "must_see" is true.
	 */
	must_see_forget_duration?: number
	/**
	 * Time (in seconds) this entity can continue attacking the target after the target is no longer valid.
	 */
	persist_time?: number
	/**
	 * Maximum distance this entity can be from the target when following it, otherwise the target becomes invalid. This value is only used if the entity doesn't declare "minecraft:follow_range".
	 */
	within_radius?: number
}

/**
 * Allows an entity to attack, while also delaying the damage-dealt until a specific time in the attack animation.
 * Title: Delayed Attack
 */
export interface DelayedAttack {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * The entity's attack animation will play out over this duration (in seconds). Also controls attack cooldown.
	 */
	attack_duration?: number
	/**
	 * Allows the entity to use this attack behavior, only once EVER.
	 */
	attack_once?: boolean
	/**
	 * Defines the entity types this entity will attack.
	 */
	attack_types?: string
	/**
	 * If the entity is on fire, this allows the entity's target to catch on fire after being hi
	 */
	can_spread_on_fire?: boolean
	/**
	 * The percentage into the attack animation to apply the damage of the attack (1.0 = 100%).
	 */
	hit_delay_pct?: number
	/**
	 * Time (in seconds) to add to attack path recalculation when the target is beyond the "path_inner_boundary".
	 */
	inner_boundary_time_increase?: number
	/**
	 * Unused. No effect on "minecraft:behavior.melee_attack".
	 */
	max_dist?: number
	/**
	 * Maximum base time (in seconds) to recalculate new attack path to target (before increases applied).
	 */
	max_path_time?: number
	/**
	 * Field of view (in degrees) when using the sensing component to detect an attack target.
	 */
	melee_fov?: number
	/**
	 * Minimum base time (in seconds) to recalculate new attack path to target (before increases applied).
	 */
	min_path_time?: number
	/**
	 * Defines the event to trigger when this entity successfully attacks.
	 */
	on_attack?: Trigger2
	/**
	 * Defines the event to trigger when this entity kills the target.
	 */
	on_kill?: Trigger2
	/**
	 * Time (in seconds) to add to attack path recalculation when the target is beyond the "path_outer_boundary".
	 */
	outer_boundary_time_increase?: number
	/**
	 * Time (in seconds) to add to attack path recalculation when this entity cannot move along the current path.
	 */
	path_fail_time_increase?: number
	/**
	 * Distance at which to increase attack path recalculation by "inner_boundary_tick_increase".
	 */
	path_inner_boundary?: number
	/**
	 * Distance at which to increase attack path recalculation by "outer_boundary_tick_increase".
	 */
	path_outer_boundary?: number
	/**
	 * This entity will have a 1 in N chance to stop it's current attack, where N = "random_stop_interval".
	 */
	random_stop_interval?: number
	/**
	 * Used with the base size of the entity to determine minimum target-distance before trying to deal attack damage.
	 */
	reach_multiplier?: number
	/**
	 * Toggles (on/off) the need to have a full path from the entity to the target when using this melee attack behavior.
	 */
	require_complete_path?: boolean
	/**
	 * Allows the actor to be set to persist upon targeting a player.
	 */
	set_persistent?: boolean
	/**
	 * Unused. No effect on "minecraft:behavior.melee_attack".
	 */
	target_dist?: number
	/**
	 * Allows the entity to track the attack target, even if the entity has no sensing.
	 */
	track_target?: boolean
	/**
	 * Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.
	 */
	x_max_rotation?: number
	/**
	 * Maximum rotation (in degrees), on the Y-axis, this entity can rotate its head while trying to look at the target.
	 */
	y_max_head_rotation?: number
	/**
	 * The sound event
	 */
	sound_event?: SoundEvent
}

/**
 * [EXPERIMENTAL BEHAVIOR] Activates the `DIGGING` actor flag during the specified duration. Currently only Warden can use the Dig goal
 * Title: Dig
 */
export interface Dig {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * If true, this behavior can run when this entity is named. Otherwise not.
	 */
	allow_dig_when_named?: boolean
	/**
	 * Indicates that the actor should start digging when it sees daylight.
	 */
	digs_in_daylight?: boolean
	/**
	 * Goal duration in seconds.
	 */
	duration?: number
	/**
	 * The minimum idle time in seconds between the last detected disturbance to the start of digging.
	 */
	idle_time?: number
	/**
	 * If true, finding new suspicious locations count as disturbances that may delay the start of this goal.
	 */
	suspicion_is_disturbance?: boolean
	/**
	 * If true, vibrations count as disturbances that may delay the start of this goal.
	 */
	vibration_is_disturbance?: boolean
	/**
	 * The event to run when the goal start
	 */
	on_start?: Trigger2
}

/**
 * Allows the mob to open and close doors.
 * Title: Door Interact
 */
export interface DoorInteract {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows this entity to attack a player by charging at them. The player is chosen by the "minecraft:behavior.dragonscanning". Note: This behavior can only be used by the ender_dragon entity type.
 * Title: Dragonchargeplayer
 */
export interface Dragonchargeplayer {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * The speed this entity moves when this behavior has started or while it's active.
	 */
	active_speed?: number
	/**
	 * If the dragon is outside the "target_zone" for longer than "continue_charge_threshold_time" seconds, the charge is canceled.
	 */
	continue_charge_threshold_time?: number
	/**
	 * The speed this entity moves while this behavior is not active.
	 */
	flight_speed?: number
	/**
	 * Minimum and maximum distance, from the target, this entity can use this behavior.
	 */
	target_zone?: BDB
	/**
	 * The speed at which this entity turns while using this behavior.
	 */
	turn_speed?: number
}

/**
 * Controls the entity's death state and animation. Note: This behavior can only be used by the ender_dragon entity type.
 * Title: Dragondeath
 */
export interface Dragondeath {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows this entity to use a flame-breath attack. Note: This behavior can only be used by the ender_dragon entity type.
 * Title: Dragonflaming
 */
export interface Dragonflaming {
	priority?: Priority
	/**
	 * Time (in seconds), after roar, to breath flame.
	 */
	cooldown_time?: number
	/**
	 * Time (in seconds), after roar, to breath flame.
	 */
	flame_time?: number
	/**
	 * Number of ground flame-breath attacks to use before flight-takeoff.
	 */
	ground_flame_count?: number
	/**
	 * Time (in seconds) to roar, before breathing flame.
	 */
	roar_time?: number
}

/**
 * Allows the Dragon to fly around in a circle around the center podium. Note: This behavior can only be used by the ender_dragon entity type.
 * Title: Dragonholdingpattern
 */
export interface Dragonholdingpattern {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows the Dragon to stop flying and transition into perching mode. Note: This behavior can only be used by the ender_dragon entity type.
 * Title: Dragonlanding
 */
export interface Dragonlanding {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows an entity to look around for a player to attack while in perch mode. Note: This behavior can only be used by the ender_dragon entity type.
 * Title: Dragonscanning
 */
export interface Dragonscanning {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows this entity to fly around looking for a player to shoot fireballs at. Note: This behavior can only be used by the ender_dragon entity type.
 * Title: Dragonstrafeplayer
 */
export interface Dragonstrafeplayer {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * The speed this entity moves when this behavior has started or while it's active.
	 */
	active_speed?: number
	/**
	 * Maximum distance of this entity's fireball attack while strafing.
	 */
	fireball_range?: number
	/**
	 * The speed this entity moves while this behavior is not active.
	 */
	flight_speed?: number
	/**
	 * Percent chance to to switch this entity's strafe direction between clockwise and counterclockwise. Switch direction chance occurs each time a new target is chosen (1.0 = 100%).
	 */
	switch_direction_probability?: number
	/**
	 * Time (in seconds) the target must be in fireball range, and in view [ie, no solid terrain in-between the target and this entity], before a fireball can be shot.
	 */
	target_in_range_and_in_view_time?: number
	/**
	 * Minimum and maximum distance, from the target, this entity can use this behavior.
	 */
	target_zone?: BDB
	/**
	 * The speed at which this entity turns while using this behavior.
	 */
	turn_speed?: number
	/**
	 * The target must be within "view_angle" degrees of the dragon's current rotation before a fireball can be shot.
	 */
	view_angle?: number
}

/**
 * Allows an entity to leave perch mode and go back to flying around. Note: This behavior can only be used by the ender_dragon entity type.
 * Title: Dragontakeoff
 */
export interface Dragontakeoff {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows the mob to drink milk based on specified environment conditions.
 * Title: Drink Milk
 */
export interface DrinkMilk {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Time (in seconds) that the goal is on cooldown before it can be used again.
	 */
	cooldown_seconds?: number
	/**
	 * Conditions that need to be met for the behavior to start.
	 */
	filters?: Filters
}

/**
 * Allows the mob to drink potions based on specified environment conditions.
 * Title: Drink Potion
 */
export interface DrinkPotion {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Movement speed modifier of the mob when using this AI Goal.
	 */
	speed_modifier?: unknown
	/**
	 * A list of potions that this entity can drink.
	 */
	potions?: readonly {
		/**
		 * The registry ID of the potion to use.
		 * Title: Id
		 */
		id: number
		/**
		 * The percent chance (from 0.0 to 1.0) of this potion being selected when searching for a potion to use.
		 * Title: Chance
		 */
		chance: number
		/**
		 * The filters to use when determining if this potion can be selected.
		 */
		filters: Filters
	}[]
}

/**
 * Allows the entity to move toward a target, and drop an item near the target. This goal requires a "minecraft:navigation" to execute.
 * Title: Drop Item For
 */
export interface DropItemFor {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * The list of conditions another entity must meet to be a valid target to drop an item for.
	 */
	entity_types?: EntityTypes
	/**
	 * Total time that the goal is on cooldown before it can be used again.
	 */
	cooldown?: number
	/**
	 * The percent chance the entity will drop an item when using this goal.
	 */
	drop_item_chance?: number
	/**
	 * Distance in blocks within the entity considers it has reached it's target position.
	 */
	goal_radius?: number
	/**
	 * The loot table that contains the possible loot the entity can drop with this goal.
	 */
	loot_table?: string
	/**
	 * The maximum height the entities head will look at when dropping the item. The entity will always be looking at its target.
	 */
	max_head_look_at_height?: number
	/**
	 * If the target position is farther away than this distance on any tick, the entity will teleport to the target position.
	 */
	minimum_teleport_distance?: number
	/**
	 * The preferred distance the entity tries to be from the target it is dropping an item for.
	 */
	offering_distance?: number
	/**
	 * The event to trigger when the entity attempts to drop an item.
	 */
	on_drop_attempt?: Trigger2
	/**
	 * The number of blocks each tick that the entity will check within its search range and height for a valid block to move to. A value of 0 will have the mob check every block within range in one tick.
	 */
	search_count?: number
	/**
	 * The Height in blocks the entity will search within to find a valid target position.
	 */
	search_height?: number
	/**
	 * The distance in blocks the entity will search within to find a valid target position.
	 */
	search_range?: number
	/**
	 * The numbers of seconds that will pass before the dropped entity can be picked up from the ground.
	 */
	seconds_before_pickup?: number
	/**
	 * The range in blocks within which the entity searches to find a target to drop an item for.
	 */
	target_range?: VectorOf3Items
	/**
	 * When the entity teleports, offset the teleport position by this many blocks in the X, Y, and Z coordinate.
	 */
	teleport_offset?: VectorOf3Items
	/**
	 * The valid times of day that this goal can be used. For reference: noon is 0.0, sunset is 0.25, midnight is 0.5, and sunrise is 0.75, and back to noon for 1.0.
	 */
	time_of_day_range?: BDB
}

/**
 * Allows the entity to consume a block, replace the eaten block with another block, and trigger an event as a result.
 * Title: Eat Block
 */
export interface EatBlock {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * The event to trigger when the block eating animation has completed.
	 */
	on_eat?: Trigger2
	/**
	 * A molang expression defining the success chance the entity has to consume a block.
	 */
	success_chance?: MolangNumber
	/**
	 * The amount of time (in seconds) it takes for the block to be eaten upon a successful eat attempt.
	 */
	time_until_eat?: number
	/**
	 * A collection of pairs of blocks; the first ("eat_block")is the block the entity should eat, the second ("replace_block") is the block that should replace the eaten block.
	 */
	eat_and_replace_block_pairs?: readonly {
		/**
		 * The block the entity should eat.
		 * Title: Block
		 */
		eat_block?: BlockIdentifier
		/**
		 * The block that should replace the eaten block.
		 * Title: Replace Block
		 */
		replace_block?: BlockIdentifier
	}[]
}

/**
 * If the mob is carrying a food item, the mob will eat it and the effects will be applied to the mob.
 * Title: Eat Carried Item
 */
export interface EatCarriedItem {
	priority?: Priority
	/**
	 * Time in seconds the mob should wait before eating the item.
	 */
	delay_before_eating?: number
}

/**
 * [EXPERIMENTAL BEHAVIOR] Allows the entity to eat a specified Mob.
 * Title: Eat Mob
 */
export interface EatMob {
	priority?: Priority
	/**
	 * Sets the time in seconds the eat animation should play for.
	 */
	eat_animation_time?: number
	/**
	 * Sets the sound that should play when eating a mob.
	 */
	eat_mob_sound?: SoundEvent
	/**
	 * The loot table for loot to be dropped when eating a mob.
	 */
	loot_table?: string
	/**
	 * Sets the force which the mob-to-be-eaten is pulled towards the eating mob.
	 */
	pull_in_force?: number
	/**
	 * Sets the desired distance to be reached before eating the mob.
	 */
	reach_mob_distance?: number
	/**
	 * Sets the entity's speed when running toward the target.
	 */
	run_speed?: number
}

/**
 * Activates the `EMERGING` actor flag during the specified duration and triggers `on_done` at the end
 * Title: Emerge
 */
export interface Emerge {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Time in seconds the mob has to wait before using the goal again.
	 */
	cooldown_time?: number
	/**
	 * Goal duration in seconds.
	 */
	duration?: number
	/**
	 * Trigger to be executed when the goal execution is about to end.
	 */
	on_done?: Trigger2
}

/**
 * The entity puts on the desired equipment.
 * Title: Equip Item
 */
export interface EquipItem2 {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows the entity to first travel to a random point on the outskirts of the village, and then explore random points within a small distance. This goal requires "minecraft:dweller" and "minecraft:navigation" to execute.
 * Title: Explore Outskirts
 */
export interface ExploreOutskirts {
	priority?: Priority
	control_flags?: ControlFlags
	speed_multiplier?: SpeedMultiplier
	/**
	 * The distance from the boundary the villager must be within in to explore the outskirts.
	 */
	dist_from_boundary?: VectorOf3Items
	/**
	 * Total distance in blocks the the entity will explore beyond the village bounds when choosing its travel point.
	 */
	explore_dist?: number
	/**
	 * This is the maximum amount of time an entity will attempt to reach it's travel point on the outskirts of the village before the goal exits.
	 */
	max_travel_time?: number
	/**
	 * The wait time in seconds between choosing new explore points will be chosen on a random interval between this value and the minimum wait time. This value is also the total amount of time the entity will explore random points before the goal stops.
	 */
	max_wait_time?: number
	/**
	 * The entity must be within this distance for it to consider it has successfully reached its target.
	 */
	min_dist_from_target?: number
	/**
	 * The minimum perimeter of the village required to run this goal.
	 */
	min_perimeter?: number
	/**
	 * The wait time in seconds between choosing new explore points will be chosen on a random interval between this value and the maximum wait time.
	 */
	min_wait_time?: number
	/**
	 * A new explore point will randomly be chosen within this XZ distance of the current target position when navigation has finished and the wait timer has elapsed.
	 */
	next_xz?: number
	/**
	 * A new explore point will randomly be chosen within this Y distance of the current target position when navigation has finished and the wait timer has elapsed.
	 */
	next_y?: number
	/**
	 * Each new explore point will be chosen on a random interval between the minimum and the maximum wait time, divided by this value. This does not apply to the first explore point chosen when the goal runs.
	 */
	timer_ratio?: number
}

/**
 * Allows the mob to search within an area for a growable crop block. If found, the mob will use any available fertilizer in their inventory on the crop. This goal will not execute if the mob does not have a fertilizer item in its inventory.
 * Title: Fertilize Farm Block
 */
export interface FertilizeFarmBlock {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Distance in blocks within the mob considers it has reached it's target position.
	 */
	goal_radius?: number
	/**
	 * The maximum number of times the mob will use fertilzer on the target block.
	 */
	max_fertilizer_usage?: number
	/**
	 * The maximum amount of time in seconds that the goal can take before searching again. The time is chosen between 0 and this number.
	 */
	search_cooldown_max_seconds?: number
	/**
	 * The number of randomly selected blocks each tick that the mob will check within its search range and height for a valid block to move to. A value of 0 will have the mob check every block within range in one tick.
	 */
	search_count?: number
	/**
	 * The Height in blocks the mob will search within to find a valid target position.
	 */
	search_height?: number
	/**
	 * The distance in blocks the mob will search within to find a valid target position.
	 */
	search_range?: number
}

/**
 * Allows the mob to seek shade.
 * Title: Find Cover
 */
export interface FindCover {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Time in seconds the mob has to wait before using the goal again.
	 */
	cooldown_time?: number
}

/**
 * Allows the mob to look around for another mob to ride atop it.
 * Title: Find Mount
 */
export interface FindMount {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * If true, the mob will not go into water blocks when going towards a mount.
	 */
	avoid_water?: boolean
	/**
	 * This is the distance the mob needs to be, in blocks, from the desired mount to mount it. If the value is below 0, the mob will use its default attack distance
	 */
	mount_distance?: number
	/**
	 * Time the mob will wait before starting to move towards the mount.
	 */
	start_delay?: number
	/**
	 * If true, the mob will only look for a mount if it has a target.
	 */
	target_needed?: boolean
	/**
	 * Distance in blocks within which the mob will look for a mount.
	 */
	within_radius?: number
	/**
	 * The number of failed attempts to make before this goal is no longer used.
	 */
	max_failed_attempts?: number
}

/**
 * Allows the mob to move towards the nearest underwater ruin or shipwreck.
 * Title: Find Underwater Treasure
 */
export interface FindUnderwaterTreasure {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * The range that the mob will search for a treasure chest within a ruin or shipwreck to move towards.
	 */
	search_range?: number
	/**
	 * The distance the mob will move before stopping.
	 */
	stop_distance?: number
}

/**
 * Allows an entity to attack by firing a shot with a delay. Anchor and offset parameters of this component overrides the anchor and offset from projectile component.
 * Title: Fire At Target
 */
export interface FireAtTarget {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * The cooldown time in seconds before this goal can be used again.
	 */
	attack_cooldown?: number
	/**
	 * Target needs to be within this range for the attack to happen.
	 */
	attack_range?: BDB
	/**
	 * Entity anchor for the projectile spawn location.
	 */
	owner_anchor?: number
	/**
	 * Offset vector from the owner_anchor.
	 */
	owner_offset?: VectorOf3Items
	/**
	 * Entity anchor for projectile target.
	 */
	target_anchor?: number
	/**
	 * Offset vector from the target_anchor.
	 */
	target_offset?: VectorOf3Items
	/**
	 * Time in seconds between firing the projectile and ending the goal.
	 */
	post_shoot_delay?: number
	/**
	 * Time in seconds before firing the projectile.
	 */
	pre_shoot_delay?: number
	/**
	 * Actor definition to use as projectile for the ranged attack. The actor must be a projectile.
	 */
	projectile_def?: string
	/**
	 * Field of view (in degrees) when using sensing to detect a target for attack.
	 */
	ranged_fov?: number
	/**
	 * Maximum head rotation (in degrees), on the X-axis, that this entity can apply while trying to look at the target.
	 */
	max_head_rotation_x?: number
	/**
	 * Maximum head rotation (in degrees), on the Y-axis, that this entity can apply while trying to look at the target.
	 */
	max_head_rotation_y?: number
	/**
	 * Conditions that need to be met for the behavior to start.
	 */
	filters?: Filters
}

/**
 * Allows the mob to run away from direct sunlight and seek shade.
 * Title: Flee Sun
 */
export interface FleeSun {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
}

/**
 * Allows the mob to float around like the Ghast.
 * Title: Float Wander
 */
export interface FloatWander {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * If true, the mob will have an additional buffer zone around it to avoid collisions with blocks when picking a position to wander to.
	 */
	additional_collision_buffer?: boolean
	/**
	 * If true allows the mob to navigate through liquids on its way to the target position.
	 */
	allow_navigating_through_liquids?: boolean
	/**
	 * Distance in blocks on ground that the mob will look for a new spot to move to. Must be at least 1
	 */
	xz_dist?: number
	/**
	 * Distance in blocks that the mob will look up or down for a new spot to move to. Must be at least 1
	 */
	y_dist?: number
	/**
	 * Height in blocks to add to the selected target position.
	 */
	y_offset?: number
	/**
	 * If true, the point has to be reachable to be a valid target.
	 */
	must_reach?: boolean
	/**
	 * If true, the MoveControl flag will be added to the behavior which means that it can no longer be active at the same time as other behaviors with MoveControl.
	 */
	float_wander_has_move_control?: boolean
	/**
	 * If true, will prioritize finding random positions in the vicinity of surfaces, i.e. blocks that are not Air or Liquid.
	 */
	navigate_around_surface?: boolean
	/**
	 * If true, the mob will randomly pick a new point while moving to the previously selected one.
	 */
	random_reselect?: boolean
	/**
	 * The horizontal distance in blocks that the goal will check for a surface from a candidate position. Only valid when `navigate_around_surface` is true.
	 */
	surface_xz_dist?: number
	/**
	 * The vertical distance in blocks that the goal will check for a surface from a candidate position. Only valid when `navigate_around_surface` is true.
	 */
	surface_y_dist?: number
	/**
	 * If true, the mob will respect home position restrictions when choosing new target positions. If false, it will choose target position without considering home restrictions.
	 */
	use_home_position_restriction?: boolean
	/**
	 * Range of time in seconds the mob will float around before landing and choosing to do something else.
	 */
	float_duration?: BDB
}

/**
 * Allows the mob to stay afloat while swimming.
 * Title: Float
 */
export interface Float {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * If true, the mob will keep sinking as long as it has passengers.
	 */
	sink_with_passengers?: boolean
	/**
	 * The chance per tick to cause an upward impulse.
	 */
	chance_per_tick_to_float?: number
	/**
	 * Time in seconds that a floating vehicles head can be underwater before it causes its passengers to dismount.
	 */
	time_under_water_to_dismount_passengers?: number
}

/**
 * Allows an entity to be tempted by a set item.
 * Title: Float Tempt
 */
export interface FloatTempt {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * If true, the mob can stop being tempted if the player moves too fast while close to this mob.
	 */
	can_get_scared?: boolean
	/**
	 * If true, the mob can be tempted even if it has a passenger (i.e. if being ridden).
	 */
	can_tempt_while_ridden?: boolean
	/**
	 * If true, vertical distance to the player will be considered when tempting.
	 */
	can_tempt_vertically?: boolean
	/**
	 * List of items this mob is tempted by.
	 */
	items?: readonly BB[]
	/**
	 * Range of random ticks to wait between tempt sounds.
	 */
	sound_interval?: BDB
	/**
	 * The distance at which the mob will stop following the player.
	 */
	stop_distance?: number
	/**
	 * Sound to play while the mob is being tempted.
	 */
	tempt_sound?: SoundEvent
	/**
	 * Distance in blocks this mob can get tempted by a player holding an item they like.
	 */
	within_radius?: number
	/**
	 * Specifies the event to trigger when the goal starts
	 */
	on_tempt_start?: Trigger2
	/**
	 * Specifies the event to trigger when the goal ends
	 */
	on_tempt_end?: Trigger2
}

/**
 * Allows the mob to follow mobs that are in a caravan.
 * Title: Follow Caravan
 */
export interface FollowCaravan {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * List of entity types that this mob can follow in a caravan.
	 */
	entity_types?: EntityTypes
	/**
	 * Number of entities that can be in the caravan.
	 */
	entity_count?: number
}

/**
 * Allows the mob to follow other mobs.
 * Title: Follow Mob
 */
export interface FollowMob {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * If non-empty, provides criteria for filtering which nearby Mobs can be followed. If empty default criteria will be used, which will exclude Players, Squid variants, Fish variants, Tadpoles, Dolphins, and mobs of the same type as the owner of the Goal.
	 */
	filters?: Filters
	/**
	 * The type of actor to prefer following. If left unspecified, a random actor among those in range will be chosen.
	 */
	preferred_actor_type?: string
	speed_multiplier?: SpeedMultiplier
	/**
	 * The distance in blocks it will look for a mob to follow.
	 */
	search_range?: number
	/**
	 * The distance in blocks this mob stops from the mob it is following.
	 */
	stop_distance?: number
	/**
	 * If true, the mob will respect the 'minecraft:home' component's 'restriction_radius' field when choosing a target to follow. If false, it will choose target position without considering home restrictions.
	 */
	use_home_position_restriction?: boolean
}

/**
 * Allows the mob to follow the player that owns them.
 * Title: Follow Owner
 */
export interface FollowOwner {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Defines how far (in blocks) the entity will be from its owner after teleporting. If not specified, it defaults to "stop_distance" + 1, allowing the entity to seamlessly resume navigation.
	 */
	post_teleport_distance?: number
	speed_multiplier?: SpeedMultiplier
	/**
	 * Specify if the mob can teleport to the player if it is too far away.
	 */
	can_teleport?: boolean
	/**
	 * Specify if the mob will follow the owner if it has heard a vibration lately.
	 */
	ignore_vibration?: boolean
	/**
	 * The maximum distance in blocks this mob can be from its owner to start following, only used when canTeleport is false.
	 */
	max_distance?: number
	/**
	 * The distance in blocks that the owner can be away from this mob before it starts following it.
	 */
	start_distance?: number
	/**
	 * The distance in blocks this mob will stop from its owner while following it.
	 */
	stop_distance?: number
}

/**
 * Allows the mob to follow their parent around.
 * Title: Follow Parent
 */
export interface FollowParent {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
}

/**
 * Allows mob to move towards its current target leader.
 * Title: Follow Target Leader
 */
export interface FollowTargetLeader {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * If true, the mob will always search for a valid leader to follow if none is found or current leader is not valid anymore
	 */
	always_look_for_leader?: boolean
	/**
	 * Defines the distance in blocks the mob will stay from its target while following.
	 */
	follow_distance?: number
	/**
	 * The filters to use when determining if a mob is a suitable leader or not.
	 */
	leader_filters: Filters
	/**
	 * Number of ticks that must pass before a new search is initiated after a target is not found, lost, or becomes invalid.
	 */
	search_cooldown?: number
	/**
	 * Defines the maximum distance in blocks a mob can get from its target captain before giving up trying to follow it.
	 */
	within_radius?: number
}

/**
 * The entity will attempt to toss the items from its inventory to a nearby recently played noteblock.
 * Title: Go And Give Items To Noteblock
 */
export interface GoAndGiveItemsToNoteblock {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Sets the time an entity should continue delivering items to a noteblock after hearing it.
	 */
	listen_time?: number
	/**
	 * Event(s) to run when this mob throws items.
	 */
	on_item_throw?: Trigger2
	/**
	 * Sets the desired distance to be reached before throwing the items towards the block.
	 */
	reach_block_distance?: number
	/**
	 * Sets the entity's speed when running toward the block.
	 */
	run_speed?: number
	/**
	 * Sets the throw force.
	 */
	throw_force?: number
	/**
	 * Sound to play when this mob throws an item.
	 */
	throw_sound?: SoundEvent
	/**
	 * Sets the vertical throw multiplier that is applied on top of the throw force in the vertical direction.
	 */
	vertical_throw_mul?: number
}

/**
 * The entity will attempt to toss the items from its inventory to its owner.
 * Title: Go And Give Items To Owner
 */
export interface GoAndGiveItemsToOwner {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Event(s) to run when this mob throws items.
	 */
	on_item_throw?: Trigger2
	/**
	 * Sets the desired distance to be reached before giving items to owner.
	 */
	reach_mob_distance?: number
	/**
	 * Sets the entity's speed when running toward the owner.
	 */
	run_speed?: number
	/**
	 * Sets the throw force.
	 */
	throw_force?: number
	/**
	 * Sound to play when this mob throws an item.
	 */
	throw_sound?: SoundEvent
	/**
	 * Sets the vertical throw multiplier that is applied on top of the throw force in the vertical direction.
	 */
	vertical_throw_mul?: number
}

/**
 * Allows the mob to move back to the position they were spawned.
 * Title: Go Home
 */
export interface GoHome {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot
	 */
	goal_radius?: number
	/**
	 * A random value to determine when to randomly move somewhere. This has a 1/interval chance to choose this goal
	 */
	interval?: number
	/**
	 * Event(s) to run when this mob gets home.
	 */
	on_home?: Trigger2
	/**
	 * Event(s) to run when this goal fails.
	 */
	on_failed?: readonly Event2[]
	/**
	 * Distance in blocks that the mob is considered close enough to the end of the current path. A new path will then be calculated to continue toward home.
	 */
	calculate_new_path_radius?: number
}

/**
 * Allows this entity to use a laser beam attack. Can only be used by Guardians and Elder Guardians.
 * Title: Guardian Attack
 */
export interface GuardianAttack {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Amount of additional damage dealt from an elder guardian's magic attack.
	 */
	elder_extra_magic_damage?: number
	/**
	 * In hard difficulty, amount of additional damage dealt from a guardian's magic attack.
	 */
	hard_mode_extra_magic_damage?: number
	/**
	 * Amount of damage dealt from a guardian's magic attack. Magic attack damage is added to the guardian's base attack damage.
	 */
	magic_damage?: number
	/**
	 * Guardian attack behavior stops if the target is closer than this distance (doesn't apply to elders).
	 */
	min_distance?: number
	/**
	 * Time (in seconds) to wait after starting an attack before playing the guardian attack sound.
	 */
	sound_delay_time?: number
	/**
	 * Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.
	 */
	x_max_rotation?: number
	/**
	 * Maximum rotation (in degrees), on the Y-axis, this entity can rotate its head while trying to look at the target.
	 */
	y_max_head_rotation?: number
}

/**
 * Allows the entity to search within an area for farmland with air above it. If found, the entity will replace the air block by planting a seed item from its inventory on the farmland block. This goal requires "minecraft:inventory" and "minecraft:navigation" to execute. This goal will not execute if the entity does not have an item in its inventory.
 * Title: Harvest Farm Block
 */
export interface HarvestFarmBlock {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Distance in blocks within the mob considers it has reached it's target position.
	 */
	goal_radius?: number
	/**
	 * The maximum amount of time in seconds that the goal can take before searching for the first harvest block. The time is chosen between 0 and this number.
	 */
	max_seconds_before_search?: number
	/**
	 * The maximum amount of time in seconds that the goal can take before searching again, after failing to find a a harvest block already. The time is chosen between 0 and this number.
	 */
	search_cooldown_max_seconds?: number
	/**
	 * The number of randomly selected blocks each tick that the entity will check within its search range and height for a valid block to move to. A value of 0 will have the mob check every block within range in one tick.
	 */
	search_count?: number
	/**
	 * The height in blocks the entity will search within to find a valid target position.
	 */
	search_height?: number
	/**
	 * The distance in blocks the entity will search within to find a valid target position.
	 */
	search_range?: number
	/**
	 * The amount of time in seconds that the goal will cooldown after a successful reap/sow, before it can start again.
	 */
	seconds_until_new_task?: number
}

/**
 * Allows a mob with the hide component to attempt to move to - and hide at - an owned or nearby POI.
 * Title: Hide
 */
export interface Hide2 {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Amount of time in seconds that the mob reacts.
	 */
	duration?: number
	/**
	 * Defines what POI type to hide at.
	 */
	poi_type?: 'bed' | 'meeting_area' | 'jobsite'
	/**
	 * The cooldown time in seconds before the goal can be reused after a internal failure or timeout condition.
	 */
	timeout_cooldown?: number
}

/**
 * The mob freezes and looks at the mob they are targeting.
 * Title: Hold Ground
 */
export interface HoldGround {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Whether to broadcast out the mob's target to other mobs of the same type.
	 */
	broadcast?: boolean
	/**
	 * Range in blocks for how far to broadcast.
	 */
	broadcast_range?: number
	/**
	 * Minimum distance the target must be for the mob to run this goal.
	 */
	min_radius?: number
	/**
	 * Event to run when target is within the radius. This event is broadcasted if broadcast is true.
	 */
	within_radius_event?: Event2
}

/**
 * Allows the mob to target another mob that hurts them.
 * Title: Hurt By Target
 */
export interface HurtByTarget {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * List of entity types that this mob can target when hurt by them.
	 */
	entity_types?: EntityTypes
	/**
	 * If true, the mob will hurt its owner and other mobs with the same owner as itself.
	 */
	hurt_owner?: boolean
}

/**
 * Allows the mob to inspect bookshelves.
 * Title: Inspect Bookshelf
 */
export interface InspectBookshelf {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Distance in blocks within the mob considers it has reached the goal. This is the `wiggle room` to stop the AI from bouncing back and forth trying to reach a specific spot
	 */
	goal_radius?: number
	/**
	 * The number of blocks each tick that the mob will check within it's search range and height for a valid block to move to. A value of 0 will have the mob check every block within range in one tick
	 */
	search_count?: number
	/**
	 * The height that the mob will search for bookshelves.
	 */
	search_height?: number
	/**
	 * Distance in blocks the mob will look for books to inspect.
	 */
	search_range?: number
}

/**
 * Allows the mob to inspect bookshelves.
 * Title: Inspect Bookshelf
 */
export interface InspectBookshelf2 {
	/**
	 * Distance in blocks within the entity considers it has reached its target position.
	 */
	goal_radius?: number
	/**
	 * The higher the priority, the sooner this behavior will be executed as a goal.
	 */
	priority?: number
	/**
	 * Movement speed multiplier.
	 */
	speed_multiplier?: number
	control_flags?: ControlFlags
}

/**
 * Allows an entity to jump around a target.
 * Title: Jump Around Target
 */
export interface JumpAroundTarget {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Enables collision checks when calculating the jump. Setting check_collision to true may affect performance and should be used with care.
	 */
	check_collision?: boolean
	/**
	 * Scaling temporarily applied to the entity's AABB bounds when jumping. A smaller bounding box reduces the risk of collisions during the jump. When check_collision is true it also increases the chance of being able to jump when close to obstacles.
	 */
	entity_bounding_box_scale?: unknown
	/**
	 * The jump angles in float degrees that are allowed when performing the jump. The order in which the angles are chosen is randomized.
	 */
	jump_angles?: readonly number[]
	/**
	 * The time in seconds to spend in cooldown before this goal can be used again.
	 */
	jump_cooldown_duration?: number
	/**
	 * The time in seconds to spend in cooldown after being hurt before this goal can be used again.
	 */
	jump_cooldown_when_hurt_duration?: number
	/**
	 * The range deciding how close to and how far away from the target the landing position can be when jumping.
	 */
	landing_distance_from_target?: BDB
	/**
	 * This angle (in degrees) is used for controlling the spread when picking a landing position behind the target. A zero spread angle means the landing position will be straight behind the target with no variance. A 90 degree spread angle means the landing position can be up to 45 degrees to the left and to the right of the position straight behind the target's view direction.
	 */
	landing_position_spread_degrees?: number
	/**
	 * If the entity was hurt within these last seconds, the jump_cooldown_when_hurt_duration will be used instead of jump_cooldown_duration.
	 */
	last_hurt_duration?: number
	/**
	 * If the entity's line of sight towards its target is obstructed by an obstacle with a height below this number, the obstacle will be ignored, and the goal will try to find a valid landing position.
	 */
	line_of_sight_obstruction_height_ignore?: number
	/**
	 * Maximum velocity a jump can be performed at.
	 */
	max_jump_velocity?: number
	/**
	 * The time in seconds to spend preparing for the jump.
	 */
	prepare_jump_duration?: number
	/**
	 * The number of blocks above the entity's head that has to be air for this goal to be usable.
	 */
	required_vertical_space?: number
	/**
	 * The number of blocks above and below from the jump target position that will be checked to find a surface to land on.
	 */
	snap_to_surface_block_range?: number
	/**
	 * Target needs to be within this range for the jump to happen.
	 */
	valid_distance_to_target?: BDB
	/**
	 * Conditions that need to be met for the behavior to start.
	 */
	filters?: Filters
}

/**
 * Allows an entity to jump to another random block.
 * Title: Jump To Block
 */
export interface JumpToBlock {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Minimum and maximum cooldown time-range (positive, in seconds) between each attempted jump.
	 */
	cooldown_range?: BDB
	/**
	 * Blocks that the mob can't jump to.
	 */
	forbidden_blocks?: readonly BB[]
	/**
	 * The maximum velocity with which the mob can jump.
	 */
	max_velocity?: number
	/**
	 * The minimum distance (in blocks) from the mob to a block, in order to consider jumping to it.
	 */
	minimum_distance?: number
	/**
	 * The minimum length (in blocks) of the mobs path to a block, in order to consider jumping to it.
	 */
	minimum_path_length?: number
	/**
	 * Blocks that the mob prefers jumping to.
	 */
	preferred_blocks?: readonly BB[]
	/**
	 * Chance (between 0.0 and 1.0) that the mob will jump to a preferred block, if in range. Only matters if preferred blocks are defined.
	 */
	preferred_blocks_chance?: number
	/**
	 * The scalefactor of the bounding box of the mob while it is jumping.
	 */
	scale_factor?: number
	/**
	 * The height (in blocks, in range [1, 15]) of the search box, centered around the mob.
	 */
	search_height?: number
	/**
	 * The width (in blocks, in range [1, 15]) of the search box, centered around the mob.
	 */
	search_width?: number
}

/**
 * Allows the mob to perform a damaging knockback that affects all nearby entities.
 * Title: Knockback Roar
 */
export interface KnockbackRoar {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * The delay after which the knockback occurs (in seconds).
	 */
	attack_time?: number
	/**
	 * Time in seconds the mob has to wait before using the goal again.
	 */
	cooldown_time?: number
	/**
	 * The list of conditions another entity must meet to be a valid target to apply damage to.
	 */
	damage_filters?: Filters
	/**
	 * The duration of the roar (in seconds).
	 */
	duration?: number
	/**
	 * The damage dealt by the knockback roar.
	 */
	knockback_damage?: number
	/**
	 * The strength of the knockback.
	 */
	knockback_strength?: number
	/**
	 * The list of conditions another entity must meet to be a valid target to apply knockback to.
	 */
	knockback_filters?: Filters
	/**
	 * The strength of the horizontal knockback.
	 */
	knockback_horizontal_strength?: number
	/**
	 * The radius (in blocks) of the knockback effect.
	 */
	knockback_range?: number
	/**
	 * The strength of the vertical knockback.
	 */
	knockback_vertical_strength?: number
	/**
	 * The maximum height for vertical knockback.
	 */
	knockback_height_cap?: number
	/**
	 * If true, this mob will chase after the target as long as it's a valid target.
	 */
	track_target?: boolean
	/**
	 * Event that is triggered when the roar ends.
	 */
	on_roar_end?: Event2
}

/**
 * Allows mobs to lay down at times.
 * Title: Lay Down
 */
export interface LayDown {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * A random value to determine at what intervals something can occur. This has a 1/interval chance to choose this goal
	 */
	interval?: number
	/**
	 * A random value in which the goal can use to pull out of the behavior. This is a 1/interval chance to play the sound
	 */
	random_stop_interval?: number
}

/**
 * Allows the mob to lay an egg block on a sand block if the mob is pregnant.
 * Title: Lay Egg
 */
export interface LayEgg {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Allows the mob to lay its eggs from below the target if it can't get there. This is useful if the target block is water with air above, since mobs may not be able to get to the air block above water.
	 */
	allow_laying_from_below?: boolean
	/**
	 * Block type for the egg to lay. If this is a turtle egg, the number of eggs in the block is randomly set.
	 */
	egg_type?: BB
	/**
	 * Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot
	 */
	goal_radius?: number
	/**
	 * Sound event name for laying egg. Defaulted to lay_egg which is used for Turtles.
	 */
	lay_egg_sound?: SoundEvent
	/**
	 * Duration of the laying egg process in seconds.
	 */
	lay_seconds?: number
	/**
	 * Event to run when this mob lays the egg.
	 */
	on_lay?: Trigger2
	/**
	 * Height in blocks the mob will look for a target block to move towards.
	 */
	search_height?: number
	/**
	 * The distance in blocks it will look for a target block to move towards.
	 */
	search_range?: number
	/**
	 * Blocks that the mob can lay its eggs on top of.
	 */
	target_blocks?: readonly BB[]
	/**
	 * Types of materials that can exist above the target block. Valid types are Air, Water, and Lava.
	 */
	target_materials_above_block?: readonly ('Air' | 'Any' | 'Lava' | 'Water')[]
	/**
	 * Specifies if the default lay-egg animation should be played when the egg is placed or not.
	 */
	use_default_animation?: boolean
}

/**
 * Allows monsters to jump at and attack their target. Can only be used by hostile mobs.
 * Title: Leap At Target
 */
export interface LeapAtTarget {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * If true, the mob will only jump at its target if its on the ground. Setting it to false will allow it to jump even if its already in the air
	 */
	must_be_on_ground?: boolean
	/**
	 * Allows the actor to be set to persist upon targeting a player.
	 */
	set_persistent?: boolean
	/**
	 * The height in blocks the mob jumps when leaping at its target.
	 */
	yd?: number
}

/**
 * Allows the mob to look at nearby entities.
 * Title: Look At Entity
 */
export interface LookAtEntity {
	priority?: Priority
	/**
	 * The distance in blocks from which the entity will look at.
	 */
	look_distance?: number
	/**
	 * The probability of looking at the target. A value of 1.00 is 100%.
	 */
	probability?: number
	/**
	 * Time range to look at the nearest entity.
	 */
	look_time?: BDB
	/**
	 * The angle in degrees that the mob can see in the X-axis (left-right).
	 */
	angle_of_view_vertical?: number
	/**
	 * The angle in degrees that the mob can see in the Y-axis (up-down).
	 */
	angle_of_view_horizontal?: number
	/**
	 * Filter to determine the conditions for this mob to look at the entity.
	 */
	filters?: Filters
}

/**
 * Allows the mob to look at the player when the player is nearby.
 * Title: Look At Player
 */
export interface LookAtPlayer {
	priority?: Priority
	/**
	 * The angle in degrees that the mob can see in the X-axis (left-right).
	 */
	angle_of_view_vertical?: number
	/**
	 * The angle in degrees that the mob can see in the Y-axis (up-down).
	 */
	angle_of_view_horizontal?: number
	/**
	 * The distance in blocks from which the entity will look at.
	 */
	look_distance?: number
	/**
	 * The probability of looking at the target. A value of 1.00 is 100%.
	 */
	probability?: number
	/**
	 * Time range to look at the nearest player.
	 */
	look_time?: BDB
	/**
	 * The distance in blocks from which the entity will choose a target.
	 */
	target_distance?: number
}

/**
 * Allows the mob to look at the entity they are targetting.
 * Title: Look At Target
 */
export interface LookAtTarget {
	priority?: Priority
	/**
	 * The distance in blocks from which the entity will look at this mob's current target.
	 */
	look_distance?: number
	/**
	 * The probability of looking at the target. A value of 1.00 is 100%.
	 */
	probability?: number
	/**
	 * Time range to look at this mob's current target.
	 */
	look_time?: BDB
	/**
	 * The angle in degrees that the mob can see in the X-axis (left-right).
	 */
	angle_of_view_vertical?: number
	/**
	 * The angle in degrees that the mob can see in the Y-axis (up-down).
	 */
	angle_of_view_horizontal?: number
}

/**
 * Allows the mob to look at the player they are trading with.
 * Title: Look At Trading Player
 */
export interface LookAtTradingPlayer {
	priority?: Priority
	/**
	 * The distance in blocks from which the entity will look at the player this mob is trading with.
	 */
	look_distance?: number
	/**
	 * The probability of looking at the target. A value of 1.00 is 100%.
	 */
	probability?: number
	/**
	 * Time range to look at the player this mob is trading with.
	 */
	look_time?: BDB
	/**
	 * The angle in degrees that the mob can see in the X-axis (left-right).
	 */
	angle_of_view_vertical?: number
	/**
	 * The angle in degrees that the mob can see in the Y-axis (up-down).
	 */
	angle_of_view_horizontal?: number
}

/**
 * Allows the villager to look for a mate to spawn other villagers with. Can only be used by Villagers.
 * Title: Make Love
 */
export interface MakeLove {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows the mob to use close combat melee attacks.
 * Title: Melee Attack
 */
export interface MeleeAttack {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Allows the entity to use this attack behavior, only once EVER.
	 */
	attack_once?: boolean
	/**
	 * Defines the entity types this entity will attack.
	 */
	attack_types?: string
	/**
	 * If the entity is on fire, this allows the entity's target to catch on fire after being hi
	 */
	can_spread_on_fire?: boolean
	/**
	 * Cooldown time (in seconds) between attacks.
	 */
	cooldown_time?: number
	/**
	 * Time (in seconds) to add to attack path recalculation when the target is beyond the "path_inner_boundary".
	 */
	inner_boundary_time_increase?: number
	/**
	 * Unused. No effect on "minecraft:behavior.melee_attack".
	 */
	max_dist?: number
	/**
	 * Maximum base time (in seconds) to recalculate new attack path to target (before increases applied).
	 */
	max_path_time?: number
	/**
	 * Field of view (in degrees) when using the sensing component to detect an attack target.
	 */
	melee_fov?: number
	/**
	 * Minimum base time (in seconds) to recalculate new attack path to target (before increases applied).
	 */
	min_path_time?: number
	/**
	 * Defines the event to trigger when this entity successfully attacks.
	 */
	on_attack?: Trigger2
	/**
	 * Defines the event to trigger when this entity successfully kills.
	 */
	on_kill?: Trigger2
	/**
	 * Time (in seconds) to add to attack path recalculation when the target is beyond the "path_outer_boundary".
	 */
	outer_boundary_time_increase?: number
	/**
	 * Time (in seconds) to add to attack path recalculation when this entity cannot move along the current path.
	 */
	path_fail_time_increase?: number
	/**
	 * Distance at which to increase attack path recalculation by "inner_boundary_tick_increase".
	 */
	path_inner_boundary?: number
	/**
	 * Distance at which to increase attack path recalculation by "outer_boundary_tick_increase".
	 */
	path_outer_boundary?: number
	/**
	 * This entity will have a 1 in N chance to stop it's current attack, where N = "random_stop_interval".
	 */
	random_stop_interval?: number
	/**
	 * Used with the base size of the entity to determine minimum target-distance before trying to deal attack damage.
	 */
	reach_multiplier?: number
	/**
	 * Toggles (on/off) the need to have a full path from the entity to the target when using this melee attack behavior.
	 */
	require_complete_path?: boolean
	/**
	 * Allows the actor to be set to persist upon targeting a player.
	 */
	set_persistent?: boolean
	/**
	 * Unused. No effect on "minecraft:behavior.melee_attack".
	 */
	target_dist?: number
	/**
	 * Allows the entity to track the attack target, even if the entity has no sensing.
	 */
	track_target?: boolean
	/**
	 * Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.
	 */
	x_max_rotation?: number
	/**
	 * Maximum rotation (in degrees), on the Y-axis, this entity can rotate its head while trying to look at the target.
	 */
	y_max_head_rotation?: number
}

/**
 * Permits an entity to deal damage through a melee attack with reach calculations based on bounding boxes.
 * Title: Melee Box Attack
 */
export interface MeleeBoxAttack {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Allows the entity to use this attack behavior, only once EVER.
	 */
	attack_once?: boolean
	/**
	 * Defines the entity types this entity will attack.
	 */
	attack_types?: string
	/**
	 * If the entity is on fire, this allows the entity's target to catch on fire after being hi
	 */
	can_spread_on_fire?: boolean
	/**
	 * Cooldown time (in seconds) between attacks.
	 */
	cooldown_time?: number
	/**
	 * The attack reach of the entity will be a box with the size of the entity's bounds increased by this value in all horizontal directions.
	 */
	horizontal_reach?: number
	/**
	 * Time (in seconds) to add to attack path recalculation when the target is beyond the "path_inner_boundary".
	 */
	inner_boundary_time_increase?: number
	/**
	 * Unused. No effect on "minecraft:behavior.melee_attack".
	 */
	max_dist?: number
	/**
	 * Maximum base time (in seconds) to recalculate new attack path to target (before increases applied).
	 */
	max_path_time?: number
	/**
	 * Field of view (in degrees) when using the sensing component to detect an attack target.
	 */
	melee_fov?: number
	/**
	 * Minimum base time (in seconds) to recalculate new attack path to target (before increases applied).
	 */
	min_path_time?: number
	/**
	 * Defines the event to trigger when this entity successfully attacks.
	 */
	on_attack?: Trigger2
	/**
	 * Defines the event to trigger when this entity successfully kills a target.
	 */
	on_kill?: Trigger2
	/**
	 * Time (in seconds) to add to attack path recalculation when the target is beyond the "path_outer_boundary".
	 */
	outer_boundary_time_increase?: number
	/**
	 * Time (in seconds) to add to attack path recalculation when this entity cannot move along the current path.
	 */
	path_fail_time_increase?: number
	/**
	 * Distance at which to increase attack path recalculation by "inner_boundary_tick_increase".
	 */
	path_inner_boundary?: number
	/**
	 * Distance at which to increase attack path recalculation by "outer_boundary_tick_increase".
	 */
	path_outer_boundary?: number
	/**
	 * This entity will have a 1 in N chance to stop it's current attack, where N = "random_stop_interval".
	 */
	random_stop_interval?: number
	/**
	 * Used with the base size of the entity to determine minimum target-distance before trying to deal attack damage.
	 */
	reach_multiplier?: number
	/**
	 * Toggles (on/off) the need to have a full path from the entity to the target when using this melee attack behavior.
	 */
	require_complete_path?: boolean
	/**
	 * Allows the actor to be set to persist upon targeting a player.
	 */
	set_persistent?: boolean
	/**
	 * Unused. No effect on "minecraft:behavior.melee_attack".
	 */
	target_dist?: number
	/**
	 * Allows the entity to track the attack target, even if the entity has no sensing.
	 */
	track_target?: boolean
	/**
	 * Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.
	 */
	x_max_rotation?: number
	/**
	 * Maximum rotation (in degrees), on the Y-axis, this entity can rotate its head while trying to look at the target.
	 */
	y_max_head_rotation?: number
}

/**
 * Allows an entity to go to the village bell and mingle with other entities.
 * Title: Mingle
 */
export interface Mingle {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Time in seconds the mob has to wait before using the goal again.
	 */
	cooldown_time?: number
	/**
	 * Amount of time in seconds that the entity will chat with another entity.
	 */
	duration?: number
	/**
	 * The distance from its partner that this entity will mingle. If the entity type is not the same as the entity, this value needs to be identical on both entities.
	 */
	mingle_distance?: number
	/**
	 * The entity type that this entity is allowed to mingle with.
	 */
	mingle_partner_type?: readonly string[] | string
}

/**
 * Allows the mob to move around on its own while mounted seeking a target to attack.
 * Title: Mount Pathing
 */
export interface MountPathing {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * The distance at which this mob wants to be away from its target.
	 */
	target_dist?: number
	/**
	 * If true, this mob will chase after the target as long as it's a valid target.
	 */
	track_target?: boolean
}

/**
 * Allows this entity to move indoors.
 * Title: Move Indoors
 */
export interface MoveIndoors {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * The cooldown time in seconds before the goal can be reused after pathfinding fails.
	 */
	timeout_cooldown?: number
}

/**
 * Forces the entity to move `outside`, whatever that means.
 * Title: Move Outdoors
 */
export interface MoveOutdoors {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * The radius away from the target block to count as reaching the goal.
	 */
	goal_radius?: number
	/**
	 * The amount of times to try finding a random outdoors position before failing.
	 */
	search_count?: number
	/**
	 * The y range to search for an outdoors position for.
	 */
	search_height?: number
	/**
	 * The x and z range to search for an outdoors position for.
	 */
	search_range?: number
	/**
	 * The cooldown time in seconds before the goal can be reused after pathfinding fails.
	 */
	timeout_cooldown?: number
}

/**
 * Can only be used by Villagers. Allows the villagers to create paths around the village.
 * Title: Move Through Village
 */
export interface MoveThroughVillage {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * If true, the mob will only move through the village during night time.
	 */
	only_at_night?: boolean
}

/**
 * Allows mob to move towards a block.
 * Title: Move To Block
 */
export interface MoveToBlock {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot
	 */
	goal_radius?: number
	/**
	 * Event to run on completing a stay of stay_duration at the block.
	 */
	on_stay_completed?: Trigger2
	/**
	 * Event to run on block reached.
	 */
	on_reach?: Trigger2
	/**
	 * Chance to start the behavior (applied after each random tick_interval).
	 */
	start_chance?: number
	/**
	 * The distance in blocks that the mob will look for the block.
	 */
	search_range?: number
	/**
	 * The height in blocks that the mob will look for the block.
	 */
	search_height?: number
	/**
	 * Number of ticks needed to complete a stay at the block.
	 */
	stay_duration?: number
	/**
	 * Kind of block to find fitting the specification. Valid values are "random" and "nearest".
	 */
	target_selection_method?: 'random' | 'nearest'
	/**
	 * Offset to add to the selected target position.
	 */
	target_offset?: readonly unknown[]
	/**
	 * Block types to move to.
	 */
	target_blocks?: readonly BB[]
	/**
	 * Conditions that need to be met for a block to be a valid target.
	 */
	target_block_filters?: Filters
	/**
	 * Average interval in ticks to try to run this behavior.
	 */
	tick_interval?: number
}

/**
 * Allows the mob to move back onto land when in water.
 * Title: Move To Land
 */
export interface MoveToLand {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	/**
	 * Distance in blocks within the mob considers it has reached the goal. This is the `wiggle room` to stop the AI from bouncing back and forth trying to reach a specific spot
	 */
	goal_radius?: number
	/**
	 * The number of blocks each tick that the mob will check within it's search range and height for a valid block to move to. A value of 0 will have the mob check every block within range in one tick
	 */
	search_count?: number
	/**
	 * Height in blocks the mob will look for land to move towards.
	 */
	search_height?: number
	/**
	 * The distance in blocks it will look for land to move towards.
	 */
	search_range?: number
}

/**
 * Allows the mob to move back into lava when on land.
 * Title: Move To Lava
 */
export interface MoveToLava {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	/**
	 * Distance in blocks within the mob considers it has reached the goal. This is the `wiggle room` to stop the AI from bouncing back and forth trying to reach a specific spot
	 */
	goal_radius?: number
	/**
	 * The number of blocks each tick that the mob will check within it's search range and height for a valid block to move to. A value of 0 will have the mob check every block within range in one tick
	 */
	search_count?: number
	/**
	 * Height in blocks the mob will look for lava to move towards.
	 */
	search_height?: number
	/**
	 * The distance in blocks it will look for lava to move towards.
	 */
	search_range?: number
}

/**
 * Allows the mob to move into a liquid when on land.
 * Title: Move To Liquid
 */
export interface MoveToLiquid {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	/**
	 * Distance in blocks within the mob considers it has reached the goal. This is the `wiggle room` to stop the AI from bouncing back and forth trying to reach a specific spot
	 */
	goal_radius?: number
	/**
	 * The number of blocks each tick that the mob will check within it's search range and height for a valid block to move to. A value of 0 will have the mob check every block within range in one tick
	 */
	search_count?: number
	/**
	 * Height in blocks the mob will look for lava to move towards.
	 */
	search_height?: number
	/**
	 * The distance in blocks it will look for lava to move towards.
	 */
	search_range?: number
	/**
	 * The material type of the liquid block to find. Valid values are 'Any', 'Water', and 'Lava'.
	 */
	material_type?: 'Air' | 'Any' | 'Lava' | 'Water'
}

/**
 * Allows the mob to move to a POI if able to.
 * Title: Move To Poi
 */
export interface MoveToPoi {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Tells the goal what POI type it should be looking for.
	 */
	poi_type?: 'bed' | 'jobsite' | 'meeting_area'
}

/**
 * Allows mob to move towards a random block.
 * Title: Move To Random Block
 */
export interface MoveToRandomBlock {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Defines the distance from the mob, in blocks, that the block to move to will be chosen.
	 */
	block_distance?: number
	/**
	 * Defines the distance in blocks the mob has to be from the block for the movement to be finished.
	 */
	within_radius?: number
}

/**
 * Allows the mob to move into a random location within a village.
 * Title: Move To Village
 */
export interface MoveToVillage {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Time in seconds the mob has to wait before using the goal again.
	 */
	cooldown_time?: number
	/**
	 * Distance in blocks within the mob considers it has reached the goal. This is the `wiggle room` to stop the AI from bouncing back and forth trying to reach a specific spot
	 */
	goal_radius?: number
	/**
	 * The distance in blocks to search for villages. If <= 0, find the closest village regardless of distance.
	 */
	search_range?: number
}

/**
 * Allows the mob to move back into water when on land.
 * Title: Move To Water
 */
export interface MoveToWater {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	/**
	 * The distance in blocks it will look for water to move towards.
	 */
	search_range?: number
	/**
	 * Height in blocks the mob will look for water to move towards.
	 */
	search_height?: number
	/**
	 * The number of blocks each tick that the mob will check within it's search range and height for a valid block to move to. A value of 0 will have the mob check every block within range in one tick
	 */
	search_count?: number
	/**
	 * Distance in blocks within the mob considers it has reached the goal. This is the `wiggle room` to stop the AI from bouncing back and forth trying to reach a specific spot
	 */
	goal_radius?: number
}

/**
 * Allows mobs with the dweller component to move toward their Village area that the mob should be restricted to.
 * Title: Move Towards Dwelling Restriction
 */
export interface MoveTowardsDwellingRestriction {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
}

/**
 * Allows mobs with the home component to move toward their pre-defined area that the mob should be restricted to.
 * Title: Move Towards Home Restriction
 */
export interface MoveTowardsHomeRestriction {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
}

/**
 * Allows Guardians, Iron Golems and Villagers to move within their pre-defined area that the mob should be restricted to. Other mobs don't have a restriction defined.
 * Title: Move Towards Restriction
 */
export interface MoveTowardsRestriction {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
}

/**
 * Allows mob to move towards its current target.
 * Title: Move Towards Target
 */
export interface MoveTowardsTarget {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Defines the radius in blocks that the mob tries to be from the target. A value of 0 means it tries to occupy the same block as the target
	 */
	within_radius?: number
}

/**
 * Allows mobs to occassionally stop and take a nap under certain conditions.
 * Title: Nap
 */
export interface Nap {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Maximum time in seconds the mob has to wait before using the goal again.
	 */
	cooldown_max?: number
	/**
	 * Minimum time in seconds the mob has to wait before using the goal again.
	 */
	cooldown_min?: number
	/**
	 * The block distance in x and z that will be checked for mobs that this mob detects.
	 */
	mob_detect_dist?: number
	/**
	 * The block distance in y that will be checked for mobs that this mob detects.
	 */
	mob_detect_height?: number
	/**
	 * Conditions that need to be met for the entity to nap
	 */
	can_nap_filters?: Filters
	/**
	 * Filters for mobs that will not wake this entity from napping
	 */
	wake_mob_exceptions?: Filters
}

/**
 * Allows an entity to attack the closest target within a given subset of specific target types.
 * Title: Nearest Attackable Target
 */
export interface NearestAttackableTarget {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Filters which types of targets are valid for this entity
	 */
	entity_types?: EntityTypes
	/**
	 * Time range (in seconds) between searching for an attack target, range is in (0, `attack_interval`]. Only used if `attack_interval` is greater than 0, otherwise `scan_interval` is used.
	 */
	attack_interval?: BDB | number
	/**
	 * Alias for `attack_interval`; provides the same functionality as `attack_interval`.
	 */
	attack_interval_min?: number
	/**
	 * If true, this entity can attack its owner.
	 */
	attack_owner?: boolean
	/**
	 * If true, this entity requires a path to the target.
	 */
	must_reach?: boolean
	/**
	 * Determines if target-validity requires this entity to be in range only, or both in range and in sight.
	 */
	must_see?: boolean
	/**
	 * Time (in seconds) the target must not be seen by this entity to become invalid. Used only if `must_see` is true.
	 */
	must_see_forget_duration?: number
	/**
	 * Time (in seconds) this entity can continue attacking the target after the target is no longer valid.
	 */
	persist_time?: number
	/**
	 * Allows the attacking entity to update the nearest target, otherwise a target is only reselected after each `scan_interval` or `attack_interval`.
	 */
	reselect_targets?: boolean
	/**
	 * If `attack_interval` is 0 or isn't declared, then between attacks: scanning for a new target occurs every amount of ticks equal to `scan_interval`, minimum value is 1. Values under 10 can affect performance.
	 */
	scan_interval?: number
	/**
	 * Allows the actor to be set to persist upon targeting a player.
	 */
	set_persistent?: boolean
	/**
	 * Probability (0.0 to 1.0) that this entity will accept a found target. Checked each time a valid target is found during scanning.
	 */
	target_acquisition_probability?: number
	/**
	 * Multiplied with the target's armor coverage percentage to modify `max_dist` when detecting an invisible target.
	 */
	target_invisible_multiplier?: number
	/**
	 * Maximum vertical target-search distance, if it's greater than the target type's `max_dist`. A negative value defaults to `entity_types` greatest `max_dist`.
	 */
	target_search_height?: number
	/**
	 * Multiplied with the target type's `max_dist` when trying to detect a sneaking target.
	 */
	target_sneak_visibility_multiplier?: number
	/**
	 * Maximum distance this entity can be from the target when following it, otherwise the target becomes invalid. This value is only used if the entity doesn't declare `minecraft:follow_range`.
	 */
	within_radius?: number
}

/**
 * Allows the mob to check for and pursue the nearest valid target.
 * Title: Nearest Prioritized Attackable Target
 */
export interface NearestPrioritizedAttackableTarget {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * List of entity types that this mob considers valid targets
	 */
	entity_types?: EntityTypes
	/**
	 * If true, this mob will also attack mobs that hurt its owner.
	 */
	hurt_owner?: boolean
	/**
	 * Time in seconds before selecting a target.
	 */
	attack_interval?: number
	/**
	 * The amount of time in seconds that the mob has to wait before selecting a target of the same type again
	 */
	cooldown?: number
	/**
	 * If true, only entities that this mob can path to can be selected as targets.
	 */
	must_reach?: boolean
	/**
	 * If true, only entities in this mob's viewing range can be selected as targets.
	 */
	must_see?: boolean
	/**
	 * Determines the amount of time in seconds that this mob will look for a target before forgetting about it and looking for a new one when the target isn't visible any more.
	 */
	must_see_forget_duration?: number
	/**
	 * Time in seconds for a valid target to stay targeted when it becomes and invalid target.
	 */
	persist_time?: number
	/**
	 * If true, the target will change to the current closest entity whenever a different entity is closer.
	 */
	reselect_targets?: boolean
	/**
	 * How many ticks to wait between scanning for a target.
	 */
	scan_interval?: number
	/**
	 * Allows the actor to be set to persist upon targeting a player.
	 */
	set_persistent?: boolean
	/**
	 * Height in blocks to search for a target mob. -1.0f means the height does not matter.
	 */
	target_search_height?: number
	/**
	 * Distance in blocks that the target can be within to launch an attack.
	 */
	within_radius?: number
}

/**
 * Allows an entity to sit in place, similar to the ocelot entity animation pose.
 * Title: Ocelot Sit On Block
 */
export interface OcelotSitOnBlock {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
}

/**
 * Can only be used by the Ocelot. Allows it to perform the sneak and pounce attack.
 * Title: Ocelotattack
 */
export interface Ocelotattack {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Time (in seconds) between attacks.
	 */
	cooldown_time?: number
	/**
	 * Max distance from the target, this entity will use this attack behavior.
	 */
	max_distance?: number
	/**
	 * Max distance from the target, this entity starts sneaking.
	 */
	max_sneak_range?: number
	/**
	 * Max distance from the target, this entity starts sprinting (sprinting takes priority over sneaking).
	 */
	max_sprint_range?: number
	/**
	 * Used with the base size of the entity to determine minimum target-distance before trying to deal attack damage.
	 */
	reach_multiplier?: number
	/**
	 * Modifies the attacking entity's movement speed while sneaking.
	 */
	sneak_speed_multiplier?: number
	/**
	 * Modifies the attacking entity's movement speed while sprinting.
	 */
	sprint_speed_multiplier?: number
	/**
	 * Modifies the attacking entity's movement speed when not sneaking or sprinting, but still within attack range.
	 */
	walk_speed_multiplier?: number
	/**
	 * Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.
	 */
	x_max_rotation?: number
	/**
	 * Maximum rotation (in degrees), on the Y-axis, this entity can rotate its head while trying to look at the target.
	 */
	y_max_head_rotation?: number
}

/**
 * Allows the mob to offer the player a flower like the Iron Golem does.
 * Title: Offer Flower
 */
export interface OfferFlower {
	priority?: Priority
	/**
	 * Percent chance that the mob will start this goal from 0.0 to 1.0 (where 1.0 = 100%).
	 */
	chance_to_start?: number
	/**
	 * Conditions that need to be met for the behavior to start.
	 */
	filters?: Filters
	/**
	 * Maximum rotation (in degrees), on the Y-axis, this entity can rotate its head while trying to look at the target.
	 */
	max_head_rotation_y?: number
	/**
	 * The max amount of time (in seconds) that the mob will offer the flower for before exiting the Goal.
	 */
	max_offer_flower_duration?: number
	/**
	 * Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.
	 */
	max_rotation_x?: number
	/**
	 * The dimensions of the AABB used to search for a potential mob to offer flower to.
	 */
	search_area?: VectorOf3Items
}

/**
 * Allows the mob to open doors. Requires the mob to be able to path through doors, otherwise the mob won't even want to try opening them.
 * Title: Open Door
 */
export interface OpenDoor {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * If true, the mob will close the door after opening it and going through it.
	 */
	close_door_after?: boolean
}

/**
 * Allows the mob to target another mob that hurts their owner.
 * Title: Owner Hurt By Target
 */
export interface OwnerHurtByTarget {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * List of entity types that this mob can target if they hurt their owner.
	 */
	entity_types?: EntityTypes
}

/**
 * Allows the mob to target a mob that is hurt by their owner.
 * Title: Owner Hurt Target
 */
export interface OwnerHurtTarget {
	priority?: Priority
	/**
	 * List of entity types that this entity can target if the potential target is hurt by this mob's owner.
	 */
	entity_types?: EntityTypes
}

/**
 * Allows the mob to enter the panic state, which makes it run around and away from the damage source that made it enter this state.
 * Title: Panic
 */
export interface Panic {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * The list of Entity Damage Sources that will cause this mob to panic.
	 */
	damage_sources?: readonly EntityDamageSource[]
	/**
	 * If true, this mob will not stop panicking until it can't move anymore or the goal is removed from it.
	 */
	force?: boolean
	/**
	 * If true, the mob will not panic in response to damage from other mobs. This overrides the damage types in `damage_sources`
	 */
	ignore_mob_damage?: boolean
	/**
	 * If true, the mob will prefer water over land.
	 */
	prefer_water?: boolean
	/**
	 * The sound event to play when this mob is in panic.
	 */
	panic_sound?: SoundEvent
	/**
	 * The range of time in seconds to randomly wait before playing the sound again.
	 */
	sound_interval?: BDB
}

/**
 * Allows the mob to be tempted by food they like.
 * Title: Pet Sleep With Owner
 */
export interface PetSleepWithOwner {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot
	 */
	goal_radius?: number
	/**
	 * Height in blocks from the owner the pet can be to sleep with owner.
	 */
	search_height?: number
	/**
	 * The radius that the mob will search for an owner to curl up with.
	 */
	search_radius?: number
	/**
	 * The range that the mob will search for an owner to curl up with.
	 */
	search_range?: number
}

/**
 * Allows the mob to pick up items on the ground.
 * Title: Pickup Items
 */
export interface PickupItems {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * If true, the mob can pickup any item.
	 */
	can_pickup_any_item?: boolean
	/**
	 * If true, the mob can pickup items to its hand or armor slots.
	 */
	can_pickup_to_hand_or_equipment?: boolean
	/**
	 * Amount of time an offended entity needs before being willing to pick up items.
	 */
	cooldown_after_being_attacked?: number
	/**
	 * List of items this mob will not pick up.
	 */
	excluded_items?: readonly BB[]
	/**
	 * Distance in blocks within the mob considers it has reached the goal. This is the `wiggle room` to stop the AI from bouncing back and forth trying to reach a specific spot.
	 */
	goal_radius?: number
	/**
	 * Maximum distance this mob will look for items to pick up.
	 */
	max_dist?: number
	/**
	 * Height in blocks the mob will search for items
	 */
	search_height?: number
	/**
	 * If true, the mob will not pick up another item if the item's preferred slot matches
	 */
	stop_if_holding_item?: boolean
	/**
	 * If true, depending on the difficulty, there is a random chance that the mob may not be able to pickup items.
	 */
	pickup_based_on_chance?: boolean
	/**
	 * If true, the mob will only pick up items that match what's in their hand
	 */
	pickup_same_items_as_in_hand?: boolean
	/**
	 * If true, this mob will chase after the target as long as it's a valid target.
	 */
	track_target?: boolean
	/**
	 * The event to run when the goal starts
	 */
	on_pickup_item_start?: Trigger2
	/**
	 * The event to run when the goal ends
	 */
	on_pickup_item_end?: Trigger2
}

/**
 * Allows an entity to place blocks in the world
 * Title: Place Block
 */
export interface PlaceBlock {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * If true, whether the goal is affected by the mob griefing game rule.
	 */
	affected_by_griefing_rule?: boolean
	/**
	 * Filters for if the entity should try to place its block. Self and Target are set.
	 */
	can_place?: Filters
	/**
	 * Chance each tick for the entity to try and place a block.
	 */
	chance?: number
	/**
	 * Trigger ran if the entity does place its block. Self, Target, and Block are set.
	 */
	on_place?: Event2
	/**
	 * Block descriptors for which blocks are valid to be placed from the entity's carried item, if empty all blocks are valid.
	 */
	placeable_carried_blocks?: readonly BlockReference[]
	/**
	 * Weighted block descriptors for which blocks should be randomly placed, if empty the entity will try to place its carried block from placeable_carried_blocks.
	 */
	randomly_placeable_blocks?: readonly {
		block?: BlockReference
		/**
		 * Weight used in random selection. Value is relative to other weights in the collection.
		 * Title: Weight
		 */
		weight?: number
	}[]
	/**
	 * XZ range from which the entity will try and place blocks in.
	 */
	xz_range?: BHE
	/**
	 * Y range from which the entity will try and place blocks in.
	 */
	y_range?: BHE
}

/**
 * Allows the mob to play dead when attacked by other entities. When playing dead, other entities will not target this mob.
 * Title: Play Dead
 */
export interface PlayDead {
	priority?: Priority
	/**
	 * Whether the mob will receive the regeneration effect while playing dead.
	 */
	apply_regeneration?: boolean
	/**
	 * The amount of time the mob will remain playing dead (in seconds).
	 */
	duration?: number
	/**
	 * The list of other triggers that are required for the mob to activate play dead.
	 */
	filters?: Filters
	/**
	 * The amount of health at which damage will cause the mob to play dead.
	 */
	force_below_health?: number
	/**
	 * The likelihood of this goal starting upon taking damage.
	 */
	random_start_chance?: number
	/**
	 * The range of damage that may cause the goal to start depending on randomness. Damage taken below the min will never cause the goal to start. Damage taken above the max will always cause the goal to start.
	 */
	random_damage_range?: BHE
	/**
	 * The list of Entity Damage Sources that will cause this mob to play dead.
	 */
	damage_sources?: EntityDamageSource | readonly EntityDamageSource[]
}

/**
 * Allows the mob to play with other baby villagers. This can only be used by Villagers.
 * Title: Play
 */
export interface Play {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	/**
	 * Percent chance that the mob will start this goal, from 0 to 1.
	 */
	chance_to_start?: number
	/**
	 * The distance (in blocks) that the mob tries to be in range of the friend it's following.
	 */
	follow_distance?: number
	/**
	 * The dimensions of the AABB used to search for a potential friend to play with.
	 */
	friend_search_area?: VectorOf3Items
	/**
	 * The entity type(s) to consider when searching for a potential friend to play with.
	 */
	friend_types?: readonly unknown[]
	/**
	 * The max amount of seconds that the mob will play for before exiting the Goal.
	 */
	max_play_duration_seconds?: number
	/**
	 * The height (in blocks) that the mob will search within to find a random position position to move to. Must be at least 1.
	 */
	random_pos_search_height?: number
	/**
	 * The distance (in blocks) on ground that the mob will search within to find a random position to move to. Must be at least 1.
	 */
	random_pos_search_range?: number
}

/**
 * Allows the mob to be ridden by the player after being tamed.
 * Title: Player Ride Tamed
 */
export interface PlayerRideTamed {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows the mob to eat/raid crops out of farms until they are full.
 * Title: Raid Garden
 */
export interface RaidGarden {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	/**
	 * Blocks that the mob is looking for to eat.
	 */
	blocks?: readonly BlockReference[]
	/**
	 * Time in seconds between each time it eats.
	 */
	eat_delay?: number
	/**
	 * Amount of time in seconds before this mob wants to eat again.
	 */
	full_delay?: number
	/**
	 * Time in seconds before starting to eat/raid once it arrives at it.
	 */
	initial_eat_delay?: number
	/**
	 * Distance in blocks within the mob considers it has reached the goal. This is the `wiggle room` to stop the AI from bouncing back and forth trying to reach a specific spot
	 */
	goal_radius?: number
	/**
	 * Maximum number of things this entity wants to eat.
	 */
	max_to_eat?: number
	/**
	 * Distance in blocks the mob will look for crops to eat.
	 */
	search_range?: number
	/**
	 * Height in blocks the mob will look for crops to eat.
	 */
	search_height?: number
}

/**
 * Allows the mob to search for a random target and, if a direct path exists between the mob and the target, it will perform a charge. If the attack hits, the target will be knocked back based on the mob's speed.
 * Title: Ram Attack
 */
export interface RamAttack {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * The modifier to knockback that babies have.
	 */
	baby_knockback_modifier?: number
	/**
	 * Minimum and maximum cooldown time-range (positive, in seconds) between each attempted ram attack.
	 */
	cooldown_range?: BDB
	/**
	 * The force of the knockback of the ram attack.
	 */
	knockback_force?: number
	/**
	 * The height of the knockback of the ram attack.
	 */
	knockback_height?: number
	/**
	 * The minimum distance at which the mob can start a ram attack.
	 */
	min_ram_distance?: number
	/**
	 * The event to trigger when attacking.
	 */
	on_start?: Trigger2
	/**
	 * The sound to play when an entity is about to perform a ram attack.
	 */
	pre_ram_sound?: SoundEvent
	/**
	 * The distance at which the mob start to run with ram speed.
	 */
	ram_distance?: number
	/**
	 * The sound to play when an entity is impacting on a ram attack.
	 */
	ram_impact_sound?: SoundEvent
	/**
	 * Sets the entity's speed when charging toward the target.
	 */
	ram_speed?: number
	/**
	 * Sets the entity's speed when running toward the target.
	 */
	run_speed?: number
	/**
	 * The event to trigger when attacking.
	 */
	trigger?: Trigger2
}

/**
 * Allows the mob to randomly break surface of the water.
 * Title: Random Breach
 */
export interface RandomBreach {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Time in seconds the mob has to wait before using the goal again.
	 */
	cooldown_time?: number
	/**
	 * A random value to determine when to randomly move somewhere. This has a 1/interval chance to choose this goal
	 */
	interval?: number
	/**
	 * Distance in blocks on ground that the mob will look for a new spot to move to. Must be at least 1
	 */
	xz_dist?: number
	/**
	 * Distance in blocks that the mob will look up or down for a new spot to move to. Must be at least 1
	 */
	y_dist?: number
}

/**
 * Allows a mob to randomly fly around.
 * Title: Random Fly
 */
export interface RandomFly {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * If true, the mob will avoid blocks that cause damage.
	 */
	avoid_damage_blocks?: boolean
	/**
	 * If true, the mob can stop flying and land on a tree instead of the ground.
	 */
	can_land_on_trees?: boolean
	/**
	 * Distance in blocks on ground that the mob will look for a new spot to move to. Must be at least 1
	 */
	xz_dist?: number
	/**
	 * Distance in blocks that the mob will look up or down for a new spot to move to. Must be at least 1
	 */
	y_dist?: number
	/**
	 * Height in blocks to add to the selected target position.
	 */
	y_offset?: number
}

/**
 * Allows the mob to hover around randomly, close to the surface.
 * Title: Random Hover
 */
export interface RandomHover {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * The height above the surface which the mob will try to maintain.
	 */
	hover_height?: BHE
	/**
	 * A random value to determine when to randomly move somewhere. This has a 1/interval chance to choose this goal
	 */
	interval?: number
	/**
	 * Distance in blocks on ground that the mob will look for a new spot to move to. Must be at least 1
	 */
	xz_dist?: number
	/**
	 * Distance in blocks that the mob will look up or down for a new spot to move to. Must be at least 1
	 */
	y_dist?: number
	/**
	 * Height in blocks to add to the selected target position.
	 */
	y_offset?: number
}

/**
 * Allows the mob to randomly sit and look around for a duration. Note: Must have a sitting animation set up to use this.
 * Title: Random Look Around And Sit
 */
export interface RandomLookAroundAndSit {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * If the goal should continue to be used as long as the mob is leashed.
	 */
	continue_if_leashed?: boolean
	/**
	 * The mob will stay sitting on reload.
	 */
	continue_sitting_on_reload?: boolean
	/**
	 * The rightmost angle a mob can look at on the horizontal plane with respect to its initial facing direction.
	 */
	max_angle_of_view_horizontal?: number
	/**
	 * The max amount of unique looks a mob will have while looking around.
	 */
	max_look_count?: number
	/**
	 * The max amount of time (in ticks) a mob will stay looking at a direction while looking around.
	 */
	max_look_time?: number
	/**
	 * The leftmost angle a mob can look at on the horizontal plane with respect to its initial facing direction.
	 */
	min_angle_of_view_horizontal?: number
	/**
	 * The min amount of unique looks a mob will have while looking around.
	 */
	min_look_count?: number
	/**
	 * The min amount of time (in ticks) a mob will stay looking at a direction while looking around.
	 */
	min_look_time?: number
	/**
	 * The probability of randomly looking around/sitting.
	 */
	probability?: number
	/**
	 * The cooldown in seconds before the goal can be used again.
	 */
	random_look_around_cooldown?: number
}

/**
 * Allows the mob to randomly look around.
 * Title: Random Look Around
 */
export interface RandomLookAround {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * The angle in degrees that an entity can see in the Y-axis (up-down).
	 */
	angle_of_view_horizontal?: number
	/**
	 * The angle in degrees that an entity can see in the X-axis (left-right).
	 */
	angle_of_view_vertical?: number
	/**
	 * The range of time in seconds the mob will stay looking in a random direction before looking elsewhere
	 */
	look_time?: BHE
	/**
	 * The probability of looking at the target.
	 */
	probability?: number
}

/**
 * Allows this entity to locate a random target block that it can path find to. Once found, the entity will move towards it and dig up an item.
 * Title: Random Look Around
 */
export interface RandomLookAround2 {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Goal cooldown range in seconds.
	 */
	cooldown_range?: BDB | number
	/**
	 * Digging duration in seconds.
	 */
	digging_duration_range?: BDB
	/**
	 * Amount of retries to find a valid target position within search range.
	 */
	find_valid_position_retries?: number
	/**
	 * Distance in blocks within the entity to considers it has reached it's target position.
	 */
	goal_radius?: number
	/**
	 * File path relative to the behavior pack root for items to spawn list (loot table format).
	 */
	item_table?: string
	/**
	 * Event to run when the goal ends searching has begins digging.
	 */
	on_digging_start?: Trigger2
	/**
	 * Event to run when the goal failed while in digging state.
	 */
	on_fail_during_digging?: Trigger2
	/**
	 * Event to run when the goal failed while in searching state.
	 */
	on_fail_during_searching?: Trigger2
	/**
	 * Event to run when the goal find a item.
	 */
	on_item_found?: Trigger2
	/**
	 * Event to run when the goal starts searching.
	 */
	on_searching_start?: Trigger2
	/**
	 * Event to run when searching and digging has ended.
	 */
	on_success?: Trigger2
	/**
	 * Width and length of the volume around the entity used to find a valid target position
	 */
	search_range_xz?: number
	/**
	 * Height of the volume around the entity used to find a valid target position
	 */
	search_range_y?: number
	/**
	 * Digging duration before spawning item in seconds.
	 */
	spawn_item_after_seconds?: number
	/**
	 * Distance to offset the item's spawn location in the direction the mob is facing.
	 */
	spawn_item_pos_offset?: number
	/**
	 * List of target block types the goal will look to dig on. Overrides the default list.
	 */
	target_blocks?: readonly BlockReference[]
	/**
	 * Dig target position offset from the feet position of the mob in their facing direction.
	 */
	target_dig_position_offset?: number
}

/**
 * Allows the mob to randomly sit for a duration.
 * Title: Random Sitting
 */
export interface RandomSitting {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Time in seconds the mob has to wait before using the goal again.
	 */
	cooldown?: number
	/**
	 * The minimum amount of time in seconds before the mob can stand back up.
	 */
	min_sit_time?: number
	/**
	 * This is the chance that the mob will start this goal, from 0 to 1.
	 */
	start_chance?: number
	/**
	 * This is the chance that the mob will stop this goal, from 0 to 1.
	 */
	stop_chance?: number
}

/**
 * Allows a mob to randomly stroll around.
 * Title: Random Stroll
 */
export interface RandomStroll {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * A random value to determine when to randomly move somewhere. This has a 1/interval chance to choose this goal
	 */
	interval?: number
	/**
	 * Distance in blocks on ground that the mob will look for a new spot to move to. Must be at least 1
	 */
	xz_dist?: number
	/**
	 * Distance in blocks that the mob will look up or down for a new spot to move to. Must be at least 1
	 */
	y_dist?: number
}

/**
 * Allows an entity to randomly move through water.
 * Title: Random Swim
 */
export interface RandomSwim {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * If true, the mob will avoid surface water blocks by swimming below them.
	 */
	avoid_surface?: boolean
	/**
	 * A random value to determine when to randomly move somewhere. This has a 1/interval chance to choose this goal
	 */
	interval?: number
	/**
	 * Distance in blocks on ground that the mob will look for a new spot to move to. Must be at least 1
	 */
	xz_dist?: number
	/**
	 * Distance in blocks that the mob will look up or down for a new spot to move to. Must be at least 1
	 */
	y_dist?: number
}

/**
 * Allows the mob to use ranged attacks like shooting arrows.
 * Title: Ranged Attack
 */
export interface RangedAttack {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Controls how the entity moves while its target is within the configured attack range. "hold_position" makes the entity stop and hold its position while facing and attacking the target. "follow_target" makes the entity continue moving toward the target while attacking, stopping just outside the minimum attack range.
	 */
	in_range_movement_mode?: 'hold_position' | 'follow_target'
	/**
	 * Reload-time (in seconds), when not using a charged shot. Does not scale with target-distance.
	 */
	attack_interval?: BDB
	/**
	 * Range of distances from the target within which the entity can perform a ranged attack.
	 */
	attack_range?: BDB
	/**
	 * Time (in seconds) between each individual shot when firing a burst of shots from a charged up attack.
	 */
	burst_interval?: number
	/**
	 * Number of shots fired every time the attacking entity uses a charged up attack.
	 */
	burst_shots?: number
	/**
	 * Time (in seconds, then add "charge_shoot_trigger"), before a charged up attack is done charging. Charge-time decays while target is not in sight.
	 */
	charge_charged_trigger?: number
	/**
	 * Amount of time (in seconds, then doubled) a charged shot must be charging before reloading burst shots. Charge-time decays while target is not in sight.
	 */
	charge_shoot_trigger?: number
	/**
	 * Field of view (in degrees) when using sensing to detect a target for attack.
	 */
	ranged_fov?: number
	/**
	 * Allows the actor to be set to persist upon targeting a player.
	 */
	set_persistent?: boolean
	/**
	 * If a swing animation (using variable.attack_time) exists, this causes the actor to swing their arm(s) upon firing the ranged attack.
	 */
	swing?: boolean
	/**
	 * Minimum amount of time (in seconds) the attacking entity needs to see the target before moving toward it.
	 */
	target_in_sight_time?: number
	/**
	 * Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.
	 */
	x_max_rotation?: number
	/**
	 * Maximum rotation (in degrees), on the Y-axis, this entity can rotate its head while trying to look at the target.
	 */
	y_max_head_rotation?: number
}

/**
 * Allows the villager to stop so another villager can breed with it. Can only be used by a Villager.
 * Title: Receive Love
 */
export interface ReceiveLove {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows the mob to stay indoors during night time.
 * Title: Restrict Open Door
 */
export interface RestrictOpenDoor {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows the mob to automatically start avoiding the sun when its a clear day out.
 * Title: Restrict Sun
 */
export interface RestrictSun {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows the mob to stay at a certain level when in liquid.
 * Title: Rise To Liquid Level
 */
export interface RiseToLiquidLevel {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Vertical offset from the liquid.
	 */
	liquid_y_offset?: number
	/**
	 * Displacement for how much the entity will move up in the vertical axis.
	 */
	rise_delta?: number
	/**
	 * Displacement for how much the entity will move down in the vertical axis.
	 */
	sink_delta?: number
}

/**
 * Allows this entity to roar at another entity based on data in minecraft:anger_level. Once the anger threshold specified in minecraft:anger_level has been reached, this entity will roar for the specified amount of time, look at the other entity, apply anger boost towards it, and finally target it.
 * Title: Roar
 */
export interface Roar {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Goal duration in seconds.
	 */
	duration?: number
}

/**
 * This allows the mob to roll forward.
 * Title: Roll
 */
export interface Roll {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * The probability that the mob will use the goal.
	 */
	probability?: number
}

/**
 * Allows the mob to run around aimlessly.
 * Title: Run Around Like Crazy
 */
export interface RunAroundLikeCrazy {
	priority?: Priority
	control_flags?: ControlFlags
	speed_multiplier?: SpeedMultiplier
}

/**
 * Allows the a mob to become scared when the weather outside is thundering.
 * Title: Scared
 */
export interface Scared {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * The interval in which a sound will play when active in a 1/delay chance to kick off.
	 */
	sound_interval?: number
}

/**
 * Allows the mob to send an event to another mob.
 * Title: Send Event
 */
export interface SendEvent {
	control_flags?: ControlFlags
	priority?: Priority
	/**
	 * List of spells for the mob to use.
	 */
	event_choices?: readonly {
		/**
		 * The minimum distance in blocks the target must be for this spell to be cast.
		 * Title: Minimum Activation Range
		 */
		min_activation_range?: number
		/**
		 * The maxmimum distance in blocks the target must be for this spell to be cast.
		 * Title: Maxmimum Activation Range
		 */
		max_activation_range?: number
		/**
		 * Time in seconds before the mob can use this spell again.
		 * Title: Cooldown Time
		 */
		cooldown_time?: number
		/**
		 * Time in seconds the spell casting will take.
		 * Title: Cast Duration
		 */
		cast_duration?: number
		filters?: Filters
		/**
		 * The color of the particles for this spell.
		 * Title: Particle Color
		 */
		particle_color?: string
		/**
		 * The weight of this spell. Controls how likely this spell will be picked
		 * Title: Weight
		 */
		weight?: number
		/**
		 * The sound event to play when using this spell.
		 * Title: Start Sound Event
		 */
		start_sound_event?: SoundEvent
		sequence?: EHC_sequence
	}[]
}

/**
 * Allows the mob to give items it has to others.
 * Title: Share Items
 */
export interface ShareItems {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * List of entities this mob will share items with.
	 */
	entity_types?: EntityTypes
	/**
	 * Distance in blocks within the mob considers it has reached the goal. This is the `wiggle room` to stop the AI from bouncing back and forth trying to reach a specific spot
	 */
	goal_radius?: number
	/**
	 * Maximum distance in blocks this mob will look for entities to share items with.
	 */
	max_dist?: number
}

/**
 * Allows the mob to go into stone blocks like Silverfish do. Currently it can only be used by Silverfish.
 * Title: Silverfish Merge With Stone
 */
export interface SilverfishMergeWithStone {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows the mob to alert mobs in nearby blocks to come out. Currently it can only be used by Silverfish.
 * Title: Silverfish Wake Up Friends
 */
export interface SilverfishWakeUpFriends {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows Equine mobs to be Horse Traps and be triggered like them, spawning a lightning bolt and a bunch of horses when a player is nearby. Can only be used by Horses, Mules, Donkeys and Skeleton Horses.
 * Title: Skeleton Horse Trap
 */
export interface SkeletonHorseTrap {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Amount of time in seconds the trap exists. After this amount of time is elapsed, the trap is removed from the world if it hasn't been activated
	 */
	duration?: number
	/**
	 * Distance in blocks that the player has to be within to trigger the horse trap.
	 */
	within_radius?: number
}

/**
 * Allows mobs that own a bed to in a village to move to and sleep in it.
 * Title: Sleep
 */
export interface Sleep {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	/**
	 * If true, the mob will be able to use the sleep goal if riding something.
	 */
	can_sleep_while_riding?: boolean
	/**
	 * Time in seconds the mob has to wait before using the goal again.
	 */
	cooldown_time?: number
	/**
	 * The height of the mob's collider while sleeping.
	 */
	sleep_collider_height?: number
	/**
	 * The width of the mob's collider while sleeping.
	 */
	sleep_collider_width?: number
	/**
	 * The y offset of the mob's collider while sleeping.
	 */
	sleep_y_offset?: number
	/**
	 * The cooldown time in seconds before the goal can be reused after a internal failure or timeout condition.
	 */
	timeout_cooldown?: number
	/**
	 * Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot
	 */
	goal_radius?: number
}

/**
 * Can only be used by Slimes and Magma Cubes. Allows the mob to use a melee attack like the slime's.
 * Title: Slime Attack
 */
export interface SlimeAttack {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * UNDOCUMENTED
	 */
	grow_tired_cooldown_time?: number
	/**
	 * Allows the actor to be set to persist upon targeting a player.
	 */
	set_persistent?: boolean
	/**
	 * Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.
	 */
	x_max_rotation?: number
	/**
	 * Maximum rotation (in degrees), on the Y-axis, this entity can rotate while trying to look at the target.
	 */
	y_max_rotation?: number
}

/**
 * Allow slimes to float in water / lava. Can only be used by Slime and Magma Cubes.
 * Title: Slime Float
 */
export interface SlimeFloat {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Percent chance a slime or magma cube has to jump while in water / lava.
	 */
	jump_chance_percentage?: number
}

/**
 * Can only be used by Slimes and Magma Cubes. Allows the mob to continuously jump around like a slime.
 * Title: Slime Keep On Jumping
 */
export interface SlimeKeepOnJumping {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
}

/**
 * Can only be used by Slimes and Magma Cubes. Allows the mob to move in random directions like a slime.
 * Title: Slime Random Direction
 */
export interface SlimeRandomDirection {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Additional time (in whole seconds), chosen randomly in the range of [0, "add_random_time_range"], to add to "min_change_direction_time".
	 */
	add_random_time_range?: number
	/**
	 * Constant minimum time (in seconds) to wait before choosing a new direction.
	 */
	min_change_direction_time?: number
	/**
	 * Maximum rotation angle range (in degrees) when randomly choosing a new direction.
	 */
	turn_range?: number
}

/**
 * Allows the mob to take a load off and snack on food that it found nearby.
 * Title: Snacking
 */
export interface Snacking {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Items that we are interested in snacking on.
	 */
	items?: readonly BB[] | BB
	/**
	 * The cooldown time in seconds before the mob is able to snack again.
	 */
	snacking_cooldown?: number
	/**
	 * The minimum time in seconds before the mob is able to snack again.
	 */
	snacking_cooldown_min?: number
	/**
	 * This is the chance that the mob will stop snacking, from 0 to 1.
	 */
	snacking_stop_chance?: number
}

/**
 * Allows the mob to stop and sneeze possibly startling nearby mobs and dropping an item.
 * Title: Sneeze
 */
export interface Sneeze {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Time in seconds the mob has to wait before using the goal again.
	 */
	cooldown_time?: number
	/**
	 * The probability that the mob will drop an item when it sneezes.
	 */
	drop_item_chance?: number
	/**
	 * List of entity types this mob will startle (cause to jump) when it sneezes.
	 */
	entity_types?: EntityTypes
	/**
	 * Loot table to select dropped items from.
	 */
	loot_table?: string
	/**
	 * Sound to play when the sneeze is about to happen.
	 */
	prepare_sound?: SoundEvent
	/**
	 * The time in seconds that the mob takes to prepare to sneeze (while the prepare_sound is playing).
	 */
	prepare_time?: number
	/**
	 * The probability of sneezing. A value of 1.00 is 100%
	 */
	probability?: number
	/**
	 * Sound to play when the sneeze occurs.
	 */
	sound?: SoundEvent
	/**
	 * Distance in blocks that mobs will be startled.
	 */
	within_radius?: number
}

/**
 * Sniff compels this entity to detect the nearest player within "sniffing_radius" and update its minecraft:suspect_tracking component state.
 * Title: Sniff
 */
export interface Sniff {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Cooldown range between sniffs in seconds.
	 */
	cooldown_range?: BDB
	/**
	 * Sniffing duration in seconds
	 */
	duration?: number
	/**
	 * Mob detection radius.
	 */
	sniffing_radius?: number
	/**
	 * Mob suspicion horizontal radius. When a player is within this radius horizontally, the anger level towards that player is increased.
	 */
	suspicion_radius_horizontal?: number
	/**
	 * Mob suspicion vertical radius. When a player is within this radius vertically, the anger level towards that player is increased.
	 */
	suspicion_radius_vertical?: number
}

/**
 * Plays the provided sounds and activates the `SONIC BOOM` actor flag during the specified duration
 * Title: Sonic Boom
 */
export interface SonicBoom {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Cooldown in seconds required after using this attack until the entity can use sonic boom again.
	 */
	attack_cooldown?: number
	/**
	 * Attack damage of the sonic boom.
	 */
	attack_damage?: number
	/**
	 * Horizontal range (in blocks) at which the sonic boom can damage the target.
	 */
	attack_range_horizontal?: number
	/**
	 * Vertical range (in blocks) at which the sonic boom can damage the target.
	 */
	attack_range_vertical?: number
	/**
	 * Sound event for the attack.
	 */
	attack_sound?: SoundEvent
	/**
	 * Sound event for the charge up.
	 */
	charge_sound?: SoundEvent
	/**
	 * Goal duration in seconds.
	 */
	duration?: number
	/**
	 * Duration in seconds until the attack sound is played.
	 */
	duration_until_attack_sound?: number
	/**
	 * Height cap of the attack knockback's vertical delta.
	 */
	knockback_height_cap?: number
	/**
	 * Horizontal strength of the attack's knockback applied to the attack target.
	 */
	knockback_horizontal_strength?: number
	/**
	 * Vertical strength of the attack's knockback applied to the attack target.
	 */
	knockback_vertical_strength?: number
}

/**
 * Allows an entity to dive underwater.
 * Title: Squid Dive
 */
export interface SquidDive {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows the squid to swim away. Can only be used by the Squid.
 * Title: Squid Flee
 */
export interface SquidFlee {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows the squid to swim in place idly. Can only be used by the Squid.
 * Title: Squid Idle
 */
export interface SquidIdle {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows the squid to move away from ground blocks and back to water. Can only be used by the Squid.
 * Title: Squid Move Away From Ground
 */
export interface SquidMoveAwayFromGround {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows the squid to stick to the ground when outside water. Can only be used by the Squid.
 * Title: Squid Out Of Water
 */
export interface SquidOutOfWater {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows an entity to stalk a specific target. Once within range of the target, the entity will then leap at the target and deal damage based upon its attack attribute.
 * Title: Stalk And Pounce On Target
 */
export interface StalkAndPounceOnTarget {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * The amount of time the mob will be interested before pouncing. This happens when the mob is within range of pouncing
	 */
	interest_time?: number
	/**
	 * The distance in blocks the mob jumps in the direction of its target.
	 */
	leap_distance?: number
	/**
	 * The height in blocks the mob jumps when leaping at its target.
	 */
	leap_height?: number
	/**
	 * The maximum distance away a target can be before the mob gives up on stalking.
	 */
	max_stalk_dist?: number
	/**
	 * The maximum distance away from the target in blocks to begin pouncing at the target.
	 */
	pounce_max_dist?: number
	/**
	 * Allows the actor to be set to persist upon targeting a player.
	 */
	set_persistent?: boolean
	/**
	 * The movement speed in which you stalk your target.
	 */
	stalk_speed?: number
	/**
	 * The Maximum distance away from the target when landing from the pounce that will still result in damaging the target.
	 */
	strike_dist?: number
	/**
	 * The amount of time the mob will be stuck if they fail and land on a block they can be stuck on.
	 */
	stuck_time?: number
	/**
	 * The distance in blocks the mob jumps in the direction of their target.
	 */
	leap_dist?: number
	/**
	 * Blocks that the mob can get stuck in after a pounce.
	 */
	stuck_blocks?: Filters
}

/**
 * [EXPERIMENTAL BEHAVIOR] The entity will attempt to toss the items from its inventory to a nearby recently played noteblock.
 * Title: Stay Near Noteblock
 */
export interface StayNearNoteblock {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Sets the time an entity should stay near a noteblock after hearing it.
	 */
	listen_time?: number
	/**
	 * Sets the entity's speed when moving toward the block.
	 */
	speed?: number
	/**
	 * Sets the distance the entity needs to be away from the block to attempt to start the goal.
	 */
	start_distance?: number
	/**
	 * Sets the distance from the block the entity will attempt to reach.
	 */
	stop_distance?: number
}

/**
 * Allows the mob to stay put while it is in a sitting state instead of doing something else.
 * Title: Stay While Sitting
 */
export interface StayWhileSitting {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows the mob to use the polar bear's melee attack.
 * Title: Stomp Attack
 */
export interface StompAttack {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Allows the entity to use this attack behavior, only once EVER.
	 */
	attack_once?: boolean
	/**
	 * Defines the entity types this entity will attack.
	 */
	attack_types?: string
	/**
	 * If the entity is on fire, this allows the entity's target to catch on fire after being hi
	 */
	can_spread_on_fire?: boolean
	/**
	 * Cooldown time (in seconds) between attacks.
	 */
	cooldown_time?: number
	/**
	 * Time (in seconds) to add to attack path recalculation when the target is beyond the "path_inner_boundary".
	 */
	inner_boundary_time_increase?: number
	/**
	 * Maximum base time (in seconds) to recalculate new attack path to target (before increases applied).
	 */
	max_path_time?: number
	/**
	 * Field of view (in degrees) when using the sensing component to detect an attack target.
	 */
	melee_fov?: number
	/**
	 * Minimum base time (in seconds) to recalculate new attack path to target (before increases applied).
	 */
	min_path_time?: number
	/**
	 * Multiplied with the final AoE damage range to determine a no damage range. The stomp attack will go on cooldown if target is in this no damage range.
	 */
	no_damage_range_multiplier?: number
	/**
	 * Defines the event to trigger when this entity successfully attacks.
	 */
	on_attack?: Trigger2
	/**
	 * Defines the event to trigger when this entity successfully kills a target.
	 */
	on_kill?: Trigger2
	/**
	 * Time (in seconds) to add to attack path recalculation when the target is beyond the "path_outer_boundary".
	 */
	outer_boundary_time_increase?: number
	/**
	 * Time (in seconds) to add to attack path recalculation when this entity cannot move along the current path.
	 */
	path_fail_time_increase?: number
	/**
	 * Distance at which to increase attack path recalculation by "inner_boundary_tick_increase".
	 */
	path_inner_boundary?: number
	/**
	 * Distance at which to increase attack path recalculation by "outer_boundary_tick_increase".
	 */
	path_outer_boundary?: number
	/**
	 * This entity will have a 1 in N chance to stop it's current attack, where N = "random_stop_interval".
	 */
	random_stop_interval?: number
	/**
	 * Used with the base size of the entity to determine minimum target-distance before trying to deal attack damage.
	 */
	reach_multiplier?: number
	/**
	 * Toggles (on/off) the need to have a full path from the entity to the target when using this melee attack behavior.
	 */
	require_complete_path?: boolean
	/**
	 * Allows the actor to be set to persist upon targeting a player.
	 */
	set_persistent?: boolean
	/**
	 * Multiplied with the base size of the entity to determine stomp AoE damage range.
	 */
	stomp_range_multiplier?: number
	/**
	 * Unused. No effect on "minecraft:behavior.melee_attack".
	 */
	target_dist?: number
	/**
	 * Allows the entity to track the attack target, even if the entity has no sensing.
	 */
	track_target?: boolean
	/**
	 * Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.
	 */
	x_max_rotation?: number
	/**
	 * Maximum rotation (in degrees), on the Y-axis, this entity can rotate its head while trying to look at the target.
	 */
	y_max_head_rotation?: number
}

/**
 * Allows this mob to stomp turtle eggs.
 * Title: Stomp Turtle Egg
 */
export interface StompTurtleEgg {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	/**
	 * Distance in blocks within the mob considers it has reached the goal. This is the `wiggle room` to stop the AI from bouncing back and forth trying to reach a specific spot
	 */
	goal_radius?: number
	/**
	 * A random value to determine when to randomly move somewhere. This has a 1/interval chance to choose this goal
	 */
	interval?: number
	/**
	 * The number of blocks each tick that the mob will check within it's search range and height for a valid block to move to. A value of 0 will have the mob check every block within range in one tick
	 */
	search_count?: number
	/**
	 * Height in blocks the mob will look for turtle eggs to move towards.
	 */
	search_height?: number
	/**
	 * The distance in blocks it will look for turtle eggs to move towards.
	 */
	search_range?: number
}

/**
 * Allows the mob to move into a random location within a village within the search range.
 * Title: Stroll Towards Village
 */
export interface StrollTowardsVillage {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Time in seconds the mob has to wait before using the goal again.
	 */
	cooldown_time?: number
	/**
	 * Distance in blocks within the mob considers it has reached the goal. This is the `wiggle room` to stop the AI from bouncing back and forth trying to reach a specific spot
	 */
	goal_radius?: number
	/**
	 * The distance in blocks to search for points inside villages. If <= 0, find the closest village regardless of distance.
	 */
	search_range?: number
	/**
	 * Movement speed multiplier of the mob when using this AI Goal.
	 */
	speed_multiplier?: number
	/**
	 * This is the chance that the mob will start this goal, from 0 to 1.
	 */
	start_chance?: number
}

/**
 * Allows the mob to attack the player by summoning other entities.
 * Title: Summon Entity
 */
export interface SummonEntity {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * List of spells for the mob to use to summon entities.
	 */
	summon_choices?: readonly {
		/**
		 * Time in seconds the spell casting will take.
		 * Title: Cast Duration
		 */
		cast_duration?: number
		/**
		 * Time in seconds the mob has to wait before using the spell again.
		 * Title: Cooldown Time
		 */
		cooldown_time?: number
		/**
		 * If true, the mob will do the casting animations and render spell particles.
		 * Title: Do Casting
		 */
		do_casting?: boolean
		filters?: Filters
		/**
		 * Upper bound of the activation distance in blocks for this spell.
		 * Title: Maximum Activation Range
		 */
		max_activation_range?: number
		/**
		 * Lower bound of the activation distance in blocks for this spell.
		 * Title: Minimum Activation Range
		 */
		min_activation_range?: number
		/**
		 * The color of the particles for this spell.
		 * Title: Particle Color
		 */
		particle_color?: number | string
		/**
		 * List of steps for the spell.
		 * Title: Sequence
		 */
		sequence?: readonly {
			/**
			 * Amount of time in seconds to wait before this step starts.
			 * Title: Delay
			 */
			delay?: number
			/**
			 * Amount of time in seconds before each entity is summoned in this step.
			 * Title: Delay Per Summon
			 */
			delay_per_summon?: number
			/**
			 * Amount of time in seconds that the spawned entity will be alive for. A value of -1.0 means it will remain alive for as long as it can
			 * Title: Entity Lifespan
			 */
			entity_lifespan?: number
			/**
			 * Amount of time in seconds to wait before this step starts.
			 * Title: Base Delay
			 */
			base_delay?: number
			/**
			 * The entity type of the entities we will spawn in this step.
			 * Title: Entity Type
			 */
			entity_type?: string
			/**
			 * Number of entities that will be spawned in this step.
			 * Title: Number Entities Spawned
			 */
			num_entities_spawned?: number
			/**
			 * The base shape of this step. Valid values are circle and line
			 * Title: Shape
			 */
			shape?: 'line' | 'circle'
			/**
			 * The base size of the entity.
			 * Title: Size
			 */
			size?: number
			/**
			 * The sound event to play for this step.
			 * Title: Sound Event
			 */
			sound_event?: SoundEvent
			/**
			 * Maximum number of summoned entities at any given time.
			 * Title: Summon Cap
			 */
			summon_cap?: number
			/**
			 * Maximum radius where the summon entities can spawn.
			 * Title: Summon Cap Radius
			 */
			summon_cap_radius?: number
			/**
			 * Event to invoke on each summoned entity on spawn.
			 * Title: Summon Event
			 */
			summon_event?: unknown
			/**
			 * The target of the spell. This is where the spell will start (line will start here, circle will be centered here)
			 * Title: Target
			 */
			target?: string
		}[]
		/**
		 * The sound event to play when using this spell.
		 * Title: Start Sound Event
		 */
		start_sound_event?: SoundEvent
		/**
		 * The weight of this spell. Controls how likely the mob is to choose this spell when casting one
		 * Title: Weight
		 */
		weight?: number
	}[]
}

/**
 * Allows the creeper to swell up when a player is nearby. It can only be used by Creepers.
 * Title: Swell
 */
export interface Swell {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * This mob starts swelling when a target is at least this many blocks away.
	 */
	start_distance?: number
	/**
	 * This mob stops swelling when a target has moved away at least this many blocks.
	 */
	stop_distance?: number
}

/**
 * Allows the entity go idle, if swimming. Entity must be in water.
 * Title: Swim Idle
 */
export interface SwimIdle {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * Amount of time (in seconds) to stay idle.
	 */
	idle_time?: number
	/**
	 * Percent chance this entity will go idle, 1.0 = 100%.
	 */
	success_rate?: number
}

/**
 * Allows the mob to try to move to air once it is close to running out of its total breathable supply.
 * Title: Swim Up For Breath
 */
export interface SwimUpForBreath {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * The material the mob is traveling in. An air block will only be considered valid to move to with a block of this material below it.
	 */
	material_type?: 'water' | 'lava' | 'any'
	/**
	 * The height (in blocks) above the mob's current position that it will search for a valid air block to move to. If a valid block cannot be found, the mob will move to the position this many blocks above it.
	 */
	search_height?: number
	/**
	 * The radius (in blocks) around the mob's current position that it will search for a valid air block to move to.
	 */
	search_radius?: number
	/**
	 * Movement speed multiplier of the mob when using this Goal.
	 */
	speed_mod?: number
}

/**
 * Has the fish swim around when they can't pathfind.
 * Title: Swim Wander
 */
export interface SwimWander {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Percent chance to start wandering, when not path-finding. 1 = 100%
	 */
	interval?: number
	/**
	 * Distance to look ahead for obstacle avoidance, while wandering.
	 */
	look_ahead?: number
	/**
	 * Amount of time (in seconds) to wander after wandering behavior was successfully started.
	 */
	wander_time?: number
}

/**
 * Allows the entity follow another entity. Both entities must be swimming and in water.
 * Title: Swim With Entity
 */
export interface SwimWithEntity {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	/**
	 * Percent chance to start following another entity, if not already doing so. 1.0 = 100%
	 */
	success_rate?: number
	/**
	 * Percent chance to stop following the current entity, if they're riding another entity or they're not swimming. 1.0 = 100%
	 */
	chance_to_stop?: number
	/**
	 * Time (in seconds) between checks to determine if this entity should catch up to the entity being followed or match the direction of the entity being followed.
	 */
	state_check_interval?: number
	/**
	 * Distance, from the entity being followed, at which this entity will speed up to reach that entity.
	 */
	catch_up_threshold?: number
	/**
	 * Distance, from the entity being followed, at which this entity will try to match that entity's direction.
	 */
	match_direction_threshold?: number
	/**
	 * The multiplier this entity's speed is modified by when matching another entity's direction.
	 */
	catch_up_multiplier?: number
	/**
	 * Radius around this entity to search for another entity to follow.
	 */
	search_range?: number
	/**
	 * Distance, from the entity being followed, at which this entity will stop following that entity.
	 */
	stop_distance?: number
	/**
	 * Filters which determine what entites are valid to follow.
	 */
	entity_types?: EntityTypes
}

/**
 * Allows the mob to move to attack a target. The goal ends if it has a horizontal collision or gets hit. Built to be used with flying mobs.
 * Title: Swoop Attack
 */
export interface SwoopAttack {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * Added to the base size of the entity, to determine the target's maximum allowable distance, when trying to deal attack damage.
	 */
	damage_reach?: number
	/**
	 * Minimum and maximum cooldown time-range (in seconds) between each attempted swoop attack.
	 */
	delay_range?: BDB
}

/**
 * Allows an entity to take blocks from the world.
 * Title: Take Block
 */
export interface TakeBlock {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * If true, whether the goal is affected by the mob griefing game rule.
	 */
	affected_by_griefing_rule?: boolean
	/**
	 * Block descriptors for which blocks are valid to be taken by the entity, if empty all blocks are valid.
	 */
	blocks?: readonly BlockReference[]
	/**
	 * Filters for if the entity should try to take a block. Self and Target are set.
	 */
	can_take?: Filters
	/**
	 * Chance each tick for the entity to try and take a block.
	 */
	chance?: number
	/**
	 * Trigger ran if the entity does take a block. Self, Target, and Block are set.
	 */
	on_take?: Event2
	/**
	 * If true, whether the entity needs line of sight to the block they are trying to take.
	 */
	requires_line_of_sight?: boolean
	/**
	 * XZ range from which the entity will try and take blocks from.
	 */
	xz_range?: BHE
	/**
	 * Y range from which the entity will try and take blocks from.
	 */
	y_range?: BHE
}

/**
 * Can only be used by Villagers. Allows the mob to accept flowers from Iron Golems.
 * Title: Take Flower
 */
export interface TakeFlower {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	/**
	 * Conditions that need to be met for the behavior to start.
	 */
	filters?: Filters
	/**
	 * Maximum rotation (in degrees), on the Y-axis, this entity can rotate its head while trying to look at the target.
	 */
	max_head_rotation_y?: number
	/**
	 * Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.
	 */
	max_rotation_x?: number
	/**
	 * The maximum amount of time (in seconds) for the mob to randomly wait for before taking the flower.
	 */
	max_wait_time?: number
	/**
	 * Minimum distance (in blocks) for the entity to be considered having reached its target.
	 */
	min_distance_to_target?: number
	/**
	 * The minimum amount of time (in seconds) for the mob to randomly wait for before taking the flower.
	 */
	min_wait_time?: number
	/**
	 * The dimensions of the AABB used to search for a potential mob to take a flower from.
	 */
	search_area?: VectorOf3Items
	/**
	 * Event triggered when the entity takes a flower from another entity.
	 */
	on_take_flower?: Trigger2
}

/**
 * Allows an entity to teleport to its owner.
 * Title: Teleport To Owner
 */
export interface TeleportToOwner {
	priority?: Priority
	/**
	 * The time in seconds that must pass for the entity to be able to try to teleport again.
	 */
	cooldown?: number
	/**
	 * Conditions to be satisfied for the entity to teleport to its owner.
	 */
	filters?: Filters
}

/**
 * Allows an entity to move around a target. If the entity is too close (i.e. closer than destination range min and height difference limit) it will try to move away from its target. If the entity is too far away from its target it will try to move closer to a random position within the destination range. A randomized amount of those positions will be behind the target, and the spread can be tweaked with 'destination_pos_search_spread_degrees'.
 * Title: Move Around Target
 */
export interface MoveAroundTarget {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * This angle (in degrees) is used for controlling the spread when picking a destination position behind the target. A zero spread angle means the destination position will be straight behind the target with no variance. A 90 degree spread angle means the destination position can be up to 45 degrees to the left and to the right of the position straight behind the target's view direction.
	 */
	destination_pos_search_spread_degrees?: number
	/**
	 * The range of distances from the target entity within which the goal should look for a position to move the owner entity to.
	 */
	destination_position_range?: BDB
	/**
	 * This angle (in degrees) is used for controlling the spread when picking a destination position behind the target. A zero spread angle means the destination position will be straight behind the target with no variance. A 90 degree spread angle means the destination position can be up to 45 degrees to the left and to the right of the position straight behind the target's view direction.
	 */
	destination_pos_spread_degrees?: number
	/**
	 * Distance in height (in blocks) between the owner entity and the target has to be less than this value when owner checks if it is too close and should move away from the target. This value needs to be bigger than zero for the move away logic to trigger.
	 */
	height_difference_limit?: number
	/**
	 * Horizontal search distance (in blocks) when searching for a position to move away from target.
	 */
	horizontal_search_distance?: number
	/**
	 * The speed with which the entity should move to its target position.
	 */
	movement_speed?: number
	/**
	 * Number of ticks needed to complete a stay at the block.
	 */
	vertical_search_distance?: number
	/**
	 * Conditions that need to be met for the behavior to start.
	 */
	filters?: Filters
}

/**
 * Allows an entity to select a valid target entity that pushed it.
 * Title: Target When Pushed
 */
export interface TargetWhenPushed {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * The list of conditions the other entity must meet to be a valid target.
	 */
	entity_types?: EntityTypes
	/**
	 * Probability that the entity will target the entity that pushed it.
	 */
	percent_chance?: number
}

/**
 * Allows an entity to be tempted by a set item.
 * Title: Tempt
 */
export interface Tempt {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	control_flags?: ControlFlags
	/**
	 * If true, the mob can stop being tempted if the player moves too fast while close to this mob.
	 */
	can_get_scared?: boolean
	/**
	 * If true, the mob can be tempted even if it has a passenger (i.e. if being ridden).
	 */
	can_tempt_while_ridden?: boolean
	/**
	 * If true, vertical distance to the player will be considered when tempting.
	 */
	can_tempt_vertically?: boolean
	/**
	 * List of items this mob is tempted by.
	 */
	items?: readonly BB[]
	/**
	 * Range of random ticks to wait between tempt sounds.
	 */
	sound_interval?: BDB
	/**
	 * The distance at which the mob will stop following the player.
	 */
	stop_distance?: number
	/**
	 * Sound to play while the mob is being tempted.
	 */
	tempt_sound?: SoundEvent
	/**
	 * Distance in blocks this mob can get tempted by a player holding an item they like.
	 */
	within_radius?: number
	/**
	 * Specifies the event to trigger when the goal starts
	 */
	on_tempt_start?: Trigger2
	/**
	 * Specifies the event to trigger when the goal ends
	 */
	on_tempt_end?: Trigger2
}

/**
 * Fires an event when this behavior starts, then waits for a duration before stopping. Fires another event on timeout and, by default, when another behavior interrupts it. query.timer_flag_<n> will return 1.0 on both the client and server when this behavior is running, and 0.0 otherwise.
 * Title: Timer Flag
 */
export interface TimerFlag {
	priority?: Priority
	/**
	 * Goal cooldown range in seconds.
	 */
	cooldown_range?: number | BDB
	/**
	 * Goal duration range in seconds.
	 */
	duration_range?: number | BDB
	control_flags?: ControlFlags
	/**
	 * Event to run when the goal ends.
	 */
	on_end?: Trigger2
	/**
	 * Whether the 'on_end' events run when another goal interrupts this goal before its duration elapses.
	 */
	trigger_on_end_when_interrupted?: boolean
	/**
	 * Event to run when the goal starts.
	 */
	on_start?: Trigger2
}

/**
 * Allows the mob to look at a player that is holding a tradable item.
 * Title: Trade Interest
 */
export interface TradeInterest {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * The Maximum time in seconds that the trader will hold an item before attempting to switch for a different item that takes the same trade.
	 */
	carried_item_switch_time?: number
	/**
	 * The time in seconds before the trader can use this goal again.
	 */
	cooldown?: number
	/**
	 * The Maximum time in seconds that the trader will be interested with showing it's trade items.
	 */
	interest_time?: number
	/**
	 * The Maximum time in seconds that the trader will wait when you no longer have items to trade.
	 */
	remove_item_time?: number
	/**
	 * Distance in blocks this mob can be interested by a player holding an item they like.
	 */
	within_radius?: number
}

/**
 * Allows the player to trade with this mob.
 * Title: Trade With Player
 */
export interface TradeWithPlayer {
	priority?: Priority
	/**
	 * Conditions that need to be met for the behavior to start.
	 */
	filters?: Filters
}

/**
 * Allows a mob to transport items from and to containers
 * Title: Transport Items
 */
export interface TransportItems {
	priority?: Priority
	/**
	 * A list of block descriptors that should be a container type to get items from. Default is any container
	 */
	source_container_types?: readonly BlockReference[]
	/**
	 * A list of block descriptors that should be a container type to put items in. Default is any container
	 */
	destination_container_types?: readonly BlockReference[]
	/**
	 * The maximum stack size that the mob will try to take from a container.
	 */
	max_stack_size?: number
	/**
	 * The amount of time spent interacting with the containers in seconds.
	 */
	interaction_time?: number
	/**
	 * Whether the entity is allowed to simultaneously interact with a container that another non-player entity is already interacting with.
	 */
	allow_simultaneous_interaction?: boolean
	/**
	 * Whether to select the nearest valid container or a random valid container in range.
	 */
	search_strategy?: 'nearest' | 'random'
	/**
	 * The maximum horizontal and vertical distance at which to find containers for taking or placing items.
	 */
	search_distance?: RangeAB
	/**
	 * The maximum number of containers the mob will visit before resetting. 0 is unlimited.
	 */
	max_visited_containers?: number
	/**
	 * ime, in seconds, the mob will wait after spawning or after its available goals have changed (e.g. due to a component group update).
	 */
	initial_cooldown?: number
	/**
	 * When the mob cannot find a valid container to interact with, the goal will be disabled for this amount of time in seconds.
	 */
	idle_cooldown?: number
	/**
	 * The strategy to use for placing the transported item. Any - always place if there is room, With matching - place if there is a matching item in the container, With matching or empty - like With matching but will also place in empty containers.
	 */
	place_strategy?: 'any' | 'with_matching' | 'with_matching_or_empty'
	/**
	 * A list of item descriptors that are the only items the mob is allowed to transport. If this and "disallowed_items" are both empty, then all items are allowed. If non-empty "disallowed_items" must be empty. Default value: empty.
	 */
	allowed_items?: readonly string[]
	/**
	 * A list of item descriptors that are the mob is not allowed to transport. If non-empty "allowed_items" must be empty. Default value: emtpy.
	 */
	disallowed_items?: readonly string[]
}

/**
 * Allows a mob to make use of items with a "minecraft:kinetic_weapon" item component. The mob will approach the target before using the weapon and charging with it. If the target gets too close, the mob will retreat and reposition before charging again. Once all "max_duration"s in the item's "minecraft:kinetic_weapon" component have elapsed, the mob goes on cooldown and retreats before approaching again
 * Title: Use Kinetic Weapon
 */
export interface UseKineticWeapon {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	/**
	 * The distance to the target within which the mob begins using its kinetic weapon
	 */
	approach_distance?: number
	/**
	 * The distance the mob retreats to once the target is closer than the midpoint of the item's "minecraft:kinetic_weapon" component's minimum and maximum "reach"
	 */
	reposition_distance?: BDB
	/**
	 * The distance the mob retreats to after all of the item's "minecraft:kinetic_weapon" component's "max_duration" values have elapsed
	 */
	cooldown_distance?: BDB
	/**
	 * Multiplier applied to the mob's movement speed while repositioning
	 */
	reposition_speed_multiplier?: number
	/**
	 * Multiplier applied to the mob's movement speed while on cooldown
	 */
	cooldown_speed_multiplier?: number
	/**
	 * Multiplier applied to the item's "minecraft:kinetic_weapon" component's "reach"
	 */
	weapon_reach_multiplier?: number
	/**
	 * Multiplier applied to each "min_speed" and "min_relative_speed" condition in the item's "minecraft:kinetic_weapon" component
	 */
	weapon_min_speed_multiplier?: number
	/**
	 * Maximum base time (in seconds) to recalculate new attack path to target (before increases applied).
	 */
	max_path_time?: number
	/**
	 * Field of view (in degrees) when using the sensing component to detect an attack target.
	 */
	melee_fov?: number
	/**
	 * Minimum base time (in seconds) to recalculate new attack path to target (before increases applied).
	 */
	min_path_time?: number
	/**
	 * Time (in seconds) to add to attack path recalculation when the target is beyond the "path_outer_boundary".
	 */
	outer_boundary_time_increase?: number
	/**
	 * Time (in seconds) to add to attack path recalculation when this entity cannot move along the current path.
	 */
	path_fail_time_increase?: number
	/**
	 * Distance at which to increase attack path recalculation by "inner_boundary_tick_increase".
	 */
	path_inner_boundary?: number
	/**
	 * Distance at which to increase attack path recalculation by "outer_boundary_tick_increase".
	 */
	path_outer_boundary?: number
	/**
	 * Specifies whether a full navigation path from the mob to the target is required
	 */
	require_complete_path?: boolean
	/**
	 * Allows the entity to track the attack target, even if the entity has no sensing.
	 */
	track_target?: boolean
	/**
	 * Cooldown time (in seconds) between attacks.
	 */
	cooldown_time?: number
	/**
	 * Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.
	 */
	x_max_rotation?: number
	/**
	 * Maximum rotation (in degrees), on the Y-axis, this entity can rotate its head while trying to look at the target.
	 */
	y_max_head_rotation?: number
	/**
	 * This entity will have a 1 in N chance to stop it's current attack, where N = "random_stop_interval".
	 */
	random_stop_interval?: number
	/**
	 * Allows the entity to use this attack behavior, only once EVER.
	 */
	attack_once?: boolean
	/**
	 * Allows a mob to override its mount's navigation behavior with the one defined by this goal. Requires the mount to be running the "minecraft:behavior.mount_pathing" goal, whose default behavior will be ignored
	 */
	hijack_mount_navigation?: boolean
}

/**
 * Allows the mob to target the same entity its owner is targeting.
 * Title: Vex Copy Owner Target
 */
export interface VexCopyOwnerTarget {
	priority?: Priority
	/**
	 * List of entities this mob can copy the owner from.
	 */
	entity_types?: EntityTypes
}

/**
 * Allows the mob to move around randomly like the Vex.
 * Title: Vex Random Move
 */
export interface VexRandomMove {
	priority?: Priority
	/**
	 * List of entities this mob can copy the owner from.
	 */
	entity_types?: EntityTypes
}

/**
 * Allows the wither to launch random attacks. Can only be used by the Wither Boss.
 * Title: Wither Random Attack Pos Goal
 */
export interface WitherRandomAttackPosGoal {
	priority?: Priority
	control_flags?: ControlFlags
}

/**
 * Allows the wither to focus its attacks on whichever mob has dealt the most damage to it. Can only be used by the Wither Boss.
 * Title: Wither Target Highest Damage
 */
export interface WitherTargetHighestDamage {
	priority?: Priority
	control_flags?: ControlFlags
	/**
	 * List of entity types the wither takes into account to find who dealt the most damage to it.
	 */
	entity_types?: EntityTypes
}

/**
 * Allows the NPC to use the POI.
 * Title: Work
 */
export interface Work {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	/**
	 * The amount of ticks the NPC will stay in their the work location.
	 */
	active_time?: number
	/**
	 * If true, this entity can work when their jobsite POI is being rained on.
	 */
	can_work_in_rain?: boolean
	/**
	 * The amount of ticks the goal will be on cooldown before it can be used again.
	 */
	goal_cooldown?: number
	/**
	 * Event to run when the mob reaches their jobsite.
	 */
	on_arrival?: Trigger2
	/**
	 * The max interval in which a sound will play.
	 */
	sound_delay_max?: number
	/**
	 * The min interval in which a sound will play.
	 */
	sound_delay_min?: number
	/**
	 * If "can_work_in_rain" is false, this is the maximum number of ticks left in the goal where rain will not interrupt the goal
	 */
	work_in_rain_tolerance?: number
}

/**
 * Allows the NPC to use the composter POI to convert excess seeds into bone meal.
 * Title: Work Composter
 */
export interface WorkComposter {
	priority?: Priority
	speed_multiplier?: SpeedMultiplier
	/**
	 * The amount of ticks the NPC will stay in their the work location.
	 */
	active_time?: number
	/**
	 * The maximum number of times the mob will interact with the composter.
	 */
	block_interaction_max?: number
	/**
	 * Determines whether the mob can empty a full composter.
	 */
	can_empty_composter?: boolean
	/**
	 * Determines whether the mob can add items to a composter given that it is not full.
	 */
	can_fill_composter?: boolean
	/**
	 * If true, this entity can work when their jobsite POI is being rained on.
	 */
	can_work_in_rain?: boolean
	/**
	 * The amount of ticks the goal will be on cooldown before it can be used again.
	 */
	goal_cooldown?: number
	/**
	 * The maximum number of items which can be added to the composter per block interaction.
	 */
	items_per_use_max?: number
	/**
	 * Limits the amount of each compostable item the mob can use. Any amount held over this number will be composted if possible
	 */
	min_item_count?: number
	/**
	 * Event to run when the mob reaches their jobsite.
	 */
	on_arrival?: Trigger2
	/**
	 * Unused.
	 */
	sound_delay_max?: number
	/**
	 * Unused.
	 */
	sound_delay_min?: number
	/**
	 * The maximum interval in which the mob will interact with the composter.
	 */
	use_block_max?: number
	/**
	 * The minimum interval in which the mob will interact with the composter.
	 */
	use_block_min?: number
	/**
	 * If "can_work_in_rain" is false, this is the maximum number of ticks left in the goal where rain will not interrupt the goal
	 */
	work_in_rain_tolerance?: number
}

export interface FCB_event_base {
	filters?: Filters
	/**
	 * Triggers additional events.
	 */
	trigger?: Trigger2
	/**
	 * What gets added when the event gets triggered.
	 */
	add?: AddOrRemove
	/**
	 * What gets removed when the event gets triggered.
	 */
	remove?: AddOrRemove
	/**
	 * Randomly selects one of the following items based upon their weight and the total weights.
	 */
	randomize?: readonly FCB_weighted_event_base[]
	/**
	 * A series of filters and components to be added.
	 */
	sequence?: readonly FCB_event_base[]
	/**
	 * Allows the entity to execute an event on the block at its home position
	 */
	execute_event_on_home_block?: {
		/**
		 * The event to execute
		 * Title: Event
		 */
		event?: string
	}
	/**
	 * Allows an entity to reset its target.
	 */
	reset_target?: Record<string, never>
	/**
	 * UNDOCUMENTED
	 */
	emit_vibration?: {
		vibration?: 'shear' | 'entity_act' | 'entity_interact'
	}
	/**
	 * Allows an entity to drop its item in a given slot
	 */
	drop_item?: {
		slot?:
			| 'slot.armor.head'
			| 'slot.armor.chest'
			| 'slot.armor.legs'
			| 'slot.armor.feet'
			| 'slot.armor.body'
			| 'slot.weapon.offhand'
			| 'slot.weapon.mainhand'
	}
	/**
	 * Sets a property on the entity.
	 */
	set_property?: { readonly [key: string]: unknown }
	/**
	 * Allowing features to be placed at the entity's position
	 */
	place_feature?: {
		/**
		 * Specify the type of feature to place
		 * Title: Feature
		 */
		feature?: string
		target?: Subject
	}
	/**
	 * Queues a command to be executed.
	 */
	queue_command?: {
		/**
		 * The command to execute.
		 * Title: Command
		 */
		command?: string | readonly string[]
	}
	/**
	 * Allows the owner entity to emit sounds
	 */
	play_sound?: {
		/**
		 * Specifies the sound event to play
		 * Title: Sound
		 */
		sound?: string
	}
	/**
	 * Allowing particles to be emitted at the center of the entity's bounding box
	 */
	emit_particle?: {
		/**
		 * Specifies the type of particle to emit
		 * Title: Particle
		 */
		particle?: string
	}
	/**
	 * Stops the entity's movement
	 */
	stop_movement?: {
		/**
		 * Specifies whether vertical movement should be stopped
		 * Title: Stop Vertical Movement
		 */
		stop_vertical_movement?: boolean
		/**
		 * Specifies whether horizontal movement should be stopped
		 * Title: Stop Horizontal Movement
		 */
		stop_horizontal_movement?: boolean
	}
	/**
	 * Sets the entity's home position to its current position
	 */
	set_home_position?: Record<string, never>
	/**
	 * Will evaluate every filter in order and execute the first valid one
	 */
	first_valid?: readonly FCB_event_base[]
	/**
	 * Determine how to unleash itself and/or attached entities
	 */
	unleash?: {
		/**
		 * If true, it unleashes the entity from the entity it is leashed to
		 * Title: Unleash Self
		 */
		unleash_self?: boolean
		/**
		 * If true, it unleashes all entities that are leashed to the entity
		 * Title: Unleash Others
		 */
		unleash_others?: boolean
	}
}

/**
 * A described range.
 */
export type RangeAB =
	| number
	| readonly unknown[]
	| {
			/**
			 * The minimum value of the range.
			 * Title: Range Min
			 */
			range_min?: number
			/**
			 * The maximum value of the range.
			 * Title: Range Max
			 */
			range_max?: number
	  }
	| {
			/**
			 * The minimum value of the range.
			 * Title: Min
			 */
			min?: number
			/**
			 * The maximum value of the range.
			 * Title: Max
			 */
			max?: number
	  }

export interface I_entry {
	/**
	 * The entity type that will be riding this entity.
	 */
	entity_type: string
	/**
	 * The spawn event that will be used when the riding entity is created.
	 */
	spawn_event?: string
}

export type BB =
	| ItemIdentifier
	| ItemDescriptor
	| {
			item?: ItemIdentifier | ItemDescriptor
	  }

/**
 * A minecraft item identifier.
 */
export type ItemIdentifier = string

/**
 * Minecraft behavior event.
 * Title: Event
 */
export interface Event {
	filters?: Filters
	/**
	 * The event to fire.
	 */
	event?: string
	/**
	 * The target of the event.
	 */
	target?: 'baby' | 'block' | 'damager' | 'other' | 'parent' | 'player' | 'self' | 'target'
}

export type Filters = BF_groups_spec

/**
 * Molang definition.
 */
export type Molang = string

/**
 * Reference to a sound definition in "sound_definitions.json".
 */
export type SoundEvent = string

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
 * Trigger to fire.
 */
export type Trigger2 = string | Trigger | readonly Trigger[]

export interface BDB {
	/**
	 * The X component.
	 */
	min: number
	/**
	 * The Y component.
	 */
	max: number
}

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
 * A minecraft block identifier.
 */
export type BlockIdentifier = string

/**
 * UNDOCUMENTED.
 */
export type BlockName = string

/**
 * An entity definitions that this entity can breed with.
 */
export interface BEH_breeds_with_spec {
	/**
	 * The entity definition of this entity's babies.
	 */
	baby_type?: string
	/**
	 * Event to run when this entity breeds.
	 */
	breed_event?: Event
	/**
	 * The entity definition of this entity's mate.
	 */
	mate_type?: string
}

/**
 * A nearby block requirements to get the entity into the `love` state.
 * Title: Environment Requirements
 */
export interface EnvironmentRequirements {
	/**
	 * The block types required nearby for the entity to breed.
	 */
	blocks?: readonly BlockReference[] | BlockReference
	/**
	 * The number of the required block types nearby for the entity to breed.
	 */
	count?: number
	/**
	 * How many blocks radius from the mob's center to search in for the required blocks. Bounded between 0 and 16.
	 */
	radius?: number
}

/**
 * List of triggers with the events to call when taking specific kinds of damage.
 * Title: Triggers
 */
export interface Triggers {
	/**
	 * Type of damage that triggers the events.
	 */
	cause?: EntityDamageSource
	/**
	 * A modifier that adds to/removes from the base damage from the damage cause. It does not reduce damage to less than 0.
	 */
	damage_modifier?: number
	/**
	 * A multiplier that modifies the base damage from the damage cause. If deals_damage is true the multiplier can only reduce the damage the entity will take to a minimum of 1.
	 */
	damage_multiplier?: number
	/**
	 * Defines how received damage affects the entity: - 'yes', received damage is applied to the entity. - 'no', received damage is not applied to the entity. - 'no_but_side_effects_apply', received damage is not applied to the entity, but the side effects of the attack are. This means that the attacker's weapon loses durability, enchantment side effects are applied, and so on.
	 */
	deals_damage?: 'yes' | 'no' | 'no_but_side_effects_apply' | 'no_but_entity_effects_apply'
	/**
	 * Specifies filters for entity definitions and events.
	 */
	on_damage?: Trigger2
	/**
	 * Defines what sound to play, if any, when the on_damage filters are met.
	 */
	on_damage_sound_event?: SoundEvent
}

export interface BHE {
	/**
	 * The X component.
	 */
	min: number
	/**
	 * The Y component.
	 */
	max: number
}

/**
 * Title: Entity Sensor
 */
export interface EntitySensor {
	/**
	 * How many seconds should elapse before the subsensor can once again sense for entities. The cooldown is applied on top of the base 1 tick (0.05 seconds) delay. Negative values will result in no cooldown being used.
	 */
	cooldown?: number
	/**
	 * Vertical offset applied to the entity's position when computing the distance from other entities.
	 */
	y_offset?: number
	event_filters?: Filters
	/**
	 * event.
	 */
	event?: string
	/**
	 * The maximum number of entities that must pass the filter conditions for the event to send.
	 */
	maximum_count?: number
	/**
	 * The minimum number of entities that must pass the filter conditions for the event to send.
	 */
	minimum_count?: number
	/**
	 * The maximum distance another entity can be from this and have the filters checked against it.
	 */
	range?: VectorOf2Items | number
	/**
	 * If true requires all nearby entities to pass the filter conditions for the event to send.
	 */
	require_all?: boolean
	/**
	 * The maximum distance another entity can be from this and have the filters checked against it.
	 */
	sensor_range?: number
}

/**
 * A minecraft loot_table identifier.
 */
export type LootTableIdentifier = string

export type Range =
	| number
	| {
			/**
			 * Lower bound of the vaues.
			 * Title: Range Minimum
			 */
			range_min?: number
			/**
			 * Upper bound of the vaues.
			 * Title: Range Maximum
			 */
			range_max?: number
	  }

export interface BJJ_effect {
	/**
	 * Effect name.
	 */
	name?: Effect
	/**
	 * The duration of the effect.
	 */
	duration?: number | 'infinite'
	/**
	 * The amplifier of the effect.
	 */
	amplifier?: number
	/**
	 * The chance that the effect is applied.
	 */
	chance?: number
}

/**
 * Title: Block
 */
export interface Block {
	/**
	 * The block id, for example: `minecraft:air'.
	 */
	name?: string
	/**
	 * The block states.
	 */
	states?: { readonly [key: string]: string | boolean | number }
}

export interface CBE_interaction_spec {
	/**
	 * Loot table with items to add to the player's inventory upon successful interaction.
	 */
	add_items?: {
		/**
		 * File path, relative to the Behavior Pack's path, to the loot table file.
		 * Title: Table
		 */
		table?: LootTableIdentifier
	}
	/**
	 * If true, the mob that's interacted with will try to do an admire action after interaction. For this to be successful the mob has to have "minecraft:admire_item" and "minecraft:behavior.admire_item" to work.
	 */
	admire?: boolean
	/**
	 * If true, the mob that's interacted with will try to do a barter action after interaction. For this to be successful the mob has to have "minecraft:barter" and "minecraft:behavior.barter".
	 */
	barter?: boolean
	/**
	 * Time in seconds before this entity can be interacted with again.
	 */
	cooldown?: number
	/**
	 * Time in seconds before this entity can be interacted with after being attacked.
	 */
	cooldown_after_being_attacked?: number
	/**
	 * The entity's equipment slot to remove and drop the item from, if any, upon successful interaction.
	 */
	drop_item_slot?:
		| 'slot.armor.head'
		| 'slot.armor.chest'
		| 'slot.armor.legs'
		| 'slot.armor.feet'
		| 'slot.armor.body'
		| 'slot.weapon.offhand'
		| 'slot.weapon.mainhand'
	/**
	 * Will offset the item drop position this amount in the y direction. Requires "drop_item_slot" to be specified.
	 */
	drop_item_y_offset?: number
	/**
	 * The entity's equipment slot to equip the item to, if any, upon successful interaction.
	 */
	equip_item_slot?:
		| 'slot.armor.head'
		| 'slot.armor.chest'
		| 'slot.armor.legs'
		| 'slot.armor.feet'
		| 'slot.armor.body'
		| 'slot.weapon.offhand'
		| 'slot.weapon.mainhand'
	/**
	 * If true, the mob that's interacted with will try to replace its current main-hand item with the interactable item after interaction.
	 */
	give_item?: boolean
	/**
	 * The amount of health this entity will recover or hurt when interacting with this item. Negative values will harm the entity.
	 */
	health_amount?: number
	/**
	 * The amount of damage the item will take when used to interact with this entity. A value of 0 means the item won't lose durability.
	 */
	hurt_item?: number
	/**
	 * Text to show when the player is able to interact in this way with this entity when playing with Touch-screen controls.
	 */
	interact_text?: string
	/**
	 * Event to fire when the interaction occurs.
	 */
	on_interact?: Trigger2
	/**
	 * Particle effect that will be triggered at the start of the interaction.
	 */
	particle_on_start?: {
		/**
		 * UNDOCUMENTED
		 * Title: Copper Event
		 */
		copper_event?: 'none' | 'wax_on' | 'wax_off' | 'scrape'
		/**
		 * Whether or not the particle will appear closer to who performed the interaction.
		 * Title: Particle Offset Towards Interactor
		 */
		particle_offset_towards_interactor?: boolean
		/**
		 * The type of particle that will be spawned.
		 * Title: Particle Type
		 */
		particle_type?: string
		/**
		 * Will offset the particle this amount in the y direction.
		 * Title: Particle Y Offset
		 */
		particle_y_offset?: number
	}
	/**
	 * List of sounds to play when the interaction occurs.
	 */
	play_sounds?: readonly SoundEvent[]
	/**
	 * Allows to repair one of the entity's items.
	 */
	repair_entity_item?: {
		/**
		 * How much of the item durability should be restored upon interaction.
		 * Title: Amount
		 */
		amount?: number
		/**
		 * The entity's slot containing the item to be repaired.
		 * Title: Slot
		 */
		slot?:
			| 'slot.armor.head'
			| 'slot.armor.chest'
			| 'slot.armor.legs'
			| 'slot.armor.feet'
			| 'slot.armor.body'
			| 'slot.weapon.offhand'
			| 'slot.weapon.mainhand'
	}
	/**
	 * List of entities to spawn when the interaction occurs.
	 */
	spawn_entities?: unknown
	/**
	 * Loot table with items to drop on the ground upon successful interaction.
	 */
	spawn_items?: {
		/**
		 * File path, relative to the Behavior Pack's path, to the loot table file.
		 * Title: Table
		 */
		table?: LootTableIdentifier
		/**
		 * Will offset the items spawn position this amount in the y direction.
		 * Title: Y Offset
		 */
		y_offset?: number
	}
	/**
	 * If true, the player will do the "swing" animation when interacting with this entity.
	 */
	swing?: boolean
	/**
	 * If true, the mob that's interacted with will try to replace its current main-hand item with an empty item, and its current main-hand item will occupy the empty selected slot of the player.
	 */
	take_item?: boolean
	/**
	 * The feed item used will transform to this item upon successful interaction. Format: itemName:auxValue
	 */
	transform_to_item?: string
	/**
	 * If true, the interaction will use an item.
	 */
	use_item?: boolean
	/**
	 * Vibration to emit when the interaction occurs. Admitted values are none (no vibration emitted), shear, entity_die, entity_act, entity_interact.
	 */
	vibration?: 'none' | 'shear' | 'entity_die' | 'entity_act' | 'entity_interact'
}

export interface CDD_skip_data {
	/**
	 * The multiplier applied to horizontal velocity when jumping.
	 */
	distance_scale?: number
	/**
	 * The force applied vertically when jumping.
	 */
	height?: number
	/**
	 * Amount of ticks between sequential jumps.
	 */
	jump_delay?: number
	/**
	 * Duration of the jump animation.
	 */
	animation_duration?: number
}

/**
 * Distance in blocks at which the leash stiffens, restricting movement.
 */
export type HardDistance = number

/**
 * Distance in blocks at which the leash breaks.
 */
export type MaximumDistance = number

/**
 * Distance in blocks at which the `spring` effect starts acting to keep this entity close to the entity that leashed it.
 */
export type SoftDistance = number

/**
 * Describes the special names for this entity and the events to call when the entity acquires those names.
 * Title: Name Action
 */
export interface NameAction {
	/**
	 * List of special names that will cause the events defined in `on_named` to fire.
	 */
	name_filter?: string
	/**
	 * Event to be called when this entity acquires the name specified in `name_filter'.
	 */
	on_named?: Event
}

export type CGB_rangeXYZ = readonly unknown[]

/**
 * An vector of 2 number.
 */
export type VectorOf2Items = readonly unknown[]

/**
 * An vector of 3 number.
 */
export type VectorOf3Items = readonly unknown[]

/**
 * Minecraft behavior event.
 */
export type Event2 =
	| string
	| {
			/**
			 * The event to fire.
			 * Title: Event
			 */
			event?: string
			/**
			 * The target of the event.
			 * Title: Target
			 */
			target?: 'baby' | 'block' | 'damager' | 'other' | 'parent' | 'player' | 'self' | 'target'
	  }

export type CID_duration = number

export type ParticleType =
	| 'none'
	| 'bubble'
	| 'bubblemanual'
	| 'crit'
	| 'blockforcefield'
	| 'smoke'
	| 'explode'
	| 'evaporation'
	| 'flame'
	| 'candleflame'
	| 'lava'
	| 'largesmoke'
	| 'reddust'
	| 'risingborderdust'
	| 'iconcrack'
	| 'snowballpoof'
	| 'largeexplode'
	| 'hugeexplosion'
	| 'breezewindexplosion'
	| 'mobflame'
	| 'heart'
	| 'terrain'
	| 'townaura'
	| 'portal'
	| 'watersplash'
	| 'watersplashmanual'
	| 'waterwake'
	| 'dripwater'
	| 'driplava'
	| 'driphoney'
	| 'stalactitedripwater'
	| 'stalactitedriplava'
	| 'fallingdust'
	| 'mobspell'
	| 'mobspellambient'
	| 'mobspellinstantaneous'
	| 'ink'
	| 'slime'
	| 'rainsplash'
	| 'villagerangry'
	| 'villagerhappy'
	| 'enchantingtable'
	| 'trackingemitter'
	| 'note'
	| 'witchspell'
	| 'carrotboost'
	| 'mobappearance'
	| 'endrod'
	| 'dragonbreath'
	| 'spit'
	| 'totem'
	| 'food'
	| 'fireworksstarter'
	| 'fireworks'
	| 'fireworksoverlay'
	| 'balloongas'
	| 'coloredflame'
	| 'sparkler'
	| 'conduit'
	| 'bubblecolumnup'
	| 'bubblecolumndown'
	| 'sneeze'
	| 'shulkerbullet'
	| 'bleach'
	| 'dragondestroyblock'
	| 'myceliumdust'
	| 'fallingborderdust'
	| 'campfiresmoke'
	| 'campfiresmoketall'
	| 'dragonbreathfire'
	| 'dragonbreathtrail'
	| 'soul'
	| 'obsidiantear'
	| 'portalreverse'
	| 'snowflake'
	| 'wax'
	| 'electricspark'
	| 'shriek'
	| 'sculksoul'
	| 'sonicexplosion'
	| 'dustplume'
	| 'whitesmoke'
	| 'vaultconnection'
	| 'windexplosion'
	| 'wolfarmorcrack'
	| 'creakingcrumble'
	| 'paleoakleaves'
	| 'eyeblossomopen'
	| 'eyeblossomclose'
	| 'blueflame'
	| 'greenflame'
	| 'pausemobgrowth'
	| 'resetmobgrowth'
	| 'sulfurcube'
	| 'orangepoplarleaves'
	| 'redpoplarleaves'
	| 'yellowpoplarleaves'

export interface CJE_seats_spec {
	/**
	 * Can be used to set a different camera radius when in third person or third person front camera. Value 0.0 is ignored.
	 */
	third_person_camera_radius?: number
	/**
	 * Adds springiness to the camera movement when the camera moves back to its radius after being pushed closer to the player by and obstacle. A higher value means a stiffer spring. Value 0.0 is ignored.
	 */
	camera_relax_distance_smoothing?: number
	/**
	 * Angle in degrees that a rider is allowed to rotate while riding this entity. Omit this property for no limit
	 */
	lock_rider_rotation?: number
	/**
	 * Defines the maximum number of riders that can be riding this entity for this seat to be valid.
	 */
	max_rider_count?: number
	/**
	 * Defines the minimum number of riders that need to be riding this entity before this seat can be used.
	 */
	min_rider_count?: number
	/**
	 * Position of this seat relative to this entity's position.
	 */
	position?: VectorOf3Items
	/**
	 * Offset to rotate riders by.
	 */
	rotate_rider_by?: MolangNumber
}

/**
 * Title: Entity Spawn
 */
export interface EntitySpawn {
	/**
	 * If present, the specified entity will only spawn if the filter evaluates to true.
	 */
	filters?: Filters
	/**
	 * Maximum amount of time to randomly wait in seconds before another entity is spawned.
	 */
	max_wait_time?: number
	/**
	 * Minimum amount of time to randomly wait in seconds before another entity is spawned.
	 */
	min_wait_time?: number
	/**
	 * The number of entities of this type to spawn each time that this triggers.
	 */
	num_to_spawn?: number
	/**
	 * If true, this the spawned entity will be leashed to the parent.
	 */
	should_leash?: boolean
	/**
	 * If true, this component will only ever spawn the specified entity once.
	 */
	single_use?: boolean
	/**
	 * Identifier of the entity to spawn, leave empty to spawn the item defined above instead.
	 */
	spawn_entity?: string
	/**
	 * Event to call when the entity is spawned.
	 */
	spawn_event?: string
	/**
	 * Item identifier of the item to spawn.
	 */
	spawn_item?: BB
	/**
	 * Method to use to spawn the entity.
	 */
	spawn_method?: string
	/**
	 * Identifier of the sound effect to play when the entity is spawned.
	 */
	spawn_sound?: SoundEvent
	/**
	 * Event to call on this entity when the item is spawned.
	 */
	spawn_item_event?: Event
}

/**
 * The list of items that this entity dislikes and will cause it to get angry if used while untamed.
 */
export interface DBG_auto_reject_items {
	/**
	 * Name of the item this entity dislikes and will cause it to get angry if used while untamed.
	 */
	item?: BB
}

/**
 * The list of items that can be used to increase the entity's temper and speed up the taming process.
 */
export interface DBG_feed_items {
	/**
	 * Name of the item this entity likes and can be used to increase this entity's temper.
	 */
	item?: BB
	/**
	 * The amount of temper this entity gains when fed this item.
	 */
	temper_mod?: number
}

/**
 * How important this behavior is. Lower priority behaviors will be executed first.
 */
export type Priority = number

/**
 * UNDOCUMENTED
 */
export type ControlFlags = readonly ('move' | 'look' | 'jump')[]

/**
 * Movement speed multiplier of the mob when using this AI Goal.
 */
export type SpeedMultiplier = number

export type EntityTypes = readonly EntityType[] | EntityType

/**
 * List of events to send.
 */
export type EHC_sequence = readonly {
	/**
	 * Amount of time in seconds before starting this step.
	 */
	base_delay?: number
	/**
	 * The event to send to the entity.
	 */
	event?: string
	/**
	 * The sound event to play when this step happens.
	 */
	sound_event?: SoundEvent
}[]

/**
 * The components groups to add or remove.
 * Title: Add Or Remove
 */
export interface AddOrRemove {
	/**
	 * The components groups to add or remove.
	 */
	component_groups?: readonly string[] | string
}

export interface FCB_weighted_event_base {
	filters?: Filters
	/**
	 * Triggers additional events.
	 */
	trigger?: Trigger2
	/**
	 * What gets added when the event gets triggered.
	 */
	add?: AddOrRemove
	/**
	 * What gets removed when the event gets triggered.
	 */
	remove?: AddOrRemove
	/**
	 * Randomly selects one of the following items based upon their weight and the total weights.
	 */
	randomize?: readonly FCB_weighted_event_base[]
	/**
	 * A series of filters and components to be added.
	 */
	sequence?: readonly FCB_event_base[]
	/**
	 * UNDOCUMENTED
	 */
	emit_vibration?: {
		vibration?: 'shear' | 'entity_act' | 'entity_interact'
	}
	/**
	 * Allows an entity to drop its item in a given slot
	 */
	drop_item?: {
		slot?:
			| 'slot.armor.head'
			| 'slot.armor.chest'
			| 'slot.armor.legs'
			| 'slot.armor.feet'
			| 'slot.armor.body'
			| 'slot.weapon.offhand'
			| 'slot.weapon.mainhand'
	}
	/**
	 * Sets a property on the entity.
	 */
	set_property?: { readonly [key: string]: unknown }
	/**
	 * Allowing features to be placed at the entity's position
	 */
	place_feature?: {
		/**
		 * Specify the type of feature to place
		 * Title: Feature
		 */
		feature?: string
		target?: Subject
	}
	/**
	 * Queues a command to be executed.
	 */
	queue_command?: {
		/**
		 * The command to execute.
		 * Title: Command
		 */
		command?: string | readonly string[]
	}
	/**
	 * Allows the owner entity to emit sounds
	 */
	play_sound?: {
		/**
		 * Specifies the sound event to play
		 * Title: Sound
		 */
		sound?: string
	}
	/**
	 * Allowing particles to be emitted at the center of the entity's bounding box
	 */
	emit_particle?: {
		/**
		 * Specifies the type of particle to emit
		 * Title: Particle
		 */
		particle?: string
	}
	/**
	 * Stops the entity's movement
	 */
	stop_movement?: {
		/**
		 * Specifies whether vertical movement should be stopped
		 * Title: Stop Vertical Movement
		 */
		stop_vertical_movement?: boolean
		/**
		 * Specifies whether horizontal movement should be stopped
		 * Title: Stop Horizontal Movement
		 */
		stop_horizontal_movement?: boolean
	}
	/**
	 * Sets the entity's home position to its current position
	 */
	set_home_position?: Record<string, never>
	/**
	 * Will evaluate every filter in order and execute the first valid one
	 */
	first_valid?: readonly FCB_event_base[]
	/**
	 * Determine how to unleash itself and/or attached entities
	 */
	unleash?: {
		/**
		 * If true, it unleashes the entity from the entity it is leashed to
		 * Title: Unleash Self
		 */
		unleash_self?: boolean
		/**
		 * If true, it unleashes all entities that are leashed to the entity
		 * Title: Unleash Others
		 */
		unleash_others?: boolean
	}
	/**
	 * The weight on how likely this section is to trigger.
	 */
	weight?: number
}

/**
 * The subject of this filter test.
 */
export type Subject = 'block' | 'other' | 'parent' | 'player' | 'self' | 'target' | 'damager'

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

export type BF_groups_spec = readonly BF_groups_spec[] | BF_filters_spec

/**
 * Title: Trigger
 */
export interface Trigger {
	/**
	 * The event to run when the conditions for this trigger are met.
	 */
	event?: string
	/**
	 * The list of conditions for this trigger to execute.
	 */
	filters?: Filters
	/**
	 * The target of the event.
	 */
	target?: Subject
}

/**
 * The entity type.
 * Title: Entity Type
 */
export interface EntityType {
	filters?: Filters
	/**
	 * The amount of time in seconds that the mob has to wait before selecting a target of the same type again
	 */
	cooldown?: number
	/**
	 * Maximum distance this mob can be away to be a valid choice.
	 */
	max_dist?: number
	/**
	 * UNDOCUMENTED.
	 */
	max_height?: number
	/**
	 * UNDOCUMENTED.
	 */
	max_flee?: number
	/**
	 * UNDOCUMENTED.
	 */
	priority?: number
	/**
	 * UNDOCUMENTED.
	 */
	within_default?: number
	/**
	 * UNDOCUMENTED.
	 */
	check_if_outnumbered?: boolean
	/**
	 * If true, the mob has to be visible to be a valid choice.
	 */
	must_see?: boolean
	/**
	 * Determines the amount of time in seconds that this mob will look for a target before forgetting about it and looking for a new one when the target isn't visible any more.
	 */
	must_see_forget_duration?: number
	/**
	 * If true, the mob will stop being targeted if it stops meeting any conditions.
	 */
	reevaluate_description?: boolean
	/**
	 * Multiplier for the running speed. A value of 1.0 means the speed is unchanged
	 */
	sprint_speed_multiplier?: number
	/**
	 * Multiplier for the walking speed. A value of 1.0 means the speed is unchanged
	 */
	walk_speed_multiplier?: number
}

export type BF_filters_spec =
	| {
			/**
			 * All tests in an `all_of` group must pass in order for the group to pass.
			 * Title: All Of
			 */
			all_of?: BF_groups_spec
			/**
			 * One or more tests in an `any_of` group must pass in order for the group to pass.
			 * Title: Any Of
			 */
			any_of?: BF_groups_spec
			/**
			 * All tests in a `none_of` group must fail in order for the group to pass.
			 * Title: None Of
			 */
			none_of?: BF_groups_spec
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
