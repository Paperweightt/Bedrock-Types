// AUTO-GENERATED from Blockception/Minecraft-bedrock-json-schemas — do not edit by hand.
// Source entry: resource/animations/actor_animation.json
/**
 * The RP animation that changes an actors models, or molang data.
 * Title: Actor Animation
 */
export interface ResourceAnimationsActorAnimationDocument {
	format_version: FormatVersion
	/**
	 * The animation specification.
	 */
	animations: {
		readonly [key: string]: {
			/**
			 * How does time pass when playing the animation. Defaults to `query.anim_time + query.delta_time` which means advance in seconds.
			 * Title: Animation Time Update
			 */
			anim_time_update?: MolangNumber
			/**
			 * Override calculated value (set as the last keyframe time) and set animation length in seconds.
			 * Title: Animation Length
			 */
			animation_length?: number
			/**
			 * The weight of the animation when blending with other animations. Defaults to 1.
			 * Title: Blend Weight
			 */
			blend_weight?: MolangNumber
			/**
			 * Defines how the bones in an animation move or transform.
			 * Title: Bones
			 */
			bones?: {
				readonly [key: string]: {
					/**
					 * The Position transformation during this animation.
					 * Title: Position
					 */
					position?:
						| PositionArray
						| {
								readonly [key: string]:
									| MolangNumber
									| PositionArray
									| {
											/**
											 * UNDOCUMENTED.
											 * Title: Lerp Mode
											 */
											lerp_mode?: 'linear' | 'catmullrom'
											/**
											 * UNDOCUMENTED.
											 * Title: Pre
											 */
											pre?: PositionArray
											/**
											 * UNDOCUMENTED.
											 * Title: Pre
											 */
											post?: PositionArray
									  }
						  }
					/**
					 * The rotation transformation during this animation.
					 * Title: Rotation
					 */
					rotation?:
						| RotationArray
						| {
								readonly [key: string]:
									| MolangNumber
									| RotationArray
									| {
											/**
											 * UNDOCUMENTED.
											 * Title: Lerp Mode
											 */
											lerp_mode?: 'linear' | 'catmullrom'
											/**
											 * UNDOCUMENTED.
											 * Title: Pre
											 */
											pre?: RotationArray
											/**
											 * UNDOCUMENTED.
											 * Title: Pre
											 */
											post?: RotationArray
									  }
						  }
					/**
					 * If set, makes the bone rotation relative to the entity instead of the bone's parent.
					 * Title: Relative To
					 */
					relative_to?: {
						/**
						 * If set, makes the bone rotation relative to the entity instead of the bone's parent.
						 * Title: Rotation
						 */
						rotation?: string
					}
					/**
					 * UNDOCUMENTED.
					 * Title: Scale
					 */
					scale?:
						| MolangNumber
						| ScaleArray
						| {
								readonly [key: string]:
									| MolangNumber
									| ScaleArray
									| {
											/**
											 * UNDOCUMENTED.
											 * Title: Lerp Mode
											 */
											lerp_mode?: 'linear' | 'catmullrom'
											/**
											 * UNDOCUMENTED.
											 * Title: Pre
											 */
											pre?: ScaleArray
											/**
											 * UNDOCUMENTED.
											 * Title: Pre
											 */
											post?: ScaleArray
									  }
						  }
				}
			}
			/**
			 * Should this animation stop, loop, or stay on the last frame when finished (true, false, hold_on_last_frame).
			 * Title: Loop
			 */
			loop?: boolean | 'hold_on_last_frame'
			/**
			 * How long to wait in seconds before looping this animation. Note that this expression is evaluated after each loop and on looping animation only.
			 * Title: Loop Delay
			 */
			loop_delay?: MolangNumber
			/**
			 * Reset bones in this animation to the default pose before applying this animation.
			 * Title: Override Previous Animation
			 */
			override_previous_animation?: boolean
			/**
			 * UNDOCUMENTED.
			 * Title: Particle Effects
			 */
			particle_effects?: { readonly [key: string]: ParticleEffect | readonly ParticleEffect[] }
			/**
			 * How long to wait in seconds before playing this animation. Note that this expression is evaluated once before playing, and only re-evaluated if asked to play from the beginning again. A looping animation should use `loop_delay` if it wants a delay between loops.
			 * Title: Start Delay
			 */
			start_delay?: MolangNumber
			/**
			 * UNDOCUMENTED.
			 * Title: Sound Effect
			 */
			sound_effects?: { readonly [key: string]: SoundEffect | readonly SoundEffect[] }
			/**
			 * The time line.
			 * Title: Timeline
			 */
			timeline?: { readonly [key: string]: string | readonly string[] }
		}
	}
}

/**
 * A version that tells minecraft what type of data format can be expected when reading this file.
 */
export type FormatVersion = string

/**
 * The minecraft molang definition that results in a float.
 */
export type MolangNumber = string | number

/**
 * An array of 3 items that describe the bones position.
 */
export type PositionArray = [unknown, unknown, unknown]

/**
 * An array of 3 items that describe the bones rotation.
 */
export type RotationArray = [unknown, unknown, unknown]

/**
 * An array of 3 items that describe the bones scale.
 */
export type ScaleArray = [unknown, unknown, unknown]

/**
 * Title: Particle Effect
 */
export interface ParticleEffect {
	/**
	 * The name of a particle effect that should be played.
	 */
	effect: string
	/**
	 * The name of a locator on the actor where the effect should be located.
	 */
	locator?: string
	/**
	 * A molang script that will be run when the particle emitter is initialized.
	 */
	pre_effect_script?: Molang
	/**
	 * Set to false to have the effect spawned in the world without being bound to an actor (by default an effect is bound to the actor).
	 */
	bind_to_actor?: false
}

/**
 * Title: Sound Effect
 */
export interface SoundEffect {
	/**
	 * Valid sound effect names should be listed in the entity's resource_definition json file.
	 */
	effect?: string
	/**
	 * The name of a locator on the actor where the effect should be located.
	 */
	locator?: string
}

/**
 * Molang definition.
 */
export type Molang = string
