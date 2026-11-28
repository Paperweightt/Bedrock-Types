// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource\particles\particles.json
/**
 * A particle definition file.
 * Title: Particle
 */
export interface ResourceParticlesDocument {
	format_version?: FormatVersion
	/**
	 * UNDOCUMENTED: particle effect.
	 */
	particle_effect?: {
		/**
		 * UNDOCUMENTED: description.
		 * Title: Description
		 */
		description?: {
			/**
			 * UNDOCUMENTED: identifier.
			 * Title: Identifier
			 */
			identifier: ParticleIdentifier
			/**
			 * UNDOCUMENTED: basic render parameters.
			 * Title: Basic Render Parameters
			 */
			basic_render_parameters: {
				/**
				 *  Minecraft material to use for emitter.
				 * Title: Material
				 */
				material?: string
				/**
				 * Minecraft texture to use for emitter.
				 * Title: Texture
				 */
				texture?: string
			}
		}
		/**
		 * Curves are interpolation values, with inputs from 0 to 1, and outputs based on the curve. The result of the curve is a Molang variable of the same name that can be referenced in Molang in components. For each rendering frame for each particle, the curves are evaluated and the result is placed in a Molang variable of the name of the curve.
		 * Title: Curves
		 */
		curves?: {
			readonly [key: string]: {
				/**
				 * What is the input value to use.
				 * Title: Input
				 */
				input?: MolangNumber
				/**
				 * Control nodes for curve.  These are assumed to be equally, used Object for bezier_chain
				 * Title: Nodes
				 */
				nodes?: readonly MolangNumber[] | { readonly [key: string]: Record<string, never> }
				/**
				 * The type of curve.
				 * Title: Type
				 */
				type?: 'linear' | 'bezier' | 'bezier_chain' | 'catmull_rom'
				/**
				 * What is the range the input is mapped onto.
				 * Title: Horizontal Range
				 */
				horizontal_range?: MolangNumber
			}
		}
		/**
		 * The particle components.
		 * Title: Components
		 */
		components?: {
			'minecraft:emitter_initialization'?: EmitterInitializationComponentFor1100
			'minecraft:emitter_lifetime_events'?: EmitterLifetimeEventsComponentFor1100
			'minecraft:emitter_lifetime_expression'?: EmitterRateManualComponent1100
			'minecraft:emitter_lifetime_once'?: EmitterLifetimeOnceComponentFor1100
			'minecraft:emitter_lifetime_looping'?: EmitterLifetimeLoopingComponentFor1100
			'minecraft:emitter_local_space'?: EmitterLocalSpaceComponentFor1100
			'minecraft:emitter_rate_instant'?: EmitterRateInstantComponentFor1100
			'minecraft:emitter_rate_manual'?: EmitterRateManualComponentFor1100
			'minecraft:emitter_rate_steady'?: EmitterRateSteadyComponentFor1100
			'minecraft:emitter_shape_box'?: EmitterShapeBoxComponentFor1100
			'minecraft:emitter_shape_custom'?: EmitterShapeCustomComponentFor1100
			'minecraft:emitter_shape_disc'?: EmitterShapeDiscComponentFor1100
			'minecraft:emitter_shape_entity_aabb'?: EmitterShapeEntityAabbComponentFor1100
			'minecraft:emitter_shape_point'?: EmitterShapePointComponentFor1100
			'minecraft:emitter_shape_sphere'?: EmitterShapeSphereComponentFor1100
			'minecraft:particle_appearance_billboard'?: ParticleAppearanceBillboardComponentFor1100
			'minecraft:particle_appearance_tinting'?: ParticleAppearanceTintingComponentFor1100
			'minecraft:particle_appearance_lighting'?: ParticleAppearanceLightingComponentFor1100
			'minecraft:particle_expire_if_not_in_blocks'?: ParticleExpireIfNotInBlocksComponentFor1100
			'minecraft:particle_expire_if_in_blocks'?: ParticleExpireIfNotInBlocksComponentFor11002
			'minecraft:particle_initialization'?: ParticleInitializationComponentFor1100
			'minecraft:particle_initial_speed'?: ParticleInitialSpeedComponentFor1100
			'minecraft:particle_initial_spin'?: ParticleInitialSpinComponentFor1100
			'minecraft:particle_lifetime_expression'?: ParticleLifetimeExpressionComponentFor1100
			'minecraft:particle_lifetime_events'?: ParticleLifetimeEventsComponentFor1100
			'minecraft:particle_kill_plane'?: ParticleKillPlaneComponentFor1100
			'minecraft:particle_motion_collision'?: ParticleMotionCollisionComponentFor1100
			'minecraft:particle_motion_dynamic'?: ParticleMotionDynamicComponentFor1100
			'minecraft:particle_motion_parametric'?: ParticleMotionParametricComponentFor1100
		}
		/**
		 * UNDOCUMENTED: events.
		 * Title: Events
		 */
		events?: { readonly [key: string]: ParticleEvent }
	}
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * The minecraft particle identifier.
 */
export type ParticleIdentifier = string

/**
 * The minecraft molang definition that results in a float.
 */
export type MolangNumber = string | number

/**
 * This component allows the emitter to run some Molang at creation, primarily to populate any Molang variables that get used later.
 * Title: Emitter Initialization Component For 1.10.0
 */
export interface EmitterInitializationComponentFor1100 {
	/**
	 * This is run once at emitter startup.
	 */
	creation_expression?: Molang
	/**
	 * This is run once per emitter update.
	 */
	per_update_expression?: Molang
}

/**
 * UNDOCUMENTED.
 * Title: Emitter Lifetime Events Component For 1.10.0
 */
export interface EmitterLifetimeEventsComponentFor1100 {
	/**
	 * Fires when the emitter is created.
	 */
	creation_event?: readonly string[] | string
	/**
	 * Fires when the emitter expires (does not wait for particles to expire too).
	 */
	expiration_event?: readonly string[] | string
	/**
	 * A series of times, e.g. 0.0 or 1.0, that trigger the event, these get fired on every loop the emitter goes through, `time` is the time, e.g. one line might be: `0.4`: `event`
	 */
	timeline?: { readonly [key: string]: readonly string[] | string }
	/**
	 * A series of distances, e.g. 0.0 or 1.0, that trigger the event these get fired when the emitter has moved by the specified input distance, e.g. one line might be: `0.4`: `event`
	 */
	travel_distance_events?: unknown
	/**
	 * A series of events that occur at set intervals these get fired every time the emitter has moved the specified input distance from the last time it was fired.
	 */
	looping_travel_distance_events?: readonly {
		/**
		 * UNDOCUMENTED.
		 * Title: Distance
		 */
		distance?: number
		/**
		 * UNDOCUMENTED.
		 * Title: Effects
		 */
		effects?: readonly string[] | string
	}[]
}

/**
 * UNDOCUMENTED.
 * Title: Emitter Rate Manual Component 1.10.0
 */
export interface EmitterRateManualComponent1100 {
	/**
	 * When the expression is non-zero, the emitter will emit particles. Evaluated every frame
	 */
	activation_expression?: MolangNumber
	/**
	 * Emitter will expire if the expression is non-zero. Evaluated every frame
	 */
	expiration_expression?: MolangNumber
}

/**
 * UNDOCUMENTED.
 * Title: Emitter Lifetime Once Component For 1.10.0
 */
export interface EmitterLifetimeOnceComponentFor1100 {
	/**
	 * How long the particles emit for evaluated once.
	 */
	active_time?: MolangNumber
}

/**
 * UNDOCUMENTED.
 * Title: Emitter Lifetime Looping Component For 1.10.0
 */
export interface EmitterLifetimeLoopingComponentFor1100 {
	/**
	 * Emitter will emit particles for this time per loop evaluated once per particle emitter loop.
	 */
	active_time?: MolangNumber
	/**
	 * Emitter will pause emitting particles for this time per loop evaluated once per particle emitter loop.
	 */
	sleep_time?: MolangNumber
}

/**
 * UNDOCUMENTED:.
 * Title: Emitter Local Space Component For 1.10.0
 */
export interface EmitterLocalSpaceComponentFor1100 {
	/**
	 * UNDOCUMENTED: position.
	 */
	position?: boolean
	/**
	 * UNDOCUMENTED: rotation.
	 */
	rotation?: boolean
	/**
	 * UNDOCUMENTED: rotation.
	 */
	velocity?: boolean
}

/**
 * UNDOCUMENTED.
 * Title: Emitter Rate Instant Component For 1.10.0
 */
export interface EmitterRateInstantComponentFor1100 {
	/**
	 * This many particles are emitted at once evaluated once per particle emitter loop.
	 */
	num_particles?: MolangNumber
}

/**
 * UNDOCUMENTED.
 * Title: Emitter Rate Manual Component For 1.10.0
 */
export interface EmitterRateManualComponentFor1100 {
	/**
	 * Evaluated once per particle emitted.
	 */
	max_particles?: MolangNumber
}

/**
 * UNDOCUMENTED.
 * Title: Emitter Rate Steady Component For 1.10.0
 */
export interface EmitterRateSteadyComponentFor1100 {
	/**
	 * Maximum number of particles that can be active at once for this emitter, evaluated once per particle emitter loop.
	 */
	max_particles?: MolangNumber
	/**
	 * How often a particle is emitted, in particles/sec evaluated once per particle emitted.
	 */
	spawn_rate?: MolangNumber
}

/**
 * UNDOCUMENTED.
 * Title: Emitter Shape Box Component For 1.10.0
 */
export interface EmitterShapeBoxComponentFor1100 {
	/**
	 * UNDOCUMENTED: direction.
	 */
	direction?: 'inwards' | 'outwards' | readonly unknown[]
	/**
	 * UNDOCUMENTED: radius.
	 */
	radius?: MolangNumber
	/**
	 * UNDOCUMENTED.
	 */
	offset?: readonly unknown[]
	/**
	 * UNDOCUMENTED: half dimensions.
	 */
	half_dimensions?: readonly unknown[]
	/**
	 * UNDOCUMENTED: surface only.
	 */
	surface_only?: boolean
}

/**
 * UNDOCUMENTED.
 * Title: Emitter Shape Custom Component For 1.10.0
 */
export interface EmitterShapeCustomComponentFor1100 {
	/**
	 * UNDOCUMENTED: direction.
	 */
	direction?: readonly unknown[]
	/**
	 * UNDOCUMENTED.
	 */
	offset?: readonly unknown[]
}

/**
 * UNDOCUMENTED.
 * Title: Emitter Shape Disc Component For 1.10.0
 */
export interface EmitterShapeDiscComponentFor1100 {
	/**
	 * UNDOCUMENTED: direction.
	 */
	direction?: 'inwards' | 'outwards' | readonly unknown[]
	/**
	 * UNDOCUMENTED: radius.
	 */
	radius?: MolangNumber
	/**
	 * UNDOCUMENTED.
	 */
	offset?: readonly unknown[]
	/**
	 * Specifies the normal of the disc plane, the disc will be perpendicular to this direction.
	 */
	plane_normal?: 'x' | 'y' | 'z' | readonly unknown[]
	/**
	 * UNDOCUMENTED: surface only.
	 */
	surface_only?: boolean
}

/**
 * UNDOCUMENTED.
 * Title: Emitter Shape Entity Aabb Component For 1.10.0
 */
export interface EmitterShapeEntityAabbComponentFor1100 {
	/**
	 * UNDOCUMENTED: direction.
	 */
	direction?: readonly unknown[]
	/**
	 * UNDOCUMENTED.
	 */
	offset?: readonly unknown[]
}

/**
 * UNDOCUMENTED.
 * Title: Emitter Shape Point Component For 1.10.0
 */
export interface EmitterShapePointComponentFor1100 {
	/**
	 * UNDOCUMENTED: direction.
	 */
	direction?: readonly unknown[]
	/**
	 * UNDOCUMENTED.
	 */
	offset?: readonly unknown[]
}

/**
 * UNDOCUMENTED.
 * Title: Emitter Shape Sphere Component For 1.10.0
 */
export interface EmitterShapeSphereComponentFor1100 {
	/**
	 * UNDOCUMENTED: direction.
	 */
	direction?: 'inwards' | 'outwards' | readonly unknown[]
	/**
	 * UNDOCUMENTED.
	 */
	offset?: readonly unknown[]
	/**
	 * UNDOCUMENTED: radius.
	 */
	radius?: MolangNumber
	/**
	 * UNDOCUMENTED: surface only.
	 */
	surface_only?: boolean
}

/**
 * UNDOCUMENTED.
 * Title: Particle Appearance Billboard Component For 1.10.0
 */
export interface ParticleAppearanceBillboardComponentFor1100 {
	/**
	 * UNDOCUMENTED: size.
	 */
	size?: [MolangNumber, MolangNumber]
	/**
	 * Used to orient the billboard.
	 */
	facing_camera_mode?:
		| 'rotate_xyz'
		| 'rotate_y'
		| 'lookat_xyz'
		| 'lookat_y'
		| 'lookat_direction'
		| 'direction_x'
		| 'direction_y'
		| 'direction_z'
		| 'emitter_transform_xy'
		| 'emitter_transform_xz'
		| 'emitter_transform_yz'
	/**
	 * UNDOCUMENTED
	 */
	direction?: {
		/**
		 * Specified how to calculate the billboard direction of a particle.
		 */
		mode?: 'custom' | 'derive_from_velocity'
		/**
		 * The facing direction of emitted particles.
		 */
		custom_direction?: [MolangNumber, MolangNumber, MolangNumber]
		/**
		 * The direction is set if the speed of the particle is above the threshold.
		 */
		min_speed_threshold?: number
	}
	/**
	 * UNDOCUMENTED: uv.
	 */
	uv?: {
		/**
		 * UNDOCUMENTED: texture width.
		 * Title: Texture Width
		 */
		texture_width?: number
		/**
		 * UNDOCUMENTED: texture height.
		 * Title: Texture Height
		 */
		texture_height?: number
		/**
		 * UNDOCUMENTED: flipbook.
		 * Title: Flipbook
		 */
		flipbook?: {
			/**
			 * UNDOCUMENTED: base UV.
			 * Title: Base U V
			 */
			base_UV?: [MolangNumber, MolangNumber]
			/**
			 * UNDOCUMENTED: size UV.
			 * Title: Size U V
			 */
			size_UV?: [MolangNumber, MolangNumber]
			/**
			 * UNDOCUMENTED: step UV.
			 * Title: Step U V
			 */
			step_UV?: [MolangNumber, MolangNumber]
			/**
			 * UNDOCUMENTED: frames per second.
			 * Title: Frames Per Second
			 */
			frames_per_second?: MolangNumber
			/**
			 * UNDOCUMENTED: Maximum frame.
			 * Title: Maximum Frame
			 */
			max_frame: MolangNumber
			/**
			 * UNDOCUMENTED: stretch to lifetime.
			 * Title: Stretch To Lifetime
			 */
			stretch_to_lifetime?: boolean
			/**
			 * UNDOCUMENTED: loop.
			 * Title: Loop
			 */
			loop?: boolean
		}
		/**
		 * UNDOCUMENTED: uv.
		 * Title: Uv
		 */
		uv?: [MolangNumber, MolangNumber]
		/**
		 * UNDOCUMENTED: uv size.
		 * Title: Uv Size
		 */
		uv_size?: [MolangNumber, MolangNumber]
	}
}

/**
 * Color fields are special, they can be either an RGB, or a `#RRGGBB` field (or RGBA or `AARRGGBB`).  If RGB(A), the channels are from 0 to 1.  If the string `#AARRGGBB`, then the values are hex from 00 to ff.
 * Title: Particle Appearance Tinting Component For 1.10.0
 */
export interface ParticleAppearanceTintingComponentFor1100 {
	/**
	 * UNDOCUMENTED.
	 */
	color?:
		| readonly MolangNumber[]
		| string
		| {
				/**
				 * Title: Gradient
				 */
				gradient?:
					| readonly string[]
					| { readonly [key: string]: string }
					| readonly (readonly (number | string)[])[]
				/**
				 * UNDOCUMENTED: interpolant.
				 * Title: Interpolant
				 */
				interpolant?: MolangNumber
		  }
}

/**
 * UNDOCUMENTED.
 */
export type ParticleAppearanceLightingComponentFor1100 = Record<string, unknown>

/**
 * UNDOCUMENTED.
 */
export type ParticleExpireIfNotInBlocksComponentFor1100 = readonly BlockIdentifier[]

/**
 * UNDOCUMENTED.
 */
export type ParticleExpireIfNotInBlocksComponentFor11002 = readonly BlockIdentifier[]

/**
 * UNDOCUMENTED.
 * Title: Particle Initialization Component For 1.10.0
 */
export interface ParticleInitializationComponentFor1100 {
	/**
	 * UNDOCUMENTED: per update expression.
	 */
	per_update_expression?: MolangNumber
	/**
	 * UNDOCUMENTED: per render expression.
	 */
	per_render_expression?: MolangNumber
}

/**
 * UNDOCUMENTED.
 */
export type ParticleInitialSpeedComponentFor1100 = MolangNumber | readonly unknown[]

/**
 * Starts the particle with a specified orientation and rotation rate.
 * Title: Particle Initial Spin Component For 1.10.0
 */
export interface ParticleInitialSpinComponentFor1100 {
	/**
	 * Specifies the initial rotation in degrees.
	 */
	rotation?: MolangNumber
	/**
	 * Specifies the spin rate in degrees/second.
	 */
	rotation_rate?: MolangNumber
}

/**
 * UNDOCUMENTED:.
 * Title: Particle Lifetime Expression Component For 1.10.0
 */
export interface ParticleLifetimeExpressionComponentFor1100 {
	/**
	 * This expression makes the particle expire when true (non-zero), The float/expr is evaluated once per particle, evaluated every frame.
	 */
	expiration_expression?: MolangNumber
	/**
	 * Alternate way to express lifetime, particle will expire after this much time, evaluated once.
	 */
	max_lifetime?: MolangNumber
}

/**
 * UNDOCUMENTED.
 * Title: Particle Lifetime Events Component For 1.10.0
 */
export interface ParticleLifetimeEventsComponentFor1100 {
	/**
	 * Fires when the particle is created.
	 */
	creation_event?: readonly string[] | string
	/**
	 * UNDOCUMENTED, unclear structure :(.
	 */
	custom_events?: unknown
	/**
	 * Fires when the particle expires (does not wait for particles to expire too).
	 */
	expiration_event?: readonly string[] | string
	/**
	 * UNDOCUMENTED: timeline.
	 */
	timeline?: unknown
}

/**
 * A*x + B*y + C*z + D = 0 with the parameters being [ A, B, C, D ].
 */
export type ParticleKillPlaneComponentFor1100 = readonly unknown[]

/**
 * UNDOCUMENTED.
 * Title: Particle Motion Collision Component For 1.10.0
 */
export interface ParticleMotionCollisionComponentFor1100 {
	/**
	 * UNDOCUMENTED: collision drag.
	 */
	collision_drag?: number
	/**
	 * UNDOCUMENTED: coefficient of restitution.
	 */
	coefficient_of_restitution?: number
	/**
	 * UNDOCUMENTED: collision radius.
	 */
	collision_radius: number
	/**
	 * UNDOCUMENTED: enabled.
	 */
	enabled?: MolangNumber
	/**
	 * UNDOCUMENTED: expire on contact.
	 */
	expire_on_contact?: boolean
	/**
	 * UNDOCUMENTED: events.
	 */
	events?: readonly {
		additionalProperties?: unknown
		/**
		 * UNDOCUMENTED: event.
		 * Title: Event
		 */
		event?: string
		/**
		 * UNDOCUMENTED: Minimum speed.
		 * Title: Minimum Speed
		 */
		min_speed?: number
	}[]
}

/**
 * This component specifies the dynamic properties of the particle, from a simulation standpoint what forces act upon the particle? These dynamics alter the velocity of the particle, which is a combination of the direction of the particle and the speed. Particle direction will always be in the direction of the velocity of the particle.
 * Title: Particle Motion Dynamic Component For 1.10.0
 */
export interface ParticleMotionDynamicComponentFor1100 {
	/**
	 * The linear acceleration applied to the particle. Units are blocks/sec/sec
	 */
	linear_acceleration?: [MolangNumber, MolangNumber, MolangNumber]
	/**
	 * Using the equation: `acceleration = -linear_drag_coefficient*velocity` where velocity is the current direction times speed. Think of this as air-drag. The higher the value, the more drag evaluated every frame
	 */
	linear_drag_coefficient?: MolangNumber
	/**
	 * Acceleration applies to the rotation speed of the particle.
	 */
	rotation_acceleration?: MolangNumber
	/**
	 * Drag applied to rotation.
	 */
	rotation_drag_coefficient?: MolangNumber
}

/**
 * UNDOCUMENTED.
 * Title: Particle Motion Parametric Component For 1.10.0
 */
export interface ParticleMotionParametricComponentFor1100 {
	/**
	 * UNDOCUMENTED: relative position.
	 */
	relative_position?: [MolangNumber, MolangNumber, MolangNumber]
	/**
	 * UNDOCUMENTED: rotation.
	 */
	rotation?: MolangNumber
	/**
	 * UNDOCUMENTED: relative position.
	 */
	direction?: [MolangNumber, MolangNumber, MolangNumber]
}

/**
 * The particle event.
 */
export type ParticleEvent = {
	/**
	 * A sequence of elements to execute.
	 * Title: Event sequence
	 */
	sequence?: readonly ParticleEvent[]
	/**
	 * A list of elements to execute one of.
	 * Title: Event randomize
	 */
	randomize?: readonly ParticleEvent[]
	/**
	 * Particle effect action.
	 * Title: Particle Effect
	 */
	particle_effect?: {
		/**
		 * Identifier of the effect.
		 * Title: Effect
		 */
		effect?: string
		/**
		 * UNDOCUMENTED: type.
		 * Title: Type
		 */
		type?: 'emitter' | 'emitter_bound' | 'particle' | 'particle_with_velocity'
		/**
		 * Molang expression to run on the new emitter.
		 * Title: Pre Effect Expression
		 */
		pre_effect_expression?: string
	}
	/**
	 * Sound effect action.
	 * Title: Sound Effect
	 */
	sound_effect?: {
		/**
		 * Name of the level sound event.
		 * Title: Event Name
		 */
		event_name?: string
	}
	/**
	 * Molang expression to run on the event-firing emitter.
	 * Title: Expression
	 */
	expression?: string
	/**
	 * Message to log, along with the firing effect's name and event position.
	 * Title: Log
	 */
	log?: string
	/**
	 * The weight of the element.
	 * Title: Weight
	 */
	weight?: number
}

/**
 * Molang definition.
 */
export type Molang = string

/**
 * A minecraft block identifier.
 */
export type BlockIdentifier = string
